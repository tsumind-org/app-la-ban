import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:app_shell/src/bao_loi.dart';
import 'package:app_shell/src/gioi_thieu.dart';
import 'package:app_shell/src/rieng_tu.dart';
import 'package:core/core.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:settings_feature/settings_feature.dart';
import 'package:storage/storage.dart';
import 'package:test_kit/test_kit.dart';
import 'package:waypoint_feature/waypoint_feature.dart';

import 'ho_tro.dart';

/// Nền tảng tab Điểm giả: chỉ ghi lại tệp được lưu.
final class _NenTang implements NenTangDiem {
  final tep = <(String, String, Uint8List)>[];

  @override
  Future<bool> luuTep(String tenGoiY, String mime, Uint8List duLieu) async {
    tep.add((tenGoiY, mime, duLieu));
    return true;
  }

  @override
  Future<AnhMoi?> chonAnh() async => null;

  @override
  Future<Uint8List?> moTep() async => null;

  @override
  Future<void> chiaSeChu(String chu, {required String tieuDe}) async {}
}

void main() {
  setUpAll(napFontThat);

  test('diemXuat: thời điểm ISO 8601 UTC, đủ trường', () {
    final d = diemXuat((
      id: 'a',
      ten: 'Hồ Gươm',
      viDo: 21.0287,
      kinhDo: 105.8524,
      caoDo: null,
      ghiChu: '',
      taoLuc: DateTime.utc(2026, 10, 30, 1).millisecondsSinceEpoch,
      suaLuc: DateTime.utc(2026, 10, 30, 2).millisecondsSinceEpoch,
    ));
    expect(d, {
      'id': 'a',
      'ten': 'Hồ Gươm',
      'viDo': 21.0287,
      'kinhDo': 105.8524,
      'caoDo': null,
      'ghiChu': '',
      'taoLuc': '2026-10-30T01:00:00.000Z',
      'suaLuc': '2026-10-30T02:00:00.000Z',
    });
  });

  group('noiRiengTu với kho thật', () {
    late Directory tm;
    setUp(() => tm = Directory.systemTemp.createTempSync('rieng_tu'));
    tearDown(() => tm.deleteSync(recursive: true));

    test('xuất JSON gồm cài đặt + điểm; xoá gọi đúng hàm; không có '
        'kho -> ẩn nút', () async {
      final kho = await KhoLuuTru.mo(
        phienBanApp: '0.1.0',
        khoKhoa: KhoKhoaBoNho(tm.path),
        nen: false,
      );
      addTearDown(kho.dong);
      await KhoDiemDrift(kho.csdl!).luu(
        const DiemMoc(
          id: 'a',
          ten: 'Điểm A',
          viDo: 21,
          kinhDo: 105,
          taoLuc: 1,
          suaLuc: 1,
        ),
      );
      await kho.caiDat.ghi(caiDatDaXemJson());
      final nt = _NenTang();
      final hang = HangBaoLoi(TepJson.mo('${tm.path}/bao_cao_loi.json'));
      await hang.them(
        const BaoCaoLoi(
          loai: 'dart',
          kieu: 'StateError',
          nganXep: '#0',
          phienBan: '0.1.0',
          luc: 1,
        ),
      );
      var xoa = 0;
      final c = ProviderContainer(
        overrides: [
          ...noiRiengTu(
            kho,
            baoLoi: hang,
            nenTang: nt,
            xoaToanBo: () async => xoa++,
          ),
        ],
      );
      addTearDown(c.dispose);
      final hd = c.read(hanhDongRiengTuProvider);
      expect(await hd.demDiem!(), 1);
      expect(await hd.xuatDuLieu!(), isTrue);
      final (ten, mime, byte) = nt.tep.single;
      expect(ten, matches(RegExp(r'^la-ban-du-lieu-\d{8}\.json$')));
      expect(mime, 'application/json');
      final j = jsonDecode(utf8.decode(byte)) as Map<String, Object?>;
      expect(j['dinhDang'], dinhDangXuat);
      expect(j['phienBanApp'], isNotEmpty);
      expect((j['caiDat']! as Map)['daXemGioiThieu'], isTrue);
      expect((j['diem']! as List).single, containsPair('ten', 'Điểm A'));
      expect(await hd.xuatBaoLoi!(), isTrue);
      final bl =
          jsonDecode(utf8.decode(nt.tep.last.$3)) as Map<String, Object?>;
      expect(nt.tep.last.$1, startsWith('la-ban-bao-loi-'));
      expect((bl['suCo']! as List).single, containsPair('kieu', 'StateError'));
      expect(bl.containsKey('viTri'), isFalse);
      await hd.xoaToanBo!();
      expect(xoa, 1);

      final c2 = ProviderContainer(overrides: noiRiengTu(null));
      addTearDown(c2.dispose);
      final hd2 = c2.read(hanhDongRiengTuProvider);
      expect(hd2.demDiem, isNull);
      expect(hd2.xuatDuLieu, isNull);
      expect(hd2.xuatBaoLoi, isNull);
      expect(hd2.xoaToanBo, isNull);
      expect(hd2.moLienKet, isNotNull);
      expect(hd2.moCaiDatHeThong, isNotNull);
    });
  });

  testWidgets('liên kết chính sách: hỏi trước, Huỷ thì không mở', (
    tester,
  ) async {
    final mo = <Uri>[];
    await tester.pumpWidget(
      ProviderScope(
        overrides: noiRiengTu(
          null,
          moTrang: (u) async {
            mo.add(u);
            return true;
          },
        ),
        child: khungThu(
          const Scaffold(body: SingleChildScrollView(child: ThongBaoDuLieu())),
          o: oChup.first,
        ),
      ),
    );
    final nut = find.byKey(const ValueKey('chinh-sach'));
    await tester.tap(nut);
    await tester.pumpAndSettle();
    expect(find.textContaining('compass.tsumind.com'), findsWidgets);
    await tester.tap(find.text('Huỷ'));
    await tester.pumpAndSettle();
    expect(mo, isEmpty);
    await tester.tap(nut);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Mở chính sách quyền riêng tư'));
    await tester.pumpAndSettle();
    expect(mo, [Uri.parse('https://compass.tsumind.com/privacy/')]);
  });

  testWidgets('màn giới thiệu: một nút Bắt đầu, không hỏi gửi dữ liệu', (
    tester,
  ) async {
    datManHinh(tester, manHinh12[3]);
    datHeThong(tester, oChup.first);
    await tester.pumpWidget(appThu(daXem: false));
    await tester.pump(const Duration(seconds: 2));
    expect(find.byType(ManGioiThieu), findsOneWidget);
    expect(find.text('Dữ liệu của bạn'), findsOneWidget);
    expect(find.byKey(const ValueKey('ngoai-tuyen')), findsNothing);
    await tester.tap(find.byKey(const ValueKey('bat-dau')));
    await tester.pumpAndSettle();
    expect(find.byType(ManGioiThieu), findsNothing);
    expect(find.byType(NavigationBar), findsOneWidget);
  });
}
