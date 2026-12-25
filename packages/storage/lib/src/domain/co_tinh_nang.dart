/// Cờ tính năng cục bộ (Spec §10.4). Chức năng la bàn cơ bản và xuất dữ liệu
/// điểm KHÔNG có cờ - luôn chạy, kể cả ở chế độ an toàn.
enum CoTinhNang {
  banDo,
  ar,
  chiaSe,
  dongBo;

  /// Mặc định khi chưa có ghi đè: mọi cờ bật. Q69: không còn cờ quảng
  /// cáo (TsuMIND không quảng cáo); khoá `quangCao` / `quang-cao` cũ trong
  /// JSON bị bỏ qua như khoá lạ.
  bool get macDinh => true;
}

/// Giá trị cuối của mọi cờ. Thứ tự ưu tiên (cao -> thấp): chế độ an toàn tắt
/// hết -> ghi đè cục bộ -> mặc định.
Map<CoTinhNang, bool> tinhCo({
  Map<CoTinhNang, bool> cucBo = const {},
  bool anToan = false,
}) => {
  for (final c in CoTinhNang.values) c: !anToan && (cucBo[c] ?? c.macDinh),
};

/// Đọc ghi đè cục bộ từ JSON; khoá / giá trị lạ bị bỏ qua.
Map<CoTinhNang, bool> coTuJson(Map<String, Object?> j) => {
  for (final c in CoTinhNang.values)
    if (j[c.name] case final bool v) c: v,
};

/// Ghi đè cục bộ -> JSON.
Map<String, Object?> coRaJson(Map<CoTinhNang, bool> co) => {
  for (final MapEntry(:key, :value) in co.entries) key.name: value,
};
