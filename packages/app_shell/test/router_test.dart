import 'package:app_shell/src/flavor.dart';
import 'package:app_shell/src/router.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('dichChuyenHuong', () {
    String? d({required bool daXem, required String viTri}) =>
        dichChuyenHuong(daXemGioiThieu: daXem, viTri: viTri, tabDau: '/la-ban');

    test('chưa xem giới thiệu: mọi đường dẫn về /chao', () {
      expect(d(daXem: false, viTri: '/la-ban'), duongDanGioiThieu);
      expect(d(daXem: false, viTri: '/cai-dat'), duongDanGioiThieu);
      expect(d(daXem: false, viTri: duongDanGioiThieu), isNull);
    });

    test('link chia sẻ điểm mở được cả khi chưa xem giới thiệu', () {
      expect(d(daXem: false, viTri: '/w/AQ'), isNull);
      expect(d(daXem: true, viTri: '/w/AQ'), isNull);
    });

    test('đã xem: rời /chao về tab đầu, các đường khác giữ nguyên', () {
      expect(d(daXem: true, viTri: duongDanGioiThieu), '/la-ban');
      expect(d(daXem: true, viTri: '/diem'), isNull);
    });
  });

  test('gói + tên launcher theo flavor', () {
    CauHinhSanPham c(Flavor f) =>
        CauHinhSanPham(flavor: f, phienBan: '0.0.0+1');
    expect(c(Flavor.dev).appName, 'La bàn DEV');
    expect(c(Flavor.staging).appName, 'La bàn STG');
    expect(c(Flavor.prod).appName, 'La bàn');
    expect(c(Flavor.prod).goi, 'com.tsumind.laban');
    expect(c(Flavor.dev).goi, 'com.tsumind.laban.dev');
  });
}
