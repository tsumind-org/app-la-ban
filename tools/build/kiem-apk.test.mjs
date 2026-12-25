import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kiemApk, phanTichManifest } from './kiem-apk-luat.mjs';

const ANDROID = 'http://schemas.android.com/apk/res/android';
const manifest = ({ debuggable = false, them = '' } = {}) => `N: android=${ANDROID} (line=2)
  E: manifest (line=2)
    A: package="com.tsumind.laban" (Raw: "com.tsumind.laban")
    E: application (line=10)
      A: ${ANDROID}:label(0x01010001)="La bàn" (Raw: "La bàn")
${debuggable ? `      A: ${ANDROID}:debuggable(0x0101000f)=true\n` : ''}      E: activity (line=20)
        A: ${ANDROID}:name(0x01010003)="com.tsumind.laban.MainActivity" (Raw: "com.tsumind.laban.MainActivity")
        A: ${ANDROID}:exported(0x01010010)=true
        E: intent-filter (line=30)
          E: action (line=31)
            A: ${ANDROID}:name(0x01010003)="android.intent.action.MAIN" (Raw: "android.intent.action.MAIN")
      E: activity (line=40)
        A: ${ANDROID}:name(0x01010003)="com.google.android.play.core.common.PlayCoreDialogWrapperActivity" (Raw: "x")
        A: ${ANDROID}:exported(0x01010010)=false
${them}`;

const tep = ['AndroidManifest.xml', 'classes.dex', 'lib/arm64-v8a/libflutter.so'];

test('phân tích manifest: tên, exported, intent-filter của đúng thành phần', () => {
  const m = phanTichManifest(manifest());
  assert.equal(m.debuggable, false);
  assert.deepEqual(
    m.thanhPhan.map((t) => [t.ten, t.exported, t.coIntentFilter]),
    [
      ['com.tsumind.laban.MainActivity', true, true],
      ['com.google.android.play.core.common.PlayCoreDialogWrapperActivity', false, false],
    ],
  );
});

test('APK sạch -> không lỗi', () => {
  assert.deepEqual(kiemApk({ xmltree: manifest(), tep }), []);
});

test('debuggable / thành phần lạ exported / còn thư viện đã gỡ -> lỗi', () => {
  const them = `      E: receiver (line=50)
        A: ${ANDROID}:name(0x01010003)="com.vi.du.Nhan" (Raw: "com.vi.du.Nhan")
        A: ${ANDROID}:exported(0x01010010)=true
`;
  const loi = kiemApk({
    xmltree: manifest({ debuggable: true, them }),
    tep: ['classes.dex', 'lib/x86_64/libts.so', 'lib/x86_64/libla_ban_kt.so'],
  });
  assert.equal(loi.length, 4);
  assert.match(loi.join('\n'), /debuggable/);
  assert.match(loi.join('\n'), /com\.vi\.du\.Nhan/);
  assert.match(loi.join('\n'), /libts\.so/);
  assert.match(loi.join('\n'), /libla_ban_kt\.so/);
});

test('receiver exported nhưng giữ bằng quyền hệ thống DUMP (ProfileInstaller) -> đạt', () => {
  const them = `      E: receiver (line=50)
        A: ${ANDROID}:name(0x01010003)="androidx.profileinstaller.ProfileInstallReceiver" (Raw: "x")
        A: ${ANDROID}:permission(0x01010006)="android.permission.DUMP" (Raw: "android.permission.DUMP")
        A: ${ANDROID}:exported(0x01010010)=true
`;
  assert.deepEqual(kiemApk({ xmltree: manifest({ them }), tep }), []);
});

const quyenChuKy = (muc) => `    E: permission (line=5)
      A: ${ANDROID}:name(0x01010003)="com.tsumind.laban.permission.CHUYEN_PRO" (Raw: "com.tsumind.laban.permission.CHUYEN_PRO")
      A: ${ANDROID}:protectionLevel(0x01010009)=(type 0x11)${muc}
`;
const provider = (them = '') => `      E: provider (line=60)
        A: ${ANDROID}:name(0x01010003)="com.tsumind.laban.ChuyenProProvider" (Raw: "x")
        A: ${ANDROID}:exported(0x01010010)=true
        A: ${ANDROID}:readPermission(0x01010007)="com.tsumind.laban.permission.CHUYEN_PRO" (Raw: "x")
${them}      E: activity (line=70)
        A: ${ANDROID}:name(0x01010003)="com.tsumind.laban.MoChuyenProActivity" (Raw: "x")
        A: ${ANDROID}:exported(0x01010010)=true
        A: ${ANDROID}:permission(0x01010006)="com.tsumind.laban.permission.CHUYEN_PRO" (Raw: "x")
`;
const coQuyen = (muc, them) => manifest({ them }).replace('    E: application', `${quyenChuKy(muc)}    E: application`);
const ghi = `        A: ${ANDROID}:writePermission(0x01010008)="com.tsumind.laban.permission.CHUYEN_PRO" (Raw: "x")\n`;

test('M2b: provider + activity giữ bằng quyền signature của chính app -> đạt', () => {
  const m = phanTichManifest(coQuyen('0x2', provider(ghi)));
  assert.deepEqual([...m.quyenChuKy], ['com.tsumind.laban.permission.CHUYEN_PRO']);
  assert.deepEqual(kiemApk({ xmltree: coQuyen('0x2', provider(ghi)), tep }), []);
});

test('M2b: quyền normal / provider thiếu quyền ghi -> lỗi', () => {
  const thuong = kiemApk({ xmltree: coQuyen('0x0', provider(ghi)), tep });
  assert.equal(thuong.length, 2);
  const thieuGhi = kiemApk({ xmltree: coQuyen('0x2', provider()), tep });
  assert.deepEqual(thieuGhi, ['provider com.tsumind.laban.ChuyenProProvider exported=true (APP-06)']);
});

test('M2b: định dạng aapt2 thật (build-tools 36, đo 06/11) "protectionLevel(...)=0x00000002" -> signature', () => {
  const xml = coQuyen('0x2', provider(ghi)).replace('=(type 0x11)0x2', '=0x00000002');
  assert.match(xml, /protectionLevel\(0x01010009\)=0x00000002$/m);
  assert.deepEqual([...phanTichManifest(xml).quyenChuKy], ['com.tsumind.laban.permission.CHUYEN_PRO']);
  assert.deepEqual(kiemApk({ xmltree: xml, tep }), []);
});
