import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createPublicKey, generateKeyPairSync } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { docPassphrase, napKhoaMaHoa } from '../khoa-rieng.mjs';
import { chuanBiSaoLuu, ghiCongKhai, giuKhoaChay, huyBanSao, kiemChoTaiLen, kiemOCat, maHoaRa, thayBanCu, xacNhanDaTai } from './xoay-khoa.mjs';

const BIEN = 'LA_BAN_KHOA_SAO_LUU_PASS';
process.env[BIEN] = 'test-token-not-real';
const thuMuc = mkdtempSync(join(tmpdir(), 'xoay-khoa-'));
after(() => rmSync(thuMuc, { recursive: true, force: true }));
const pem = (k) => k.export({ type: 'pkcs8', format: 'pem' });
const rsa = () => generateKeyPairSync('rsa', { modulusLength: 2048 });
const ghi = (tep, nd) => writeFileSync(tep, nd, { mode: 0o600 });
const SCRIPT = fileURLToPath(import.meta.resolve('./xoay-khoa.mjs'));

test('đổi khoá công khai ở mọi môi trường, chạy lại không sinh thêm khoá', () => {
  const { privateKey, publicKey } = rsa();
  const tep = join(thuMuc, 'khoa-rieng.pem');
  ghi(tep, pem(privateKey));
  const ma = maHoaRa(tep, BIEN);
  assert.equal(readFileSync(tep, 'utf8'), pem(privateKey), 'bản cũ chưa bị đụng tới');
  assert.match(readFileSync(ma, 'utf8'), /BEGIN ENCRYPTED PRIVATE KEY/);

  const cu = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  const toml = join(thuMuc, 'wrangler.toml');
  writeFileSync(toml, `KHOA_SAO_LUU = "${cu}"\n[env.staging.vars]\nKHOA_SAO_LUU = "${cu}"\n`);
  const a = chuanBiSaoLuu(thuMuc, toml, ma, 2048);
  assert.ok(a.moi && existsSync(a.tep));
  assert.ok(readFileSync(toml, 'utf8').includes(cu), 'chưa ghi toml trước khi cất gói');
  assert.equal(chuanBiSaoLuu(thuMuc, toml, ma, 2048).kid, a.kid); // dừng giữa chừng: dùng lại khoá đã sinh
  ghiCongKhai(toml, a.congKhai);
  assert.equal(readFileSync(toml, 'utf8').split(a.congKhai).length, 3);
  assert.ok(!readFileSync(toml, 'utf8').includes(cu));
  assert.deepEqual(chuanBiSaoLuu(thuMuc, toml, ma, 2048), { ...a, moi: false });
});

test('ngắt giữa chừng ở mọi điểm: chạy lại thì xong, khoá không đổi, bản rõ bị huỷ', () => {
  const { privateKey, publicKey } = rsa();
  const tep = join(thuMuc, 'ngat.pem');
  const xong = () => {
    maHoaRa(tep, BIEN);
    thayBanCu(tep, BIEN);
    assert.ok(createPublicKey(napKhoaMaHoa(tep, BIEN)).equals(publicKey));
    assert.ok(!existsSync(`${tep}.cho-huy`) && !existsSync(`${tep}.moi`));
  };
  ghi(tep, pem(privateKey));
  xong();
  // Sau lần đổi tên thứ nhất: chỉ còn .cho-huy và .moi.
  renameSync(tep, `${tep}.moi`);
  ghi(`${tep}.cho-huy`, pem(privateKey));
  xong();
  // Trong lúc huỷ: bản rõ đã hỏng một phần, bản mã hoá đã đúng chỗ.
  ghi(`${tep}.cho-huy`, 'hỏng');
  xong();
  // .moi dở dang bị làm lại từ bản rõ còn nguyên.
  ghi(tep, pem(privateKey));
  ghi(`${tep}.moi`, 'dở');
  xong();
});

test('.moi của khoá khác thì không huỷ bản rõ', () => {
  const tep = join(thuMuc, 'lech.pem');
  ghi(tep, pem(rsa().privateKey));
  maHoaRa(tep, BIEN);
  ghi(tep, pem(rsa().privateKey));
  assert.throws(() => thayBanCu(tep, BIEN), /không khớp/);
  assert.ok(existsSync(tep));
});

test('bản sao cũ chỉ bị huỷ khi trùng khoá đã mã hoá', () => {
  const { privateKey } = rsa();
  const [chinh, sao, khac] = ['chinh', 'sao', 'khac'].map((t) => join(thuMuc, `${t}.pem`));
  ghi(chinh, pem(privateKey));
  ghi(sao, pem(privateKey));
  ghi(khac, pem(rsa().privateKey));
  maHoaRa(chinh, BIEN);
  thayBanCu(chinh, BIEN);
  assert.match(huyBanSao(khac, chinh), /KHÁC/);
  assert.ok(existsSync(khac));
  ghi(khac, 'hỏng');
  assert.match(huyBanSao(khac, chinh), /cần xem tay/);
  huyBanSao(sao, chinh);
  assert.ok(!existsSync(sao));
});

test('chặn: hai lượt chạy cùng lúc, cụm mật khẩu rỗng, chỗ cất không phải ổ rời', () => {
  const tep = join(thuMuc, 'lock');
  const mo = giuKhoaChay(tep);
  assert.throws(() => giuKhoaChay(tep), /lượt khác đang chạy/);
  mo();
  giuKhoaChay(tep)();

  const env = join(thuMuc, 'x.env');
  ghi(env, 'RONG=\nNHAY=""\nNGAN=abc\n');
  for (const b of ['RONG', 'NHAY', 'NGAN']) assert.throws(() => docPassphrase(b, env), /ngắn hơn 16/);

  assert.throws(() => kiemOCat('/dev/shm', () => 'USB'), /không phải ổ lưu trữ thật/);
  assert.throws(() => kiemOCat(homedir(), () => 'USB'), /không phải ổ/);
});

test('--onedrive: từ chối ổ RAM; chưa gõ DA TAI thì dừng trước khi thay khoá cũ', () => {
  assert.throws(() => kiemChoTaiLen('/dev/shm'), /không phải ổ lưu trữ thật/);
  assert.throws(() => kiemChoTaiLen('/khong/co'), /cần --onedrive/);
  assert.throws(() => xacNhanDaTai('/x.age', () => ''), /Khoá cũ còn nguyên/);
  assert.throws(() => xacNhanDaTai('/x.age', () => 'USB'), /chưa xác nhận/);
  assert.doesNotThrow(() => xacNhanDaTai('/x.age', () => 'da tai'));
});

test('câu hỏi xác nhận đọc được trong terminal thật, kể cả khi chưa ai gõ', () => {
  const js = `import { hoi } from ${JSON.stringify(SCRIPT)}; if (!process.stdin.isTTY) process.exit(9); console.log('NHAN=' + hoi('hỏi: '));`;
  const py = `import os,pty,sys,time
pid,fd=pty.fork()
if pid==0: os.execv(sys.argv[1],[sys.argv[1],'--input-type=module','-e',sys.argv[2]])
time.sleep(1.5); os.write(fd,b'usb\\n'); ra=b''
while True:
    try: x=os.read(fd,4096)
    except OSError: break
    if not x: break
    ra+=x
print(ra.decode()); sys.exit(os.waitstatus_to_exitcode(os.waitpid(pid,0)[1]))`;
  const kq = spawnSync('python3', ['-I', '-c', py, process.execPath, js], { encoding: 'utf8' });
  assert.equal(kq.status, 0, kq.stdout + kq.stderr);
  assert.match(kq.stdout, /NHAN=usb/);
});

test('--thu đạt; lệnh thật từ chối khi agent chạy; không in khoá riêng', () => {
  const thu = spawnSync(process.execPath, [SCRIPT, '--thu'], { encoding: 'utf8' });
  if (/thiếu lệnh age/.test(thu.stderr)) return; // máy CI không có age
  assert.equal(thu.status, 0, thu.stderr);
  assert.doesNotMatch(thu.stdout + thu.stderr, /PRIVATE KEY|_PASS=/);
  const that = spawnSync(process.execPath, [SCRIPT, '--ban-cat', thuMuc], { encoding: 'utf8', env: { ...process.env, CLAUDECODE: '1' } });
  assert.equal(that.status, 1);
  assert.match(that.stderr, /chỉ chủ dự án chạy/);
  const onedrive = spawnSync(process.execPath, [SCRIPT, '--onedrive', thuMuc], { encoding: 'utf8', env: { ...process.env, CLAUDECODE: '1' } });
  assert.equal(onedrive.status, 1);
  assert.match(onedrive.stderr, /chỉ chủ dự án chạy/);
});
