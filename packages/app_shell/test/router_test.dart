import 'dart:io';

import 'package:app_shell/src/flavor.dart';
import 'package:app_shell/src/khoi_dong.dart';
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
    expect(c(Flavor.prod).goi, 'com.tsudev.laban');
    expect(c(Flavor.dev).goi, 'com.tsudev.laban.dev');
  });

  test('tệp quyền lợi của gói Pro cũ bị xoá, chạy lại vô hại', () async {
    final thuMuc = Directory.systemTemp.createTempSync('laban-ql');
    addTearDown(() => thuMuc.deleteSync(recursive: true));
    final cu = File('${thuMuc.path}/quyen_loi.json')..writeAsStringSync('{}');
    final khac = File('${thuMuc.path}/cai_dat.json')..writeAsStringSync('{}');
    await xoaQuyenLoiCu(thuMuc.path);
    await xoaQuyenLoiCu(thuMuc.path);
    expect(cu.existsSync(), isFalse);
    expect(khac.existsSync(), isTrue);
  });
}
