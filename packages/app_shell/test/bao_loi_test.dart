import 'dart:io';

import 'package:app_shell/src/bao_loi.dart';
import 'package:app_shell/src/khoi_dong.dart';
import 'package:core/core.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:storage/storage.dart';

void main() {
  late Directory tam;
  late HangBaoLoi hang;

  setUp(() {
    tam = Directory.systemTemp.createTempSync('bao-loi');
    hang = HangBaoLoi(TepJson.mo('${tam.path}/bao_cao_loi.json'));
  });
  tearDown(() => tam.deleteSync(recursive: true));

  BaoCaoLoi bc(int i) => BaoCaoLoi(
    loai: 'dart',
    kieu: 'E$i',
    nganXep: '#0',
    phienBan: '0.1.0',
    luc: i,
  );

  test('sự cố sống qua lần mở lại tệp, giữ tối đa $hangDoiToiDa', () async {
    for (var i = 0; i < hangDoiToiDa + 2; i++) {
      await hang.them(bc(i));
    }
    final lai = HangBaoLoi(TepJson.mo('${tam.path}/bao_cao_loi.json')).doc();
    expect(lai, hasLength(hangDoiToiDa));
    expect(lai.first.kieu, 'E2');
  });

  test('lỗi lặp lại không ghi đĩa lần nữa', () async {
    await hang.them(bc(1));
    final tep = File('${tam.path}/bao_cao_loi.json')..deleteSync();
    await hang.them(bc(1));
    expect(tep.existsSync(), isFalse);
  });

  test('batLoi ghi lỗi Flutter vào tệp, vẫn gọi bộ xử lý gốc', () async {
    final goc = FlutterError.onError;
    final gocNen = PlatformDispatcher.instance.onError;
    addTearDown(() {
      FlutterError.onError = goc;
      PlatformDispatcher.instance.onError = gocNen;
    });
    var goi = 0;
    FlutterError.onError = (_) => goi++;
    batLoi(hang, '0.1.0', dongHo: () => 7);
    FlutterError.onError!(
      FlutterErrorDetails(exception: StateError('tại 21.028712')),
    );
    await pumpEventQueue();
    expect(goi, 1);
    final b = hang.doc().single;
    expect((b.loai, b.phienBan, b.luc), ('flutter', '0.1.0', 7));
    expect(
      b.toJson().toString(),
      isNot(contains('21.02')),
      reason: 'không giữ thông điệp',
    );
  });

  group('xoaTepBanCu', () {
    File tep(String ten) => File('${tam.path}/$ten');

    test('xoá tệp của phần đã bỏ + khoá thiết bị, giữ tệp khác', () async {
      const cu = [
        'quyen_loi.json',
        'dinh_danh.json',
        'rasp.json',
        'cau_hinh_tu_xa.json',
      ];
      for (final t in [...cu, 'cai_dat.json']) {
        tep(t).writeAsStringSync('{}');
      }
      var khoa = 0;
      await xoaTepBanCu(tam.path, xoaKhoa: () async => khoa++);
      expect(khoa, 1);
      for (final t in cu) {
        expect(tep(t).existsSync(), isFalse, reason: t);
      }
      expect(tep('cai_dat.json').existsSync(), isTrue);
    });

    test('bản cài mới: không gọi Keystore', () async {
      var khoa = 0;
      await xoaTepBanCu(tam.path, xoaKhoa: () async => khoa++);
      expect(khoa, 0);
    });
  });
}
