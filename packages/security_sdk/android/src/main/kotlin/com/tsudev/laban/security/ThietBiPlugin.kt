package com.tsudev.laban.security

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import io.flutter.embedding.engine.plugins.FlutterPlugin
import io.flutter.embedding.engine.plugins.activity.ActivityAware
import io.flutter.embedding.engine.plugins.activity.ActivityPluginBinding
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel
import java.security.KeyStore
import java.util.concurrent.Executors

/**
 * Phần nền tảng chạy tại máy: đọc chế độ Nhà phát triển (Q57), mở trang của La bàn, xoá khoá thiết bị của bản cũ.
 * Không gọi mạng, không định danh thiết bị (ADR-0004).
 */
class ThietBiPlugin : FlutterPlugin, MethodChannel.MethodCallHandler, ActivityAware {
    private lateinit var kenh: MethodChannel
    private lateinit var ngucanh: Context
    private val luong = Executors.newSingleThreadExecutor()
    private val chinh = Handler(Looper.getMainLooper())
    private var activity: Activity? = null

    override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        ngucanh = binding.applicationContext
        kenh = MethodChannel(binding.binaryMessenger, "la_ban/thiet_bi")
        kenh.setMethodCallHandler(this)
    }

    override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        kenh.setMethodCallHandler(null)
    }

    override fun onAttachedToActivity(binding: ActivityPluginBinding) {
        activity = binding.activity
    }

    override fun onDetachedFromActivityForConfigChanges() {
        activity = null
    }

    override fun onReattachedToActivityForConfigChanges(binding: ActivityPluginBinding) = onAttachedToActivity(binding)

    override fun onDetachedFromActivity() {
        activity = null
    }

    override fun onMethodCall(call: MethodCall, result: MethodChannel.Result) {
        when (call.method) {
            // Khoá thiết bị bản cũ tạo để đăng ký với máy chủ; Keystore chậm -> ngoài luồng UI.
            "xoaKhoa" -> ngoaiLuong(result, "khoa.loi") {
                KeyStore.getInstance(KEYSTORE).apply { load(null) }.deleteEntry(BI_DANH)
                null
            }
            // Trang tải bản mới, chính sách quyền riêng tư. Chỉ mở trang của chính mình và trang của app trên Google
            // Play - kênh này không phải trình mở URL chung.
            "moTrang" -> {
                val url = call.argument<String>("url")
                if (url == null || !(url.startsWith(TRANG_CHO_PHEP) || url == PLAY_TRANG_APP + ngucanh.packageName)) {
                    result.error("moTrang.url", null, null)
                } else {
                    try {
                        ngucanh.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                        result.success(true)
                    } catch (_: ActivityNotFoundException) {
                        result.success(false)
                    }
                }
            }
            // S11 (Q57): Developer options / USB debugging / Wireless debugging - đọc Settings.Global (không cần quyền,
            // < 1 ms) nên gọi được mỗi lần resume / mỗi 2 giây khi đang hiện màn chặn.
            "cheDoPhatTrien" -> result.success(cheDoPhatTrien())
            "moCaiDatPhatTrien" -> result.success(moCaiDatPhatTrien())
            else -> result.notImplemented()
        }
    }

    private fun caiDatBat(ten: String): Boolean = try {
        Settings.Global.getInt(ngucanh.contentResolver, ten, 0) != 0
    } catch (_: Exception) {
        false
    }

    private fun cheDoPhatTrien(): Map<String, Boolean> = mapOf(
        "devMode" to caiDatBat(Settings.Global.DEVELOPMENT_SETTINGS_ENABLED),
        "adb" to caiDatBat(Settings.Global.ADB_ENABLED),
        // Settings.Global.ADB_WIFI_ENABLED là @hide - dùng tên khoá (Android 11+).
        "adbWifi" to caiDatBat("adb_wifi_enabled"),
    )

    /** Mở thẳng màn Tùy chọn nhà phát triển; máy chặn intent này thì mở Cài đặt chung. */
    private fun moCaiDatPhatTrien(): Boolean {
        val ds = listOf(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS, Settings.ACTION_SETTINGS)
        for (hd in ds) {
            try {
                val y = Intent(hd).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                (activity ?: ngucanh).startActivity(y)
                return true
            } catch (_: ActivityNotFoundException) {
            } catch (_: SecurityException) {
            }
        }
        return false
    }

    private fun ngoaiLuong(result: MethodChannel.Result, maLoi: String, viec: () -> Any?) {
        luong.execute {
            try {
                val kq = viec()
                chinh.post { result.success(kq) }
            } catch (e: Exception) {
                chinh.post { result.error(maLoi, e.javaClass.simpleName, null) }
            }
        }
    }

    private companion object {
        const val KEYSTORE = "AndroidKeyStore"
        const val BI_DANH = "la_ban_thiet_bi_v1"
        const val TRANG_CHO_PHEP = "https://compass.tsumind.com/"
        const val PLAY_TRANG_APP = "https://play.google.com/store/apps/details?id="
    }
}
