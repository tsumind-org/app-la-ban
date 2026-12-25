import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:settings_feature/settings_feature.dart';

void main() {
  final luc = DateTime.utc(2026, 10, 30, 8, 15);

  test('cài đặt của bản cũ còn khoá đồng ý / báo lỗi: đọc được, bỏ qua', () {
    final c = CaiDat.tuJson(const {
      'daXemGioiThieu': true,
      'dongY': {'ban': 1, 'trucTuyen': true, 'luc': '2026-10-30T08:15:00Z'},
      'baoLoi': true,
    });
    expect(c.daXemGioiThieu, isTrue);
    expect(c.toJson().keys, ['ngonNgu', 'cheDo', 'daXemGioiThieu']);
  });

  group('xuất dữ liệu', () {
    test('gói đủ trường, mã hoá JSON được', () {
      final g = goiDuLieuXuat(
        phienBanApp: '0.1.0-beta.10',
        luc: luc,
        caiDat: {'cheDo': 'toi'},
        tuyChonLaBan: {'bacThuc': true},
        viTri: {'viDo': 21.0},
        diem: [
          {'id': 'a'},
        ],
      );
      expect(g['dinhDang'], dinhDangXuat);
      expect(g['phienBanDinhDang'], phienBanDinhDangXuat);
      expect(g['taoLuc'], '2026-10-30T08:15:00.000Z');
      expect(g['phienBanApp'], '0.1.0-beta.10');
      expect(g['caiDat'], {'cheDo': 'toi'});
      expect(g['tuyChonLaBan'], {'bacThuc': true});
      expect(g['viTri'], {'viDo': 21.0});
      expect(g['diem'], [
        {'id': 'a'},
      ]);
      // Mã hoá JSON được (không đối tượng lạ).
      expect(() => jsonEncode(g), returnsNormally);
    });

    test('tên tệp theo ngày, có số 0 đầu', () {
      expect(tenTepXuat(DateTime(2026, 3, 5)), 'la-ban-du-lieu-20260305.json');
      expect(
        tenTepXuat(DateTime(2026, 12, 31)),
        'la-ban-du-lieu-20261231.json',
      );
    });

    test('báo lỗi: chỉ phiên bản, thời điểm và danh sách sự cố', () {
      final g = goiBaoLoiXuat(
        phienBanApp: '0.1.0',
        luc: luc,
        suCo: [
          {'kieu': 'StateError'},
        ],
      );
      expect(g.keys, [
        'dinhDang',
        'phienBanDinhDang',
        'taoLuc',
        'phienBanApp',
        'suCo',
      ]);
      expect(
        tenTepBaoLoi(DateTime(2026, 3, 5)),
        'la-ban-bao-loi-20260305.json',
      );
    });

    test('chính sách theo ngôn ngữ', () {
      expect(
        urlChinhSach('vi').toString(),
        'https://compass.tsumind.com/privacy/',
      );
      expect(
        urlChinhSach('en').toString(),
        'https://compass.tsumind.com/en/privacy/',
      );
      expect(urlChinhSach('en_XA').path, '/en/privacy/');
    });
  });
}
