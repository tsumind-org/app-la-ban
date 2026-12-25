import 'package:flutter_test/flutter_test.dart';
import 'package:storage/storage.dart';

void main() {
  test('mặc định: mọi cờ bật; không còn cờ quảng cáo (Q69)', () {
    final co = tinhCo();
    expect(co.values, everyElement(isTrue));
    expect(CoTinhNang.values.map((c) => c.name), isNot(contains('quangCao')));
  });

  test('chế độ an toàn tắt hết kể cả ghi đè bật', () {
    final co = tinhCo(cucBo: {CoTinhNang.ar: true}, anToan: true);
    expect(co.values, everyElement(isFalse));
  });

  test('ghi đè cục bộ tắt được', () {
    expect(tinhCo(cucBo: {CoTinhNang.ar: false})[CoTinhNang.ar], isFalse);
  });

  test('JSON khứ hồi, bỏ khoá / kiểu lạ', () {
    final co = {CoTinhNang.ar: false, CoTinhNang.dongBo: true};
    expect(coTuJson(coRaJson(co)), co);
    // Khoá `quangCao` của bản cũ (trước Q69) bị bỏ qua như khoá lạ.
    expect(coTuJson({'ar': 'false', 'quangCao': true, 'banDo': false}), {
      CoTinhNang.banDo: false,
    });
  });
}
