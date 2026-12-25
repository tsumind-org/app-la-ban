import 'dart:async';
import 'dart:io' show Platform;

import 'package:app_shell/src/cong_truc_tuyen.dart';
import 'package:app_shell/src/dinh_danh.dart';
import 'package:design_system/design_system.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:i18n/i18n.dart';
import 'package:security_sdk/security_sdk.dart';
import 'package:settings_feature/settings_feature.dart';
import 'package:storage/storage.dart';
import 'package:tsumind_ui/tsumind_ui.dart';
import 'package:tsumind_update_gate/tsumind_update_gate.dart';

/// Kênh trong bản kê phiên bản; bản dựng cho Play truyền
/// `--dart-define=LABAN_KENH=play`.
const kenhPhatHanh = String.fromEnvironment(
  'LABAN_KENH',
  defaultValue: 'github',
);

/// Trang tải bản mới trên website.
const trangTai = 'https://compass.tsumind.com/download/';

/// Mã app bản phát hành (`applicationId` ở `app/android/app/build.gradle.kts`).
const maApp = 'com.tsudev.laban';

/// Trang của app trên Google Play.
const trangPlay = 'https://play.google.com/store/apps/details?id=$maApp';

/// Cổng bắt buộc cập nhật (APP_INTEGRITY 2.2). null: chế độ an toàn hoặc test.
final congCapNhatProvider = Provider<TsuUpdateGate?>((_) => null);

/// Chỗ đệm bản kê đã ký, trong thư mục dữ liệu app.
final class KhoBanKe implements TsuKeyValueStore {
  new(this._t);

  final TepJson _t;

  @override
  Future<String?> read(String key) async => _t.duLieu[key] as String?;

  @override
  Future<void> write(String key, String value) =>
      _t.ghi({..._t.duLieu, key: value});

  @override
  Future<void> delete(String key) {
    final moi = Map.of(_t.duLieu)..remove(key);
    return _t.ghi(moi);
  }
}

/// Chưa đồng ý dịch vụ trực tuyến (Q43) thì không gọi mạng; bản kê đã đệm vẫn
/// được xét.
final class NguonTheoDongY implements TsuManifestSource {
  new(this._cong, [TsuManifestSource? nguon])
    : _nguon = nguon ?? HttpTsuManifestSource();

  final CongTrucTuyen _cong;
  final TsuManifestSource _nguon;

  @override
  Future<TsuSignedManifest> fetch() async {
    if (!_cong.value) throw StateError('chưa đồng ý trực tuyến');
    return await _nguon.fetch();
  }
}

/// Cổng thật của app: đồng ý trực tuyến muộn thì kiểm ngay lúc đó. Gói ký ngoài
/// [chungChi] thì khoá kể cả khi chưa đồng ý, vì chỉ đọc tại máy.
TsuUpdateGate taoCongCapNhat(
  String thuMuc,
  String phienBan,
  CongTrucTuyen cong, {
  List<String> chungChi = const [],
}) {
  final gate = TsuUpdateGate(
    product: 'compass',
    channel: kenhPhatHanh,
    platform: Platform.operatingSystem,
    version: tachPhienBan(phienBan).ten,
    store: KhoBanKe(TepJson.mo('$thuMuc/ban_ke.json')),
    source: NguonTheoDongY(cong),
    officialCerts: chungChi.join(','),
  );
  cong.khiMo(() => unawaited(gate.check()));
  return gate;
}

/// Bọc toàn app (MaterialApp.builder): có bản mới thì chỉ còn màn cập nhật.
/// Khi khoá, app bên dưới bị gỡ hẳn để nhả cảm biến, camera và vị trí.
class KhungCapNhat extends ConsumerWidget {
  const new({
    required this.child,
    this.moTrang = moTrangLaBan,
    this.kenh = kenhPhatHanh,
    super.key,
  });

  final Widget child;
  final Future<bool> Function(Uri) moTrang;

  /// Bản cài từ Google Play phải cập nhật ở đó: gói tải từ website có thể mang
  /// chữ ký khác nên không cài đè được.
  final String kenh;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final gate = ref.watch(congCapNhatProvider);
    if (gate == null) return child;
    return TsuUpdateGateView(
      gate: gate,
      onUpdate: (c) => showTsuOpenExternal(
        c,
        kenh == 'play' ? trangPlay : trangTai,
        ten: 'La bàn',
        dich: kenh == 'play' ? 'Google Play' : 'trang tải bản mới',
        policy: const TsuLinkPolicy(applicationId: maApp),
        launcher: moTrang,
      ),
      onDownloadOfficial: (c) => showTsuOpenExternal(
        c,
        trangTai,
        ten: 'La bàn',
        dich: 'trang tải bản chính thức',
        launcher: moTrang,
      ),
      onExport: (c) => _xuat(c, ref),
      logo: const LbLogo(size: 56),
      child: ListenableBuilder(
        listenable: gate,
        builder: (_, con) => gate.isLocked ? const SizedBox() : con!,
        child: child,
      ),
    );
  }

  Future<void> _xuat(BuildContext context, WidgetRef ref) async {
    final l10n = context.l10n;
    final messenger = ScaffoldMessenger.of(context);
    final xuat = ref.read(hanhDongRiengTuProvider).xuatDuLieu;
    final xong = xuat != null && await xuat();
    messenger.showSnackBar(
      SnackBar(
        content: Text(xong ? l10n.privacyExportDone : l10n.privacyExportFailed),
      ),
    );
  }
}
