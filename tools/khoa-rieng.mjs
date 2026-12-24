// MH1 (02/12/2026, SECURITY_BASELINE 12.2): khoá riêng cục bộ của công cụ (ký cấu hình, khôi phục sao lưu) lưu dạng PKCS#8 MÃ HOÁ
// (AES-256-CBC, PBKDF2-HMAC-SHA256 200000 vòng). Passphrase KHÔNG nằm cạnh khoá: biến môi trường hoặc tệp KEY=VALUE
// ~/.config/tsumind/app-la-ban-khoa.env (600, thư mục 700). Khoá bản rõ / quyền mở / nằm trên ổ Windows (/mnt/*) -> từ chối.
import { execFileSync } from 'node:child_process';
import { createHash, createPrivateKey } from 'node:crypto';
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

export const DUONG_DAN_ENV = join(homedir(), '.config/tsumind/app-la-ban-khoa.env');
export const VONG_PBKDF2 = 200000;

/** 16 hex đầu SHA-256 của SPKI, cùng cách tính `kid` trong tiêu đề bản sao lưu. */
export const kidSpki = (der) => createHash('sha256').update(der).digest('hex').slice(0, 16);

/** Cụm rỗng vẫn "mã hoá" được bằng openssl nhưng không bảo vệ gì. */
function duDai(giaTri, bien) {
  if (giaTri.length < 16) throw new Error(`${bien} rỗng hoặc ngắn hơn 16 ký tự`);
  return giaTri;
}

/** Đọc một biến từ môi trường, nếu thiếu thì từ tệp KEY=VALUE (không in, không đặt vào process.env). */
export function docPassphrase(bien, tep = DUONG_DAN_ENV) {
  if (process.env[bien]) return duDai(process.env[bien], bien);
  if (!existsSync(tep)) throw new Error(`Thiếu passphrase ${bien} (biến môi trường hoặc ${tep})`);
  kiemQuyen(tep);
  for (const dong of readFileSync(tep, 'utf8').split('\n')) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(?:'([^']*)'|"([^"]*)"|(\S*))\s*$/.exec(dong);
    if (m && m[1] === bien) return duDai(m[2] ?? m[3] ?? m[4], bien);
  }
  throw new Error(`Tệp ${tep} không có ${bien}`);
}

/** Tệp bí mật phải 600 (không quyền nhóm/khác), thư mục 700, và nằm trên ổ Linux. */
export function kiemQuyen(tep) {
  const that = realpathSync(tep);
  if (that.startsWith('/mnt/')) throw new Error(`${tep} nằm trên ổ Windows (${that}) - chuyển về ổ Linux`);
  if (statSync(that).mode & 0o077) throw new Error(`${tep} quyền mở - chmod 600`);
  if (statSync(dirname(that)).mode & 0o077) throw new Error(`thư mục của ${tep} quyền mở - chmod 700`);
}

/** Nạp khoá riêng PKCS#8 đã mã hoá; khoá bản rõ bị từ chối (MH1). */
export function napKhoaMaHoa(tep, bien) {
  if (!existsSync(tep)) throw new Error(`Thiếu khoá riêng ${tep}`);
  kiemQuyen(tep);
  const pem = readFileSync(tep, 'utf8');
  if (!pem.includes('-----BEGIN ENCRYPTED PRIVATE KEY-----')) {
    throw new Error(`${tep} là khoá BẢN RÕ - mã hoá bằng: openssl pkcs8 -topk8 -v2 aes-256-cbc -v2prf hmacWithSHA256 -iter ${VONG_PBKDF2} (xem docs/runbook/xoay-khoa.md)`);
  }
  return createPrivateKey({ key: pem, format: 'pem', passphrase: docPassphrase(bien) });
}

/** PEM PKCS#8 bản rõ -> PEM mã hoá (openssl, passphrase qua biến môi trường, không qua argv). */
export function maHoaPem(pemBanRo, bien) {
  const passphrase = docPassphrase(bien);
  return execFileSync(
    'openssl',
    ['pkcs8', '-topk8', '-v2', 'aes-256-cbc', '-v2prf', 'hmacWithSHA256', '-iter', String(VONG_PBKDF2), '-passout', 'env:LA_BAN_PASS_TAM'],
    { input: pemBanRo, env: { ...process.env, LA_BAN_PASS_TAM: passphrase }, encoding: 'utf8' },
  );
}
