import 'package:core/core.dart';
import 'package:test/test.dart';

void main() {
  BaoCaoLoi bc(String kieu, String nx, {int luc = 1}) => BaoCaoLoi(
    loai: 'dart',
    kieu: kieu,
    nganXep: nx,
    phienBan: '0.1.0',
    luc: luc,
  );

  test('taoBaoCaoLoi không giữ thông điệp, cắt độ dài ngăn xếp', () {
    // Ngoại lệ SQLite in kèm giá trị đang ghi.
    final b = taoBaoCaoLoi(
      loai: 'flutter',
      loi: const FormatException(
        'disk full, parameters: a1, Nhà bà Lan, 21.028511, 105.804817',
      ),
      phienBan: '0.1.0-beta.12+12',
      luc: 5,
      nganXep: StackTrace.fromString('#0 a\n' * 3000),
    );
    expect(b.kieu, 'FormatException');
    expect(b.toJson().toString(), isNot(contains('Lan')));
    expect(b.toJson().toString(), isNot(contains('21.02')));
    expect(b.nganXep.length, doDaiNganXepToiDa);
    expect(BaoCaoLoi.tuJson(b.toJson())?.toJson(), b.toJson());
    expect(BaoCaoLoi.tuJson({'loai': 1}), isNull);
  });

  test('tuJson bỏ thông điệp trong bản ghi của bản cũ', () {
    final cu = {...bc('A', 'x').toJson(), 'thongDiep': 'Nhà bà Lan'};
    expect(BaoCaoLoi.tuJson(cu)?.toJson(), bc('A', 'x').toJson());
  });

  test('themVaoHang bỏ trùng, giữ bản mới nhất', () {
    var h = <BaoCaoLoi>[];
    h = themVaoHang(h, bc('A', 'x'));
    h = themVaoHang(h, bc('A', 'x', luc: 2));
    expect(h, hasLength(1));
    for (var i = 0; i < 25; i++) {
      h = themVaoHang(h, bc('B$i', 'y'));
    }
    expect(h, hasLength(hangDoiToiDa));
    expect(h.last.kieu, 'B24');
    expect(h.first.kieu, 'B5');
  });
}
