package com.tsumind.laban.security

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Handler
import android.os.Looper
import io.flutter.embedding.engine.plugins.FlutterPlugin
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel
import java.security.KeyStore
import java.util.concurrent.Executors

/**
 * Phần nền tảng chạy tại máy: mở trang của La bàn, xoá khoá thiết bị của bản cũ.
 * Không gọi mạng, không định danh thiết bị (ADR-0004).
 */
class ThietBiPlugin : FlutterPlugin, MethodChannel.MethodCallHandler {
    private lateinit var kenh: MethodChannel
    private lateinit var ngucanh: Context
    private val luong = Executors.newSingleThreadExecutor()
    private val chinh = Handler(Looper.getMainLooper())

    override fun onAttachedToEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        ngucanh = binding.applicationContext
        kenh = MethodChannel(binding.binaryMessenger, "la_ban/thiet_bi")
        kenh.setMethodCallHandler(this)
    }

    override fun onDetachedFromEngine(binding: FlutterPlugin.FlutterPluginBinding) {
        kenh.setMethodCallHandler(null)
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
            else -> result.notImplemented()
        }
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
