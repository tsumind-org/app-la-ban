import 'package:flutter_test/flutter_test.dart';
import 'package:security_sdk/security_sdk.dart';

void main() {
  test('tuMap: thiếu / sai kiểu -> false; bat khi bất kỳ công tắc nào bật', () {
    expect(TrangThaiPhatTrien.tuMap(null), TrangThaiPhatTrien.sach);
    expect(TrangThaiPhatTrien.tuMap(const {'devMode': 'true'}).bat, isFalse);
    final t = TrangThaiPhatTrien.tuMap(const {'adb': true});
    expect(t.bat, isTrue);
    expect(TrangThaiPhatTrien.sach.bat, isFalse);
    expect(t, const TrangThaiPhatTrien(adb: true));
    expect(t.hashCode, const TrangThaiPhatTrien(adb: true).hashCode);
  });

  test('canChanPhatTrien: chỉ bản prod, theo trạng thái tại máy', () {
    const bat = TrangThaiPhatTrien(devMode: true);
    expect(canChanPhatTrien(cucBo: bat, banProd: true), isTrue);
    expect(canChanPhatTrien(cucBo: bat, banProd: false), isFalse);
    expect(
      canChanPhatTrien(cucBo: TrangThaiPhatTrien.sach, banProd: true),
      isFalse,
    );
  });
}
