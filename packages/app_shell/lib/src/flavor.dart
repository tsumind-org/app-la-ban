/// Môi trường build. Mỗi flavor có applicationId / bundle id riêng để cài song song.
enum Flavor {
  /// Máy dev, API `wrangler dev`.
  dev,

  /// Bản thử nội bộ, API staging.
  staging,

  /// Bản phát hành store.
  prod;

  /// Gốc máy chủ ô bản đồ (`/ban-do`). dev: `wrangler dev` qua máy giả lập.
  Uri get apiGoc => Uri.parse(switch (this) {
    Flavor.dev => 'http://10.0.2.2:8797',
    Flavor.staging => 'https://compass-api-stg.tsudev.com',
    Flavor.prod => 'https://compass-api.tsudev.com',
  });

  /// SHA-256 chứng chỉ khoá upload (QUYET_DINH Q34) - công khai.
  /// Bản release ký khoá khác = đóng gói lại, cổng cập nhật khoá tại máy.
  static const chungChiUpload =
      'cf09e7243bca9ab5d29dc788bbd31ba71efaebab7d69583d98bbfc5184a7f6bd';

  /// SHA-256 chứng chỉ khoá ký ứng dụng do Google Play tạo (Play App Signing,
  /// QUYET_DINH Q63) - bản cài từ Play mang chữ ký này, bản APK tải trực tiếp
  /// mang [chungChiUpload]. Công khai.
  static const chungChiPlay =
      'b84d419196141b48c74609824b3ff41ebcc3f51f86c94b561fbbd20440f18b7b';

  /// Mọi chứng chỉ ký hợp lệ của bản release (APK trực tiếp + Play).
  static const List<String> chungChiHopLe = [chungChiUpload, chungChiPlay];
}

/// Cấu hình của một bản build: môi trường x phiên bản. `main` của
/// `app/` truyền vào `khoiDong`.
final class CauHinhSanPham {
  const new({required this.flavor, required this.phienBan});

  /// Môi trường (API, chứng chỉ ký).
  final Flavor flavor;

  /// `version:` trong pubspec.yaml của app đó (test của từng app kiểm khớp).
  final String phienBan;

  /// applicationId (build.gradle.kts: gốc + hậu tố flavor).
  String get goi {
    const goc = 'com.tsudev.laban';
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
