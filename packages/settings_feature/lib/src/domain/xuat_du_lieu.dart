/// Định danh định dạng tệp xuất (để công cụ khác nhận ra, không đổi).
const dinhDangXuat = 'la-ban-du-lieu-ca-nhan';

/// Tăng khi đổi cấu trúc tệp xuất.
const phienBanDinhDangXuat = 1;

/// Gói toàn bộ dữ liệu cá nhân app giữ trên máy thành một đối tượng JSON
/// (quyền truy cập + mang dữ liệu đi, NĐ 13/2023 Điều 9). Chỉ gồm dữ liệu
/// người dùng tạo / chọn - không khoá, không token phiên.
Map<String, Object?> goiDuLieuXuat({
  required String phienBanApp,
  required DateTime luc,
  required Map<String, Object?> caiDat,
  required Map<String, Object?> tuyChonLaBan,
  required Map<String, Object?> viTri,
  required List<Map<String, Object?>> diem,
}) => {
  'dinhDang': dinhDangXuat,
  'phienBanDinhDang': phienBanDinhDangXuat,
  'taoLuc': luc.toUtc().toIso8601String(),
  'phienBanApp': phienBanApp,
  'caiDat': caiDat,
  'tuyChonLaBan': tuyChonLaBan,
  'viTri': viTri,
  'diem': diem,
};

/// Tên tệp gợi ý: `la-ban-du-lieu-YYYYMMDD.json` theo giờ máy.
String tenTepXuat(DateTime luc) {
  String hai(int v) => v.toString().padLeft(2, '0');
  return 'la-ban-du-lieu-${luc.year}${hai(luc.month)}${hai(luc.day)}.json';
}

/// Gói sự cố gần đây để người dùng tự xem rồi tự gửi: loại lỗi, dấu vết mã,
/// phiên bản app. Không vị trí, điểm mốc hay nội dung người dùng nhập.
Map<String, Object?> goiBaoLoiXuat({
  required String phienBanApp,
  required DateTime luc,
  required List<Map<String, Object?>> suCo,
}) => {
  'dinhDang': 'la-ban-bao-loi',
  'phienBanDinhDang': 1,
  'taoLuc': luc.toUtc().toIso8601String(),
  'phienBanApp': phienBanApp,
  'suCo': suCo,
};

/// Tên tệp gợi ý: `la-ban-bao-loi-YYYYMMDD.json` theo giờ máy.
String tenTepBaoLoi(DateTime luc) =>
    tenTepXuat(luc).replaceFirst('du-lieu', 'bao-loi');

/// Trang Chính sách quyền riêng tư đầy đủ theo ngôn ngữ đang hiển thị.
Uri urlChinhSach(String maNgonNgu) => Uri.parse(
  maNgonNgu == 'vi'
      ? 'https://compass.tsumind.com/privacy/'
      : 'https://compass.tsumind.com/en/privacy/',
);
