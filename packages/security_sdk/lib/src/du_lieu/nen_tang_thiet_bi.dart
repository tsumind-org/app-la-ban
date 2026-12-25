import 'package:flutter/services.dart';

/// Mở trang của La bàn (`https://compass.tsumind.com/...`) bằng trình duyệt
/// (trang tải bản mới, chính sách) hoặc trang của app trên Google Play. false
/// khi máy không có ứng dụng phù hợp / URL ngoài danh sách.
Future<bool> moTrangLaBan(Uri url) async {
  try {
    return await const MethodChannel('la_ban/thiet_bi')
            .invokeMethod<bool>('moTrang', {'url': url.toString()}) ??
        false;
  } on PlatformException {
    return false;
  } on MissingPluginException {
    return false;
  }
}

/// Xoá khoá thiết bị mà bản cũ tạo trong Keystore để đăng ký với máy chủ
/// (ADR-0004). Không có khoá thì không làm gì.
Future<void> xoaKhoaThietBiCu() async {
  try {
    await const MethodChannel('la_ban/thiet_bi').invokeMethod<void>('xoaKhoa');
  } on PlatformException {
    return;
  } on MissingPluginException {
    return;
  }
}
