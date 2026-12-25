import 'dart:async';

import 'package:core/core.dart';
import 'package:flutter/foundation.dart';
import 'package:storage/storage.dart';

/// Sự cố gần đây trên máy (`bao_cao_loi.json`, ADR-0004): chỉ rời máy khi
/// người dùng tự xuất ra tệp ở màn Quyền riêng tư.
final class HangBaoLoi {
  new(this._tep);

  final TepJson _tep;

  List<BaoCaoLoi> doc() => [
    for (final j in (_tep.duLieu['hang'] as List<Object?>?) ?? const [])
      ?BaoCaoLoi.tuJson(j),
  ];

  /// Lỗi lặp (vd mỗi khung hình) đã có trong hàng: không ghi đĩa lại.
  Future<void> them(BaoCaoLoi b) async {
    final cu = doc();
    final moi = themVaoHang(cu, b);
    if (identical(moi, cu)) return;
    await _tep.ghi({
      'hang': [for (final x in moi) x.toJson()],
    });
  }
}

/// Bắt lỗi Flutter + lỗi không bắt của isolate chính, ghi vào [hang]. Vẫn giữ
/// hành vi gốc (in lỗi ở debug). Lỗi trong chính bộ gom bị nuốt - ghi sự cố
/// không được gây crash.
void batLoi(
  HangBaoLoi hang,
  String phienBan, {
  int Function() dongHo = _bayGio,
}) {
  void ghi(String loai, Object loi, StackTrace? st) {
    try {
      unawaited(
        hang
            .them(
              taoBaoCaoLoi(
                loai: loai,
                loi: loi,
                phienBan: phienBan,
                luc: dongHo(),
                nganXep: st,
              ),
            )
            .catchError((Object _) {}),
      );
    } on Object {
      // Bỏ qua.
    }
  }

  final goc = FlutterError.onError;
  FlutterError.onError = (chiTiet) {
    ghi('flutter', chiTiet.exception, chiTiet.stack);
    goc?.call(chiTiet);
  };
  final gocNen = PlatformDispatcher.instance.onError;
  PlatformDispatcher.instance.onError = (loi, st) {
    ghi('dart', loi, st);
    return gocNen?.call(loi, st) ?? false;
  };
}

int _bayGio() => DateTime.now().millisecondsSinceEpoch;
