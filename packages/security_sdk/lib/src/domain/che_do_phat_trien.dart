import 'package:flutter/foundation.dart';

/// Trạng thái Developer options / gỡ lỗi của máy (S11, QUYET_DINH Q57).
/// Chỉ đọc và chặn tại máy, không gửi đi đâu (ADR-0004).
@immutable
final class TrangThaiPhatTrien {
  const new({this.devMode = false, this.adb = false, this.adbWifi = false});

  /// Map từ kênh native; thiếu khoá = false (máy / bản cũ không đọc được).
  factory tuMap(Map<Object?, Object?>? m) => TrangThaiPhatTrien(
    devMode: m?['devMode'] == true,
    adb: m?['adb'] == true,
    adbWifi: m?['adbWifi'] == true,
  );

  static const sach = TrangThaiPhatTrien();

  final bool devMode;
  final bool adb;
  final bool adbWifi;

  /// Bất kỳ công tắc nào đang bật.
  bool get bat => devMode || adb || adbWifi;

  @override
  bool operator ==(Object other) =>
      other is TrangThaiPhatTrien &&
      other.devMode == devMode &&
      other.adb == adb &&
      other.adbWifi == adbWifi;

  @override
  int get hashCode => Object.hash(devMode, adb, adbWifi);
}

/// App có hiện màn chặn không. [banProd]: chỉ bản prod chặn (dev / staging để
/// thử trên máy thật qua ADB - Q57).
bool canChanPhatTrien({
  required TrangThaiPhatTrien cucBo,
  required bool banProd,
}) => banProd && cucBo.bat;
