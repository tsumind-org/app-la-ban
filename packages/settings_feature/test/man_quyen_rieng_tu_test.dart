// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:settings_feature/settings_feature.dart';
import 'package:test_kit/test_kit.dart';

/// Ghi lại thao tác của màn để kiểm.
final class _Ghi {
  int xuat = 0;
  int baoLoi = 0;
  int xoa = 0;
  int caiDat = 0;
  final mo = <Uri>[];
  bool xuatDuoc = true;

  HanhDongRiengTu get hanhDong => HanhDongRiengTu(
    demDiem: () async => 3,
    xuatDuLieu: () async {
      xuat++;
      return xuatDuoc;
    },
    xoaToanBo: () async => xoa++,
    xuatBaoLoi: () async {
      baoLoi++;
      return true;
    },
    moLienKet: (u) async {
      mo.add(u);
      return true;
    },
    moCaiDatHeThong: () async => caiDat++,
  );
}

/// Cuộn tới mục rồi đưa hẳn vào giữa vùng nhìn (sát mép thì tap trượt).
Future<void> _toi(WidgetTester tester, String khoa) async {
  final f = find.byKey(ValueKey(khoa));
  await tester.scrollUntilVisible(f, 100);
  await tester.ensureVisible(f);
  await tester.pumpAndSettle();
}

void main() {
  setUpAll(napFontThat);

  Widget dung(OMaTran o, {_Ghi? ghi}) => ProviderScope(
    overrides: [
      hanhDongRiengTuProvider.overrideWithValue((ghi ?? _Ghi()).hanhDong),
    ],
    child: khungThu(const ManQuyenRiengTu(), o: o),
  );

  testWidgets('trợ năng: vùng chạm, nhãn, tương phản', (tester) async {
    await kiemTroNang(tester, dung);
  });

  testWidgets('ma trận 12 kích thước x theme x ngôn ngữ x cỡ chữ: không tràn', (
    tester,
  ) async {
    await kiemMaTran(tester, dung);
  });

  testWidgets('golden', (tester) async {
    await chupGolden(tester, 'man_quyen_rieng_tu', dung);
  });

  testWidgets('không nối nền tảng: chỉ còn thông báo', (tester) async {
    await tester.pumpWidget(
      ProviderScope(child: khungThu(const ManQuyenRiengTu(), o: oChup.first)),
    );
    await tester.pumpAndSettle();
    expect(find.text('Dữ liệu của bạn'), findsOneWidget);
    expect(find.byType(Switch), findsNothing);
    expect(find.byKey(const ValueKey('chinh-sach')), findsNothing);
    expect(find.byKey(const ValueKey('xuat')), findsNothing);
    expect(find.byKey(const ValueKey('xoa-het')), findsNothing);
    expect(find.byKey(const ValueKey('xuat-bao-loi')), findsNothing);
    expect(find.byKey(const ValueKey('cai-dat-he-thong')), findsNothing);
  });

  testWidgets('xuất dữ liệu báo kết quả', (tester) async {
    final g = _Ghi();
    await tester.pumpWidget(dung(oChup.first, ghi: g));
    await tester.pumpAndSettle();
    await _toi(tester, 'xuat');
    await tester.tap(find.byKey(const ValueKey('xuat')));
    await tester.pumpAndSettle();
    expect(g.xuat, 1);
    expect(find.text('Đã lưu tệp dữ liệu'), findsOneWidget);
    g.xuatDuoc = false;
    await tester.tap(find.byKey(const ValueKey('xuat')));
    await tester.pumpAndSettle();
    expect(find.text('Chưa lưu tệp dữ liệu'), findsOneWidget);
    ScaffoldMessenger.of(tester.element(find.byType(ManQuyenRiengTu)))
        .hideCurrentSnackBar();
    await tester.pumpAndSettle();
    await _toi(tester, 'xuat-bao-loi');
    await tester.tap(find.byKey(const ValueKey('xuat-bao-loi')));
    await tester.pumpAndSettle();
    expect(g.baoLoi, 1);
    expect(find.text('Đã lưu tệp dữ liệu'), findsOneWidget);
    expect(find.text('3 điểm mốc đã lưu'), findsOneWidget);
  });

  testWidgets('xoá toàn bộ cần xác nhận', (tester) async {
    final g = _Ghi();
    await tester.pumpWidget(dung(oChup.first, ghi: g));
    await tester.pumpAndSettle();
    await _toi(tester, 'xoa-het');
    await tester.tap(find.byKey(const ValueKey('xoa-het')));
    await tester.pumpAndSettle();
    expect(find.text('Xoá toàn bộ dữ liệu?'), findsOneWidget);
    await tester.tap(find.text('Huỷ'));
    await tester.pumpAndSettle();
    expect(g.xoa, 0);
    await tester.tap(find.byKey(const ValueKey('xoa-het')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('xac-nhan-xoa')));
    await tester.pumpAndSettle();
    expect(g.xoa, 1);
  });

  testWidgets('mở chính sách và cài đặt hệ thống', (tester) async {
    final g = _Ghi();
    await tester.pumpWidget(dung(oChup.first, ghi: g));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('chinh-sach')));
    await tester.pump();
    expect(g.mo.single.toString(), 'https://compass.tsumind.com/privacy/');
    await _toi(tester, 'cai-dat-he-thong');
    await tester.tap(find.byKey(const ValueKey('cai-dat-he-thong')));
    await tester.pump();
    expect(g.caiDat, 1);
  });

  testWidgets('tab Cài đặt mở màn Quyền riêng tư', (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        child: khungThu(const ManCaiDat(phienBan: '1.0.0'), o: oChup.first),
      ),
    );
    await _toi(tester, 'quyen-rieng-tu');
    await tester.tap(find.byKey(const ValueKey('quyen-rieng-tu')));
    await tester.pumpAndSettle();
    expect(find.byType(ManQuyenRiengTu), findsOneWidget);
  });
}
