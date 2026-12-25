import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:app_shell/src/cong_cap_nhat.dart';
import 'package:app_shell/src/cong_truc_tuyen.dart';
import 'package:app_shell/src/flavor.dart';
import 'package:app_shell/src/kenh.dart';
import 'package:app_shell/src/luu_tru.dart';
import 'package:compass_feature/compass_feature.dart';
import 'package:cryptography/cryptography.dart';
import 'package:cryptography/dart.dart';
// ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:i18n/i18n.dart';
import 'package:network/network.dart';
import 'package:settings_feature/settings_feature.dart';
import 'package:storage/storage.dart';
import 'package:test_kit/test_kit.dart';
import 'package:tsumind_ui/tsumind_ui.dart';
import 'package:tsumind_update_gate/tsumind_update_gate.dart';

import 'ho_tro.dart';

/// APP_INTEGRITY mục 6: bản cũ thấy yêu cầu cập nhật, không có lối bỏ qua
/// (`update_gate` trong app-integrity.json).
class _Nguon implements TsuManifestSource {
  new(this.tra);
  final Future<TsuSignedManifest> Function() tra;
  int lan = 0;
  @override
  Future<TsuSignedManifest> fetch() {
    lan++;
    return tra();
  }
}

String _b64(List<int> b) => base64Url.encode(b).replaceAll('=', '');

void main() {
  late SimpleKeyPair cap;
  late Map<String, String> khoa;
  setUpAll(() async {
    await napFontThat();
    cap = await DartEd25519().newKeyPair();
    khoa = {'thu': _b64((await cap.extractPublicKey()).bytes)};
  });

  Future<TsuSignedManifest> banKe(Map<String, Object?> kenh) async {
    final t = DateTime.now().millisecondsSinceEpoch ~/ 1000 - 60;
    final p = Uint8List.fromList(
      utf8.encode(
        jsonEncode({
          'v': 1,
          'issued_at': t,
          'expires_at': t + 86400,
          'products': {
            'compass': {'channels': kenh},
          },
        }),
      ),
    );
    final h = _b64(utf8.encode('{"alg":"EdDSA","kid":"thu"}'));
    final s = await DartEd25519().sign(
      ascii.encode('$h.${_b64(p)}'),
      keyPair: cap,
    );
    return (payload: p, signature: '$h..${_b64(s.bytes)}');
  }

  TsuUpdateGate cong(TsuManifestSource nguon) => TsuUpdateGate(
    product: 'compass',
    channel: 'github',
    platform: 'android',
    version: '26.11.2101',
    store: InMemoryKeyValueStore(),
    source: nguon,
    keys: khoa,
  );

  const coBanMoi = {
    'github': {'latest': '26.12.2501', 'min': '26.1.0101'},
  };
  const theTab = ValueKey('tab/ban-do');

  /// Cổng đã khoá sẵn (kiểm trước khi dựng app).
  Future<TsuUpdateGate> congDaKhoa(WidgetTester t) async =>
      (await t.runAsync(() async {
        final g = cong(_Nguon(() => banKe(coBanMoi)));
        await g.check();
        return g;
      }))!;

  Widget app(TsuUpdateGate g, {Future<bool> Function()? xuat}) => appThu(
    them: [
      congCapNhatProvider.overrideWithValue(g),
      if (xuat != null)
        hanhDongRiengTuProvider.overrideWithValue(
          HanhDongRiengTu(xuatDuLieu: xuat),
        ),
    ],
  );

  test('kill-switch từ Remote Config tắt cờ tương ứng', () {
    final c = ProviderContainer(
      overrides: [
        cauHinhTuXaProvider.overrideWithValue(
          CauHinhTuXa(
            phatHanh: 1,
            het: 1 << 52,
            toiThieu: 1,
            khuyenNghi: 1,
            tat: const {'ban-do', 'ar'},
            pin: [for (final g in gocTinCay) g.pin],
            gocThem: const [],
          ),
        ),
      ],
    );
    addTearDown(c.dispose);
    final co = c.read(coTinhNangProvider);
    expect(co[CoTinhNang.banDo], isFalse);
    expect(co[CoTinhNang.ar], isFalse);
    expect(co[CoTinhNang.chiaSe], isTrue);
  });

  test('phiên bản trong pubspec đúng khuôn nên cổng thật có hiệu lực', () {
    final v = RegExp(
      r'^version: (\S+)',
      multiLine: true,
    ).firstMatch(File('../../app/pubspec.yaml').readAsStringSync())![1]!;
    final tam = Directory.systemTemp.createTempSync('laban');
    addTearDown(() => tam.deleteSync(recursive: true));
    final g = taoCongCapNhat(tam.path, v, CongTrucTuyen(mo: false));
    expect(g.isActive, isTrue);
    expect(kenhPhatHanh, 'github');
    expect(const TsuLinkPolicy().check(trangTai), isNotNull);
  });

  test('chưa đồng ý trực tuyến: không gọi mạng; đồng ý rồi thì gọi', () async {
    final nguon = _Nguon(() => banKe(coBanMoi));
    final dongY = CongTrucTuyen(mo: false);
    final g = cong(NguonTheoDongY(dongY, nguon));
    await g.check();
    expect((nguon.lan, g.isLocked), (0, false));
    dongY.value = true;
    await g.check();
    expect((nguon.lan, g.isLocked), (1, true));
  });

  test('bản kê đệm trong tệp còn nguyên sau khi mở lại app', () async {
    final tam = Directory.systemTemp.createTempSync('laban');
    addTearDown(() => tam.deleteSync(recursive: true));
    final duong = '${tam.path}/ban_ke.json';
    await KhoBanKe(TepJson.mo(duong)).write('a', 'x');
    final kho = KhoBanKe(TepJson.mo(duong));
    expect(await kho.read('a'), 'x');
    await kho.delete('a');
    expect(await KhoBanKe(TepJson.mo(duong)).read('a'), isNull);
  });

  testWidgets('có bản mới, chưa dưới mức tối thiểu: vẫn khoá, đúng hai nút', (
    t,
  ) async {
    datHeThong(t, oChup.first);
    await t.pumpWidget(app(await congDaKhoa(t)));
    await t.pumpAndSettle();
    expect(find.text('Cần cập nhật ứng dụng'), findsOneWidget);
    expect(find.textContaining('26.12.2501'), findsOneWidget);
    expect(find.byType(TsuButton), findsNWidgets(2));
    expect(find.text('Cập nhật ngay'), findsOneWidget);
    expect(find.text('Xuất dữ liệu'), findsOneWidget);
    expect(find.text('Để sau'), findsNothing);
    expect(find.byKey(theTab), findsNothing);
  });

  testWidgets('huy hiệu bản cũ: chậm một bản thì vàng, từ hai bản thì đỏ', (
    t,
  ) async {
    datHeThong(t, oChup.first);
    for (final (recent, k) in [
      (['26.12.2501'], 1),
      (['26.12.2502', '26.12.2501'], 2),
    ]) {
      final g = cong(
        _Nguon(
          () => banKe({
            'github': {'latest': recent.first, 'recent': recent},
          }),
        ),
      );
      await t.runAsync(g.check);
      await t.pumpWidget(app(g));
      await t.pumpAndSettle();
      expect(
        t.widget<TsuUpdateBadge>(find.byType(TsuUpdateBadge)).soBanCham,
        k,
      );
      await t.pumpWidget(const SizedBox());
    }
  });

  testWidgets('gói ký bằng khoá khác: khoá, mở trang tải trên website', (
    t,
  ) async {
    datHeThong(t, oChup.first);
    TsuUpdateGate goi(List<String> ky) => TsuUpdateGate(
      product: 'compass',
      channel: 'play',
      platform: 'android',
      version: '26.11.2101',
      store: InMemoryKeyValueStore(),
      source: _Nguon(() async => throw StateError('chưa đồng ý trực tuyến')),
      officialCerts: Flavor.chungChiHopLe.join(','),
      readSigners: () async => ky,
    );
    for (final c in Flavor.chungChiHopLe) {
      final g = goi([c]);
      await t.runAsync(g.check);
      expect(g.isLocked, isFalse);
    }
    final g = goi(['cd' * 32]);
    await t.runAsync(g.check);
    await t.pumpWidget(app(g));
    await t.pumpAndSettle();
    expect(find.text('Phiên bản không chính thức'), findsOneWidget);
    expect(find.byKey(theTab), findsNothing);
    await t.tap(find.text('Tải bản chính thức'));
    await t.pumpAndSettle();
    expect(find.textContaining('compass.tsumind.com'), findsWidgets);
  });

  testWidgets('đang dùng thì khoá: gỡ app bên dưới, nhả cảm biến', (t) async {
    datHeThong(t, oChup.first);
    var tra = (await t.runAsync(() => banKe(const {})))!;
    final g = cong(_Nguon(() async => tra));
    await t.pumpWidget(app(g));
    await t.runAsync(g.check);
    await t.pumpAndSettle();
    final c = ProviderScope.containerOf(t.element(find.byKey(theTab)));
    expect(c.exists(huongProvider), isTrue, reason: 'đang nghe cảm biến');

    tra = (await t.runAsync(() => banKe(coBanMoi)))!;
    await t.runAsync(g.check);
    await t.pumpAndSettle();
    expect(find.byKey(theTab), findsNothing);
    expect(c.exists(huongProvider), isFalse, reason: 'khoá thì nhả cảm biến');

    // Mở trình duyệt tải bản mới rồi quay lại: vẫn khoá.
    [
      AppLifecycleState.inactive,
      AppLifecycleState.hidden,
      AppLifecycleState.paused,
      AppLifecycleState.hidden,
      AppLifecycleState.inactive,
      AppLifecycleState.resumed,
    ].forEach(t.binding.handleAppLifecycleStateChanged);
    await t.pumpAndSettle();
    expect(c.exists(huongProvider), isFalse);

    tra = (await t.runAsync(() => banKe(const {})))!;
    await t.runAsync(g.check);
    await t.pumpAndSettle();
    expect(find.byKey(theTab), findsOneWidget);
  });

  testWidgets('Xuất dữ liệu chạy được khi đang khoá, báo kết quả', (t) async {
    datHeThong(t, oChup.first);
    var lan = 0;
    await t.pumpWidget(
      app(
        await congDaKhoa(t),
        xuat: () async {
          lan++;
          return true;
        },
      ),
    );
    await t.pumpAndSettle();
    await t.tap(find.text('Xuất dữ liệu'));
    await t.pumpAndSettle();
    expect(lan, 1);
    expect(find.byType(SnackBar), findsOneWidget);
  });

  for (final (kenh, trang, nut) in [
    ('github', trangTai, 'Mở trang tải bản mới'),
    ('play', trangPlay, 'Mở Google Play'),
  ]) {
    testWidgets('kênh $kenh: Cập nhật ngay hỏi xác nhận rồi mới mở', (t) async {
      datHeThong(t, oChup.first);
      final mo = <String>[];
      await t.pumpWidget(
        ProviderScope(
          overrides: [
            congCapNhatProvider.overrideWithValue(await congDaKhoa(t)),
          ],
          child: MaterialApp(
            localizationsDelegates: const [
              LbL10n.delegate,
              // ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
              GlobalMaterialLocalizations.delegate,
              GlobalWidgetsLocalizations.delegate,
              // ignore: deprecated_member_use, chờ mọi gói chuyển sang material_ui
              GlobalCupertinoLocalizations.delegate,
            ],
            locale: const Locale('vi'),
            supportedLocales: const [Locale('vi')],
            builder: (_, con) => KhungCapNhat(
              kenh: kenh,
              moTrang: (u) async {
                mo.add('$u');
                return true;
              },
              child: con!,
            ),
            home: const SizedBox(),
          ),
        ),
      );
      await t.pumpAndSettle();
      await t.tap(find.text('Cập nhật ngay'));
      await t.pumpAndSettle();
      expect(mo, isEmpty);
      await t.tap(find.text(nut));
      await t.pumpAndSettle();
      expect(mo, [trang]);
    });
  }

  test('mã app trùng cấu hình Android', () {
    final g = File('../../app/android/app/build.gradle.kts');
    expect(g.readAsStringSync(), contains('applicationId = "$maApp"'));
  });

  testWidgets('mất mạng: dùng app bình thường', (t) async {
    datHeThong(t, oChup.first);
    final g = cong(_Nguon(() async => throw const SocketException('x')));
    await t.pumpWidget(app(g));
    await t.runAsync(g.check);
    await t.pumpAndSettle();
    expect(find.byKey(theTab), findsOneWidget);
  });

  testWidgets('ma trận: màn cập nhật không tràn', (t) async {
    final g = await congDaKhoa(t);
    await kiemMaTran(t, (o) {
      datHeThong(t, o);
      return app(g);
    });
  });

  testWidgets('golden: màn cập nhật', (t) async {
    final g = await congDaKhoa(t);
    // Ảnh huy hiệu nạp bất đồng bộ: nạp trước để ảnh chụp nào cũng có.
    datHeThong(t, oChup.first);
    await t.pumpWidget(app(g));
    for (final e in find.byType(Image).evaluate()) {
      await t.runAsync(() => precacheImage((e.widget as Image).image, e));
    }
    await chupGolden(t, 'man_cap_nhat', (o) {
      datHeThong(t, o);
      return app(g);
    });
  });
}
