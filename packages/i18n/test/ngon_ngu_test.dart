import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:i18n/i18n.dart';

void main() {
  test('gen-l10n chỉ có tiếng Việt', () {
    expect(LbL10n.supportedLocales, [LbNgonNgu.vi]);
  });

  testWidgets('context.l10n đọc chuỗi theo Localizations', (tester) async {
    await tester.pumpWidget(
      Localizations(
        locale: LbNgonNgu.vi,
        delegates: const [
          LbL10n.delegate,
          DefaultWidgetsLocalizations.delegate,
        ],
        child: const _Doc(),
      ),
    );
    await tester.pump();
    expect(find.text('Phiên bản 1.2.3'), findsOneWidget);
  });
}

class _Doc extends StatelessWidget {
  const new();

  @override
  Widget build(BuildContext context) => Text(
    context.l10n.settingsVersion('1.2.3'),
    textDirection: TextDirection.ltr,
  );
}
