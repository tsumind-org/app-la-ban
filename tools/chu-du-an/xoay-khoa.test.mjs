import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { huyBanSao, maHoaTaiCho, xoaySaoLuu } from './xoay-khoa.mjs';

const BIEN = 'LA_BAN_KHOA_SAO_LUU_PASS';
process.env[BIEN] = 'test-token-not-real';
const thuMuc = mkdtempSync(join(tmpdir(), 'xoay-khoa-'));
after(() => rmSync(thuMuc, { recursive: true, force: true }));
const pem = (k) => k.export({ type: 'pkcs8', format: 'pem' });
const rsa = () => generateKeyPairSync('rsa', { modulusLength: 2048 });
const SCRIPT = fileURLToPath(import.meta.resolve('./xoay-khoa.mjs'));

test('mã hoá tại chỗ, đổi khoá công khai ở mọi môi trường, chạy lại không sinh thêm khoá', () => {
  const { privateKey, publicKey } = rsa();
  const tep = join(thuMuc, 'khoa-rieng.pem');
  writeFileSync(tep, pem(privateKey), { mode: 0o600 });
  assert.equal(maHoaTaiCho(tep, BIEN), 'vua-ma-hoa');
  assert.match(readFileSync(tep, 'utf8'), /BEGIN ENCRYPTED PRIVATE KEY/);
  assert.equal(maHoaTaiCho(tep, BIEN), 'da-ma-hoa');

  const cu = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  const toml = join(thuMuc, 'wrangler.toml');
  writeFileSync(toml, `KHOA_SAO_LUU = "${cu}"\n[env.staging.vars]\nKHOA_SAO_LUU = "${cu}"\n`);
  const a = xoaySaoLuu(thuMuc, toml, 2048);
  assert.ok(a.moi);
  assert.equal(readFileSync(toml, 'utf8').split(a.congKhai).length, 3);
  assert.ok(!readFileSync(toml, 'utf8').includes(cu));
  assert.ok(existsSync(join(thuMuc, `khoa-rieng-${a.kid}.pem`)));
  assert.deepEqual(xoaySaoLuu(thuMuc, toml, 2048), { ...a, moi: false });
  // Dừng giữa chừng (toml chưa đổi): dùng lại khoá đã sinh.
  writeFileSync(toml, `KHOA_SAO_LUU = "${cu}"\n`);
  assert.equal(xoaySaoLuu(thuMuc, toml, 2048).kid, a.kid);
});

test('bản sao rõ chỉ bị huỷ khi trùng khoá đã mã hoá', () => {
  const { privateKey } = rsa();
  const [chinh, sao, khac] = ['chinh', 'sao', 'khac'].map((t) => join(thuMuc, `${t}.pem`));
  writeFileSync(chinh, pem(privateKey), { mode: 0o600 });
  writeFileSync(sao, pem(privateKey), { mode: 0o600 });
  writeFileSync(khac, pem(rsa().privateKey), { mode: 0o600 });
  maHoaTaiCho(chinh, BIEN);
  assert.match(huyBanSao(khac, chinh), /KHÁC/);
  assert.ok(existsSync(khac));
  huyBanSao(sao, chinh);
  assert.ok(!existsSync(sao));
});

test('--thu đạt; lệnh thật từ chối khi agent chạy; không in khoá riêng', () => {
  const thu = spawnSync(process.execPath, [SCRIPT, '--thu'], { encoding: 'utf8' });
  if (/thiếu lệnh age/.test(thu.stderr)) return; // máy CI không có age
  assert.equal(thu.status, 0, thu.stderr);
  assert.doesNotMatch(thu.stdout + thu.stderr, /PRIVATE KEY|_PASS=/);
  const that = spawnSync(process.execPath, [SCRIPT, '--ban-cat', thuMuc], { encoding: 'utf8', env: { ...process.env, CLAUDECODE: '1' } });
  assert.equal(that.status, 1);
  assert.match(that.stderr, /chỉ chủ dự án chạy/);
});
