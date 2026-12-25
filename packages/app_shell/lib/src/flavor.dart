/// Môi trường build. Mỗi flavor có applicationId / bundle id riêng để cài song song.
enum Flavor {
  /// Máy dev.
  dev,

  /// Bản thử nội bộ.
  staging,

  /// Bản phát hành store.
  prod;

  /// SHA-256 chứng chỉ khoá upload (QUYET_DINH Q34) - công khai.
  /// Bản release ký khoá khác = đóng gói lại, cổng cập nhật khoá tại máy.
  static const chungChiUpload =
      'cf09e7243bca9ab5d29dc788bbd31ba71efaebab7d69583d98bbfc5184a7f6bd';

  /// SHA-256 mọi chứng chỉ khoá ký do Google Play tạo cho
  /// `com.tsumind.laban` - bản cài từ Play mang chữ ký này, bản APK tải trực
  /// tiếp mang [chungChiUpload]. Công khai.
  ///
  /// App mới trên Play có BA khoá: máy Android 17 trở lên kiểm hai khoá, máy
  /// đời cũ kiểm khoá thứ ba. Thiếu một khoá là khoá app của người dùng. Rỗng
  /// tới khi có mục app mới trên Play; `build-aab.sh` dừng khi chưa đủ hoặc
  /// lệch `assetlinks.json`.
  static const List<String> chungChiPlay = [];

  /// Mọi chứng chỉ ký hợp lệ của bản release (APK trực tiếp + Play).
  static const List<String> chungChiHopLe = [chungChiUpload, ...chungChiPlay];
}

/// Cấu hình của một bản build: môi trường x phiên bản. `main` của
/// `app/` truyền vào `khoiDong`.
final class CauHinhSanPham {
  const new({required this.flavor, required this.phienBan});

  /// Môi trường (mã gói, chứng chỉ ký).
  final Flavor flavor;

  /// `version:` trong pubspec.yaml của app đó (test của từng app kiểm khớp).
  final String phienBan;

  /// applicationId (build.gradle.kts: gốc + hậu tố flavor).
  String get goi {
    const goc = 'com.tsumind.laban';
    return switch (flavor) {
      Flavor.dev => '$goc.dev',
      Flavor.staging => '$goc.stg',
      Flavor.prod => goc,
    };
  }

  /// Tên launcher của flavor dev / staging (prod lấy chuỗi ARB theo ngôn
  /// ngữ - `appTitle`).
  String get appName {
    const goc = 'La bàn';
    return switch (flavor) {
      Flavor.dev => '$goc DEV',
      Flavor.staging => '$goc STG',
      Flavor.prod => goc,
    };
  }
}
