#!/usr/bin/env node
// CHỦ DỰ ÁN chạy, trên máy giữ khoá (có ~/.config/la-ban/), trong cửa sổ terminal riêng. Agent không chạy lệnh thật.
//
//   node tools/chu-du-an/xoay-khoa.mjs --thu                       chạy thử với khoá giả trong thư mục tạm, không đụng khoá thật
//   node tools/chu-du-an/xoay-khoa.mjs --ban-cat <thư mục ổ rời>   làm thật
//
// Làm ba việc, dừng ngay khi một bước không kiểm được, chạy lại được từ chỗ dở:
//   1. Mã hoá tại chỗ mọi khoá riêng PEM (app-1, web-1, khoa-rieng): PKCS#8 AES-256-CBC, cụm mật khẩu sinh ngẫu nhiên, cất ở
//      ~/.config/tsumind/app-la-ban-khoa.env (600). Đọc lại đúng khoá rồi mới huỷ bản rõ.
//   2. Sinh cặp khoá sao lưu MỚI khoa-rieng-<kid>.pem (mã hoá ngay), ghi khoá CÔNG KHAI vào workers/api/wrangler.toml.
//      Khoá cũ giữ lại để đọc bản sao lưu cũ, xoá sau 90 ngày.
//   3. Gom khoá đã mã hoá và tệp cụm mật khẩu thành một gói `age` có mật khẩu do bạn đặt, cất ra ổ rời.
// Chỉ in khoá CÔNG KHAI và tên tệp.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, randomBytes } from 'node:crypto';
import { chmodSync, closeSync, existsSync, fsyncSync, mkdirSync, mkdtempSync, openSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync, writeSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docPassphrase, maHoaPem, napKhoaMaHoa } from '../khoa-rieng.mjs';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '../..');
const BIEN = { cauHinh: 'LA_BAN_KHOA_CAU_HINH_PASS', saoLuu: 'LA_BAN_KHOA_SAO_LUU_PASS' };
const MAU_CONG_KHAI = /^KHOA_SAO_LUU = "([A-Za-z0-9+/=]+)"$/gm;

function dung(lyDo) {
  throw new Error(lyDo);
}

/** Ghi tệp bí mật mới (600), không đè, đẩy hẳn xuống đĩa. */
function ghiMoi(tep, noiDung) {
  const fd = openSync(tep, 'wx', 0o600);
  try {
    writeSync(fd, noiDung);
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
}

const spki = (khoa) => createPublicKey(khoa).export({ type: 'spki', format: 'der' });
/** 16 hex đầu SHA-256 của SPKI, cùng cách tính `kid` trong tiêu đề bản sao lưu. */
export const kidSpki = (der) => createHash('sha256').update(der).digest('hex').slice(0, 16);

/** Bảo đảm tệp cụm mật khẩu có đủ biến; biến đã có thì giữ nguyên. */
function chuanBiMatKhau(tepEnv) {
  mkdirSync(dirname(tepEnv), { recursive: true, mode: 0o700 });
  if (!existsSync(tepEnv)) ghiMoi(tepEnv, '');
  if (statSync(tepEnv).mode & 0o077) dung(`${tepEnv} quyền mở, chạy: chmod 600 ${tepEnv}`);
  let noiDung = readFileSync(tepEnv, 'utf8');
  for (const b of Object.values(BIEN)) {
    if (new RegExp(`^\\s*${b}\\s*=`, 'm').test(noiDung)) continue;
    if (noiDung && !noiDung.endsWith('\n')) noiDung += '\n';
    noiDung += `${b}=${randomBytes(32).toString('base64url')}\n`;
  }
  const tam = `${tepEnv}.moi`;
  rmSync(tam, { force: true });
  ghiMoi(tam, noiDung);
  renameSync(tam, tepEnv);
  // Đọc lại từ chính tệp: cụm mật khẩu dùng để mã hoá phải là cụm đang nằm trên đĩa.
  for (const b of Object.values(BIEN)) {
    Reflect.deleteProperty(process.env, b);
    process.env[b] = docPassphrase(b, tepEnv);
  }
}

/** Mã hoá một PEM tại chỗ. Trả về 'da-ma-hoa' nếu đã xong từ trước. */
export function maHoaTaiCho(tep, bien) {
  const moi = `${tep}.moi`;
  if (!existsSync(tep) && existsSync(moi)) {
    napKhoaMaHoa(moi, bien);
    renameSync(moi, tep);
    return 'noi-tiep';
  }
  const pem = readFileSync(tep, 'utf8');
  if (pem.includes('-----BEGIN ENCRYPTED PRIVATE KEY-----')) {
    napKhoaMaHoa(tep, bien);
    return 'da-ma-hoa';
  }
  const goc = createPrivateKey(pem);
  chmodSync(tep, 0o600);
  rmSync(moi, { force: true });
  ghiMoi(moi, maHoaPem(goc.export({ type: 'pkcs8', format: 'pem' }), bien));
  if (!spki(napKhoaMaHoa(moi, bien)).equals(spki(goc))) dung(`${basename(tep)}: bản mã hoá đọc lại không khớp, giữ nguyên bản cũ`);
  execFileSync('shred', ['-u', tep]);
  renameSync(moi, tep);
  return 'vua-ma-hoa';
}

/** Huỷ bản sao rõ của khoá sao lưu cũ, chỉ khi nó đúng là khoá đã có bản mã hoá đọc lại được. */
export function huyBanSao(tep, banChinh) {
  const pem = readFileSync(tep, 'utf8');
  if (pem.includes('ENCRYPTED PRIVATE KEY')) return 'đã mã hoá, giữ nguyên';
  if (!spki(createPrivateKey(pem)).equals(spki(napKhoaMaHoa(banChinh, BIEN.saoLuu)))) return 'là khoá KHÁC, giữ nguyên, cần xem tay';
  execFileSync('shred', ['-u', tep]);
  return 'trùng khoá đã mã hoá, đã huỷ';
}

/** Sinh khoá sao lưu mới nếu wrangler.toml còn dùng khoá cũ. */
export function xoaySaoLuu(thuMuc, tepToml, soBit = 4096) {
  const toml = readFileSync(tepToml, 'utf8');
  const dangDung = [...new Set([...toml.matchAll(MAU_CONG_KHAI)].map((m) => m[1]))];
  if (dangDung.length !== 1) dung(`wrangler.toml phải có đúng một giá trị KHOA_SAO_LUU, đang có ${dangDung.length}`);
  const cu = spki(napKhoaMaHoa(join(thuMuc, 'khoa-rieng.pem'), BIEN.saoLuu));
  if (dangDung[0] !== cu.toString('base64')) {
    const kid = kidSpki(Buffer.from(dangDung[0], 'base64'));
    const tep = join(thuMuc, `khoa-rieng-${kid}.pem`);
    if (!existsSync(tep) || spki(napKhoaMaHoa(tep, BIEN.saoLuu)).toString('base64') !== dangDung[0]) dung('khoá công khai trong wrangler.toml không thuộc khoá riêng nào trên máy này');
    return { kid, congKhai: dangDung[0], moi: false };
  }
  // Lần trước dừng sau khi sinh khoá mà chưa ghi wrangler.toml: dùng lại khoá đó, không sinh thêm.
  const co = readdirSync(thuMuc).filter((t) => /^khoa-rieng-[0-9a-f]{16}\.pem$/.test(t) && t !== `khoa-rieng-${kidSpki(cu)}.pem`);
  if (co.length > 1) dung(`có nhiều khoá sao lưu mới trong ${thuMuc}, cần xem tay`);
  let congKhai;
  if (co.length) congKhai = spki(napKhoaMaHoa(join(thuMuc, co[0]), BIEN.saoLuu));
  else {
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: soBit });
    congKhai = spki(privateKey);
    const tep = join(thuMuc, `khoa-rieng-${kidSpki(congKhai)}.pem`);
    ghiMoi(tep, maHoaPem(privateKey.export({ type: 'pkcs8', format: 'pem' }), BIEN.saoLuu));
    if (!spki(napKhoaMaHoa(tep, BIEN.saoLuu)).equals(congKhai)) dung('khoá sao lưu mới đọc lại không khớp');
  }
  const b64 = congKhai.toString('base64');
  writeFileSync(tepToml, toml.replace(MAU_CONG_KHAI, `KHOA_SAO_LUU = "${b64}"`));
  return { kid: kidSpki(congKhai), congKhai: b64, moi: true };
}

function kiemOCat(thuMuc) {
  if (!thuMuc || !existsSync(thuMuc) || !statSync(thuMuc).isDirectory()) dung('cần --ban-cat <thư mục đang có trên USB hoặc ổ rời>');
  const that = realpathSync(thuMuc);
  if (statSync(that).dev === statSync(homedir()).dev || that.startsWith('/mnt/c/') || that === '/mnt/c') dung('--ban-cat phải ở USB hoặc ổ rời, không phải ổ của máy này');
  return that;
}

function catGoi(nha, tepRa) {
  if (existsSync(tepRa)) dung(`đã có ${tepRa}, không ghi đè`);
  console.log('\nĐặt mật khẩu cho gói cất (age hỏi hai lần). Ghi mật khẩu này vào trình quản lý mật khẩu:');
  const nguon = ['.config/la-ban/cau-hinh', '.config/la-ban/sao-luu', '.config/tsumind/app-la-ban-khoa.env'];
  const kq = spawnSync('bash', ['-c', 'set -o pipefail; tar -C "$1" -cf - "${@:3}" | age -p -o "$2"', '_', nha, tepRa, ...nguon], { stdio: 'inherit' });
  if (kq.status !== 0) dung('không tạo được gói cất, chạy lại lệnh này');
  console.log('Nhập lại mật khẩu một lần để thử mở gói:');
  const thu = spawnSync('bash', ['-c', 'set -o pipefail; age -d "$1" | tar -tf - >/dev/null', '_', tepRa], { stdio: 'inherit' });
  if (thu.status !== 0) dung(`gói cất không mở lại được: xoá ${tepRa} rồi chạy lại`);
}

function lam({ nha, tepToml, soBit }) {
  const cauHinh = join(nha, '.config/la-ban/cau-hinh');
  const saoLuu = join(nha, '.config/la-ban/sao-luu');
  const ds = [
    [join(cauHinh, 'app-1.pem'), BIEN.cauHinh],
    [join(cauHinh, 'web-1.pem'), BIEN.cauHinh],
    [join(saoLuu, 'khoa-rieng.pem'), BIEN.saoLuu],
  ];
  for (const [tep] of ds) if (!existsSync(tep) && !existsSync(`${tep}.moi`)) dung(`không thấy ${tep}. Lệnh này phải chạy trên máy đang giữ khoá La bàn`);
  for (const t of [cauHinh, saoLuu]) chmodSync(t, 0o700);
  chuanBiMatKhau(join(nha, '.config/tsumind/app-la-ban-khoa.env'));
  for (const [tep, bien] of ds) console.log(`1/3 ${basename(tep)}: ${{ 'vua-ma-hoa': 'đã mã hoá, bản rõ đã huỷ', 'da-ma-hoa': 'đã mã hoá từ trước', 'noi-tiep': 'nối tiếp lần trước, đã mã hoá' }[maHoaTaiCho(tep, bien)]}`);
  const banSao = join(nha, '.config/tsumind/khoa-ky/app-la-ban-pem/khoa-rieng.pem');
  if (existsSync(banSao)) console.log(`1/3 bản sao rõ ở khoa-ky/app-la-ban-pem: ${huyBanSao(banSao, join(saoLuu, 'khoa-rieng.pem'))}`);
  const kq = xoaySaoLuu(saoLuu, tepToml, soBit);
  console.log(`2/3 khoá sao lưu ${kq.moi ? 'mới' : 'đã xoay từ trước'}: kid ${kq.kid}`);
  return kq;
}

function thu() {
  const nha = mkdtempSync(join(tmpdir(), 'la-ban-thu-'));
  try {
    for (const t of ['cau-hinh', 'sao-luu']) mkdirSync(join(nha, '.config/la-ban', t), { recursive: true, mode: 0o700 });
    mkdirSync(join(nha, '.config/tsumind'), { mode: 0o700 });
    for (const t of ['app-1', 'web-1']) ghiMoi(join(nha, `.config/la-ban/cau-hinh/${t}.pem`), generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'pem' }));
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    ghiMoi(join(nha, '.config/la-ban/sao-luu/khoa-rieng.pem'), privateKey.export({ type: 'pkcs8', format: 'pem' }));
    mkdirSync(join(nha, '.config/tsumind/khoa-ky/app-la-ban-pem'), { recursive: true, mode: 0o700 });
    ghiMoi(join(nha, '.config/tsumind/khoa-ky/app-la-ban-pem/khoa-rieng.pem'), privateKey.export({ type: 'pkcs8', format: 'pem' }));
    const tepToml = join(nha, 'wrangler.toml');
    const dong = `KHOA_SAO_LUU = "${spki(privateKey).toString('base64')}"\n`;
    writeFileSync(tepToml, `[vars]\n${dong}[env.staging.vars]\n${dong}`);
    const a = lam({ nha, tepToml, soBit: 2048 });
    const b = lam({ nha, tepToml, soBit: 2048 });
    if (!a.moi || b.moi || a.kid !== b.kid) dung('chạy lần hai không cho cùng kết quả');
    console.log('3/3 bỏ qua gói cất (--thu)\nChạy thử đạt. Khoá giả đã huỷ, khoá thật chưa bị đụng tới.');
  } finally {
    rmSync(nha, { recursive: true, force: true });
  }
}

function main() {
  const doi = process.argv.slice(2);
  for (const c of ['openssl', 'shred', 'age', 'tar', 'bash']) if (spawnSync('which', [c]).status !== 0) dung(`thiếu lệnh ${c}`);
  if (doi.length === 1 && doi[0] === '--thu') return thu();
  if (doi.length !== 2 || doi[0] !== '--ban-cat') dung('dùng: --thu | --ban-cat <thư mục ổ rời>');
  if (process.env.CLAUDECODE || process.env.CLAUDE_CODE_ENTRYPOINT) dung('chỉ chủ dự án chạy, trong cửa sổ terminal riêng, không qua agent');
  if (!process.stdin.isTTY || !process.stdout.isTTY) dung('chạy trong cửa sổ terminal thật, không qua ống');
  const oCat = kiemOCat(doi[1]);
  const kq = lam({ nha: homedir(), tepToml: join(GOC, 'workers/api/wrangler.toml') });
  catGoi(homedir(), join(oCat, `la-ban-khoa-${new Date().toISOString().slice(0, 10)}-${kq.kid}.tar.age`));
  console.log(`3/3 đã cất gói ra ${oCat}\n\nGửi agent nguyên dòng sau (khoá CÔNG KHAI, không bí mật):\nKHOA_SAO_LUU=${kq.congKhai}`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(`DỪNG: ${e.message}`);
    process.exit(1);
  }
}
