import 'package:meta/meta.dart';

/// Chế độ sáng / tối người dùng chọn.
enum CheDoGiaoDien { heThong, sang, toi }

/// Cài đặt giao diện của app (bất biến). Lưu bền qua `KhoCaiDat` (tệp JSON
/// đọc trước khung đầu - không nháy theme, không hiện lại màn giới thiệu).
@immutable
final class CaiDat {
  const new({
    this.cheDo =
        CheDoGiaoDien.toi, // Q68: mặc định Tối (hệ TsuMIND, phiếu 20261110-05)
    this.daXemGioiThieu = false,
  });

  /// Đọc từ JSON đã lưu; khoá thiếu / giá trị lạ (bản cũ, tệp hỏng) -> mặc
  /// định của riêng trường đó. `ngonNgu` của bản cũ bị bỏ qua: chỉ tiếng Việt.
  factory tuJson(Map<String, Object?> j) => CaiDat(
    cheDo:
        CheDoGiaoDien.values.where((v) => v.name == j['cheDo']).firstOrNull ??
        CheDoGiaoDien.toi,
    daXemGioiThieu: j['daXemGioiThieu'] == true,
  );

  Map<String, Object?> toJson() => {
    'cheDo': cheDo.name,
    'daXemGioiThieu': daXemGioiThieu,
  };

  final CheDoGiaoDien cheDo;

  /// Đã qua màn giới thiệu lần đầu.
  final bool daXemGioiThieu;

  CaiDat copyWith({CheDoGiaoDien? cheDo, bool? daXemGioiThieu}) => CaiDat(
    cheDo: cheDo ?? this.cheDo,
    daXemGioiThieu: daXemGioiThieu ?? this.daXemGioiThieu,
  );

  @override
  bool operator ==(Object other) =>
      other is CaiDat &&
      other.cheDo == cheDo &&
      other.daXemGioiThieu == daXemGioiThieu;

  @override
  int get hashCode => Object.hash(cheDo, daXemGioiThieu);

  @override
  String toString() =>
      'CaiDat(cheDo: ${cheDo.name}, '
      'daXemGioiThieu: $daXemGioiThieu)';
}
