import 'dart:math' as math;

import 'package:design_system/design_system.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

// Đo tương phản thật của thanh dưới và rail (DESIGN_SYSTEM.md mục 1.1,
// HD-0209): biểu tượng >= 3:1, nhãn >= 4,5:1; màu trong suốt trộn lên nền.
double _tuongPhan(Color tren, Color nen) {
  final a = Color.alphaBlend(tren, nen).computeLuminance();
  final b = nen.computeLuminance();
  return (math.max(a, b) + 0.05) / (math.min(a, b) + 0.05);
}

void main() {
  for (final (ten, t) in [('Sáng', LbTheme.light), ('Tối', LbTheme.dark)]) {
    test('thanh dưới - $ten', () {
      final nb = t.navigationBarTheme;
      final nen = nb.backgroundColor!;
      final vien = Color.alphaBlend(nb.indicatorColor!, nen);
      final chon = nb.iconTheme!.resolve({WidgetState.selected})!.color!;
      final thuong = nb.iconTheme!.resolve({})!.color!;
      expect(_tuongPhan(chon, vien), greaterThanOrEqualTo(3));
      expect(_tuongPhan(thuong, nen), greaterThanOrEqualTo(3));
      for (final s in [
        <WidgetState>{},
        {WidgetState.selected},
      ]) {
        final chu = nb.labelTextStyle!.resolve(s)!.color!;
        expect(_tuongPhan(chu, nen), greaterThanOrEqualTo(4.5));
      }
    });

    test('rail - $ten', () {
      final r = t.navigationRailTheme;
      final nen = r.backgroundColor!;
      final vien = Color.alphaBlend(r.indicatorColor!, nen);
      expect(
        _tuongPhan(r.selectedIconTheme!.color!, vien),
        greaterThanOrEqualTo(3),
      );
      expect(
        _tuongPhan(r.unselectedIconTheme!.color!, nen),
        greaterThanOrEqualTo(3),
      );
      for (final c in [r.selectedLabelTextStyle, r.unselectedLabelTextStyle]) {
        expect(_tuongPhan(c!.color!, nen), greaterThanOrEqualTo(4.5));
      }
    });
  }
}
