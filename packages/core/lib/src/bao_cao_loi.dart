/// Bản ghi sự cố app, chỉ nằm trên máy (ADR-0004): người dùng tự xuất ra tệp
/// rồi tự gửi nếu muốn. Ngăn xếp bản release đã che mã (`--obfuscate`) - giải
/// mã ở máy dev bằng symbol giữ ngoài repo.
///
/// KHÔNG giữ thông điệp lỗi: nhiều ngoại lệ (SQLite, FormatException, tệp) in
/// kèm chính giá trị đang xử lý, có thể là tên điểm, ghi chú hay toạ độ.
final class BaoCaoLoi {
  const new({
    required this.loai,
    required this.kieu,
    required this.nganXep,
    required this.phienBan,
    required this.luc,
  });

  /// `flutter` (FlutterError) | `dart` (lỗi không bắt ở zone / isolate).
  final String loai;

  /// Kiểu lỗi (`runtimeType` - bản release là tên đã che).
  final String kieu;

  final String nganXep;
  final String phienBan;

  /// Mili giây epoch lúc xảy ra.
  final int luc;

  Map<String, Object?> toJson() => {
    'loai': loai,
    'kieu': kieu,
    'nganXep': nganXep,
    'phienBan': phienBan,
    'luc': luc,
  };

  /// Đọc lại từ hàng đợi trên máy; sai dạng -> null (bỏ qua bản ghi hỏng).
  /// Bản ghi của bản cũ có `thongDiep`: bỏ trường đó.
  static BaoCaoLoi? tuJson(Object? j) {
    if (j is! Map) return null;
    final loai = j['loai'];
    final kieu = j['kieu'];
    final nganXep = j['nganXep'];
    final phienBan = j['phienBan'];
    final luc = j['luc'];
    if (loai is! String ||
        kieu is! String ||
        nganXep is! String ||
        phienBan is! String ||
        luc is! int) {
      return null;
    }
    return BaoCaoLoi(
      loai: loai,
      kieu: kieu,
      nganXep: nganXep,
      phienBan: phienBan,
      luc: luc,
    );
  }
}

/// Giới hạn để tệp ghi luôn nhỏ.
const doDaiNganXepToiDa = 8000;
const hangDoiToiDa = 20;

String _cat(String s, int n) => s.length <= n ? s : s.substring(0, n);

/// Dựng báo cáo từ lỗi bắt được: chỉ kiểu lỗi và ngăn xếp, cắt độ dài (giữ
/// phần ĐẦU ngăn xếp - khung gần lỗi nhất).
BaoCaoLoi taoBaoCaoLoi({
  required String loai,
  required Object loi,
  required String phienBan,
  required int luc,
  StackTrace? nganXep,
}) => BaoCaoLoi(
  loai: loai,
  kieu: _cat(loi.runtimeType.toString(), 120),
  nganXep: _cat(nganXep?.toString() ?? '', doDaiNganXepToiDa),
  phienBan: phienBan,
  luc: luc,
);

/// Thêm vào hàng đợi: bỏ bản trùng (cùng kiểu + ngăn xếp - lỗi lặp trong vòng
/// dựng khung) và giữ tối đa [toiDa] bản MỚI nhất.
List<BaoCaoLoi> themVaoHang(
  List<BaoCaoLoi> hang,
  BaoCaoLoi moi, {
  int toiDa = hangDoiToiDa,
}) {
  if (hang.any((b) => b.kieu == moi.kieu && b.nganXep == moi.nganXep)) {
    return hang;
  }
  final ra = [...hang, moi];
  return ra.length <= toiDa ? ra : ra.sublist(ra.length - toiDa);
}
