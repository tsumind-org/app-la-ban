import 'package:design_system/design_system.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(Widget w) => MaterialApp(theme: LbTheme.light, home: w);

void main() {
  group('LbNutNoi', () {
    testWidgets('nền tròn phẳng, vùng chạm >= 48 dp, nhãn trợ năng, bấm được', (
      tester,
    ) async {
      var bam = 0;
      await tester.pumpWidget(
        _app(
          Scaffold(
            body: Center(
              child: LbNutNoi(
                icon: LbIcons.ghimGps,
                nhan: 'Vị trí của tôi',
                hienNhan: false,
                onPressed: () => bam++,
              ),
            ),
          ),
        ),
      );
      final co = tester.getSize(find.byType(LbNutNoi));
      expect(co.width, greaterThanOrEqualTo(48));
      expect(co.height, greaterThanOrEqualTo(48));
      expect(
        find.descendant(
          of: find.byType(LbNutNoi),
          matching: find.byType(Material),
        ),
        findsNothing,
        reason: 'không có nền khối (FAB / Material)',
      );
      expect(find.bySemanticsLabel('Vị trí của tôi'), findsOneWidget);
      await tester.tap(find.byType(LbNutNoi));
      expect(bam, 1);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    });

    testWidgets('có nhãn hiện chữ; null onPressed -> tắt', (tester) async {
      await tester.pumpWidget(
        _app(
          const Scaffold(
            body: Center(
              child: LbNutNoi(
                icon: LbIcons.bacThuc,
                nhan: 'Bắc lên trên',
                onPressed: null,
              ),
            ),
          ),
        ),
      );
      // Hai lớp: viền màu nền + chữ.
      expect(find.text('Bắc lên trên'), findsNWidgets(2));
      expect(
        tester.getSemantics(find.byType(LbNutNoi)),
        matchesSemantics(
          label: 'Bắc lên trên',
          isButton: true,
          hasEnabledState: true,
        ),
      );
    });
  });

  group('LbHeader', () {
    for (final (ten, theme, icon) in [
      ('sáng', LbTheme.light, Brightness.dark),
      ('tối', LbTheme.dark, Brightness.light),
    ]) {
      testWidgets('phẳng: nền đặc, đường kẻ dưới, không kính mờ ($ten)', (
        tester,
      ) async {
        await tester.pumpWidget(
          MaterialApp(
            theme: theme,
            home: Scaffold(
              extendBodyBehindAppBar: true,
              appBar: const LbHeader(title: Text('Điểm')),
              body: ListView(
                children: [for (var i = 0; i < 30; i++) Text('$i')],
              ),
            ),
          ),
        );
        await tester.drag(find.byType(ListView), const Offset(0, -200));
        await tester.pumpAndSettle();
        expect(find.byType(BackdropFilter), findsNothing);
        final nen = tester.widget<Material>(
          find
              .descendant(
                of: find.byType(AppBar),
                matching: find.byType(Material),
              )
              .first,
        );
        expect(nen.color, theme.colorScheme.surface);
        expect(nen.color!.a, 1);
        expect(nen.elevation, 0);
        expect(
          (nen.shape! as Border).bottom.color,
          theme.colorScheme.outlineVariant,
        );
        // Icon thanh trạng thái ngược màu nền (lỗi thấy trên M32).
        expect(
          tester
              .widget<AppBar>(find.byType(AppBar))
              .systemOverlayStyle
              ?.statusBarIconBrightness,
          icon,
        );
        expect(find.text('Điểm'), findsOneWidget);
      });
    }
  });

  test('chủ đề phẳng: mọi lớp nổi không đổ bóng (Q75)', () {
    for (final t in [LbTheme.light, LbTheme.dark]) {
      expect(t.cardTheme.elevation, 0);
      expect(t.dialogTheme.elevation, 0);
      expect(t.popupMenuTheme.elevation, 0);
      expect(t.menuTheme.style?.elevation?.resolve({}), 0);
      expect(t.bottomSheetTheme.modalElevation, 0);
      expect(t.snackBarTheme.elevation, 0);
      expect(t.floatingActionButtonTheme.elevation, 0);
      expect(t.navigationBarTheme.elevation, 0);
    }
  });
}
