import 'dart:async';
import 'dart:io' show File, FileSystemException;

import 'package:app_shell/src/app.dart';
import 'package:app_shell/src/ar.dart';
import 'package:app_shell/src/ban_do.dart';
import 'package:app_shell/src/bao_loi.dart';
import 'package:app_shell/src/cong_cap_nhat.dart';
import 'package:app_shell/src/diem.dart';
import 'package:app_shell/src/flavor.dart';
import 'package:app_shell/src/luu_tru.dart';
import 'package:app_shell/src/phat_trien.dart';
import 'package:app_shell/src/phien_ban.dart';
import 'package:app_shell/src/rieng_tu.dart';
import 'package:compass_feature/compass_feature.dart';
import 'package:design_system/design_system.dart';
import 'package:flutter/foundation.dart' show kReleaseMode;
import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/misc.dart' show Override;
import 'package:location_feature/location_feature.dart';
import 'package:map_feature/map_feature.dart';
import 'package:security_sdk/security_sdk.dart';
import 'package:settings_feature/settings_feature.dart';
import 'package:storage/storage.dart';
import 'package:tsumind_update_gate/tsumind_update_gate.dart';

/// Điểm vào chung của mọi flavor. Màn chờ native giữ tới khung đầu, nên mở
/// kho trước `runApp` không làm nháy theme / màn giới thiệu.
Future<void> khoiDong(CauHinhSanPham cauHinh) async {
  WidgetsFlutterBinding.ensureInitialized();
  dangKyGiayPhepFont();
  dangKyGiayPhepDuLieu();
  dangKyGiayPhepBanDo();
  dangKyGiayPhepLuuTru();
  runApp(await dungApp(cauHinh, that: true));
}

/// Mở kho lưu trữ (canh gác crash -> cài đặt -> CSDL mã hoá) rồi dựng cây
/// app với các provider đã nối. Lỗi kho -> vẫn chạy, ở chế độ an toàn.
/// [ghiDeThem]: thay nguồn nền tảng khác trong test (ví dụ cảm biến).
/// [that]: app chạy thật - bật cổng cập nhật, chặn chế độ Nhà phát triển, ghi
/// sự cố. Test để tắt (không mạng, không kênh nền tảng).
Future<Widget> dungApp(
  CauHinhSanPham cauHinh, {
  KhoKhoa khoKhoa = const KhoKhoaNenTang(),
  bool nen = true,
  bool that = false,
  List<Override> ghiDeThem = const [],
}) async {
  phienBanApp = cauHinh.phienBan;
  final flavor = cauHinh.flavor;
  KhoLuuTru? kho;
  try {
    kho = await KhoLuuTru.mo(
      phienBanApp: phienBanApp,
      khoKhoa: khoKhoa,
      nen: nen,
    );
  } on Object {
    kho = null;
  }
  if (kho != null) {
    theoDoiOnDinh(kho.danhDauOnDinh);
    // Không chờ: Keystore treo thì app vẫn mở, lần sau dọn lại.
    unawaited(xoaTepBanCu(kho.thuMuc, xoaKhoa: xoaKhoaThietBiCu));
  }
  TsuUpdateGate? capNhat;
  HangBaoLoi? hang;
  if (kho != null && that) {
    capNhat = taoCongCapNhat(
      kho.thuMuc,
      phienBanApp,
      chungChi: kReleaseMode && flavor == Flavor.prod
          ? Flavor.chungChiHopLe
          : const [],
    );
    unawaited(capNhat.check());
    // Nút Quay lại khi đang khoá thuộc về màn cập nhật, không lọt xuống app.
    TsuGateBackObserver(capNhat).attach();
    hang = HangBaoLoi(TepJson.mo('${kho.thuMuc}/bao_cao_loi.json'));
    batLoi(hang, phienBanApp);
  }
  // S11 (Q57): theo dõi Developer options, chỉ chặn tại máy.
  final phatTrien = that ? (GiamSatPhatTrien()..batDau()) : null;
  return ProviderScope(
    overrides: [
      khoLuuTruProvider.overrideWithValue(kho),
      giamSatPhatTrienProvider.overrideWithValue(phatTrien),
      banProdProvider.overrideWithValue(flavor == Flavor.prod),
      congCapNhatProvider.overrideWithValue(capNhat),
      if (kho != null) ...[
        khoCaiDatProvider.overrideWithValue(KhoCaiDatTep(kho.caiDat)),
        khoTuyChonLaBanProvider.overrideWithValue(
          KhoTuyChonLaBanTep(kho.laBan),
        ),
        khoViTriProvider.overrideWithValue(KhoViTriTep(kho.viTri)),
        // Vị trí lưu gần nhất: bắc thực có ngay khung đầu, không chờ GPS.
        viTriBanDauProvider.overrideWithValue(
          viTriTuTuyChon(KhoViTriTep(kho.viTri).doc()),
        ),
      ] else
        anToanProvider.overrideWithValue(LyDoAnToan.migrationLoi),
      ...noiDiem(kho),
      ...noiBanDo(flavor),
      ...noiAr(),
      ...noiRiengTu(kho, baoLoi: hang),
      ...ghiDeThem,
    ],
    child: LaBanApp(cauHinh: cauHinh),
  );
}

/// Tệp của các phần đã bỏ: gói Pro (ADR-0003); định danh thiết bị, giám sát an
/// toàn, cấu hình từ xa (ADR-0004).
const _tepBanCu = [
  'quyen_loi.json',
  'dinh_danh.json',
  'rasp.json',
  'cau_hinh_tu_xa.json',
];

/// Dọn dữ liệu của phần đã bỏ. Có tệp định danh nghĩa là bản cũ từng tạo khoá
/// thiết bị nên gọi [xoaKhoa] trước; không có tệp hay không xoá được thì bỏ
/// qua, app chạy tiếp.
Future<void> xoaTepBanCu(
  String thuMuc, {
  required Future<void> Function() xoaKhoa,
}) async {
  if (File('$thuMuc/dinh_danh.json').existsSync()) await xoaKhoa();
  for (final ten in _tepBanCu) {
    try {
      await File('$thuMuc/$ten').delete();
    } on FileSystemException {
      continue;
    }
  }
}
