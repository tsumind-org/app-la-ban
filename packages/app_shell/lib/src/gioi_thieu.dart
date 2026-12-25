import 'dart:math' as math;

import 'package:design_system/design_system.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:i18n/i18n.dart';
import 'package:settings_feature/settings_feature.dart';

/// Màn giới thiệu lần đầu: logo động (cùng biểu tượng với splash native ->
/// chuyển mượt), một câu giới thiệu, dữ liệu nằm ở đâu và nút Bắt đầu.
class ManGioiThieu extends ConsumerWidget {
  const new({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final l10n = context.l10n;
    final chu = Theme.of(context).textTheme;
    final tb = ref.read(caiDatProvider.notifier);
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: LayoutBuilder(
                builder: (context, rang) => SingleChildScrollView(
                  padding: const EdgeInsets.all(LbSpacing.lg),
                  child: Center(
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 480),
                      child: Column(
                        children: [
                          LbLogoDong(
                            // Màn thấp / chữ lớn: logo nhỏ lại, nhường
                            // chỗ cho thông báo dữ liệu.
                            size: [
                              120.0,
                              rang.biggest.shortestSide * 0.3,
                              rang.maxHeight * 0.18,
                            ].reduce(math.min),
                            semanticLabel: l10n.logoLabel,
                          ),
                          const SizedBox(height: LbSpacing.md),
                          Semantics(
                            header: true,
                            child: Text(
                              l10n.onboardingTitle,
                              style: chu.headlineSmall,
                              textAlign: TextAlign.center,
                            ),
                          ),
                          const SizedBox(height: LbSpacing.xs),
                          Text(
                            l10n.onboardingBody,
                            style: chu.bodyLarge,
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: LbSpacing.lg),
                          const ThongBaoDuLieu(),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(
                LbSpacing.md,
                LbSpacing.xs,
                LbSpacing.md,
                LbSpacing.md,
              ),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 480),
                child: SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    key: const ValueKey('bat-dau'),
                    onPressed: tb.xongGioiThieu,
                    child: Text(l10n.onboardingStart),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
