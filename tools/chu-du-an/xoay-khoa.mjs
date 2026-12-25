#!/usr/bin/env node
// CHỦ DỰ ÁN chạy, trên máy giữ khoá (có ~/.config/la-ban/), trong cửa sổ terminal riêng. Agent không chạy lệnh thật.
//
//   node tools/chu-du-an/xoay-khoa.mjs --thu                       chạy thử với khoá giả trong thư mục tạm, không đụng khoá thật
//   node tools/chu-du-an/xoay-khoa.mjs --ban-cat <thư mục ổ rời>   làm thật
//   node tools/chu-du-an/xoay-khoa.mjs --onedrive <thư mục>        làm thật khi không có ổ rời: tự tải gói lên OneDrive
//
// Thứ tự, chạy lại được từ chỗ dở:
//   1. Mã hoá từng khoá riêng PEM (app-1, web-1, khoa-rieng) ra tệp .moi bên cạnh: PKCS#8 AES-256-CBC, cụm mật khẩu sinh ngẫu
//      nhiên, cất ở ~/.config/tsumind/app-la-ban-khoa.env (600). Bản cũ chưa bị đụng tới.
//   2. Sinh cặp khoá sao lưu MỚI khoa-rieng-<kid>.pem. Khoá cũ giữ lại để đọc bản sao lưu cũ, xoá sau 90 ngày.
//   3. Gom khoá đã mã hoá và tệp cụm mật khẩu thành một gói `age` có mật khẩu do bạn đặt, cất ra ổ rời, mở thử từng byte.
//   4. Chỉ khi gói mở lại được mới thay bản cũ bằng bản mã hoá, huỷ bản cũ, ghi khoá CÔNG KHAI vào workers/api/wrangler.toml.
// Chỉ in khoá CÔNG KHAI và tên tệp.
import { execFileSync, spawnSync } from 'node:child_process';
import { createPrivateKey, createPublicKey, generateKeyPairSync, randomBytes } from 'node:crypto';
import { chmodSync, closeSync, existsSync, fsyncSync, mkdirSync, mkdtempSync, openSync, readdirSync, readFileSync, readSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docPassphrase, kidSpki, maHoaPem, napKhoaMaHoa } from '../khoa-rieng.mjs';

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
    writeFileSync(fd, noiDung);
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
}

const spki = (khoa) => createPublicKey(khoa).export({ type: 'spki', format: 'der' });
const laMaHoa = (tep) => readFileSync(tep, 'utf8').includes('-----BEGIN ENCRYPTED PRIVATE KEY-----');

/** Đẩy các lần đổi tên trong thư mục xuống đĩa. */
function dayThuMuc(thuMuc) {
  const fd = openSync(thuMuc, 'r');
  try {
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
}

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
  if (readFileSync(tam, 'utf8') !== noiDung) dung('ghi tệp cụm mật khẩu không đủ, kiểm dung lượng ổ đĩa');
  renameSync(tam, tepEnv);
  dayThuMuc(dirname(tepEnv));
  // Đọc lại từ chính tệp: cụm mật khẩu dùng để mã hoá phải là cụm đang nằm trên đĩa.
  for (const b of Object.values(BIEN)) {
    Reflect.deleteProperty(process.env, b);
    process.env[b] = docPassphrase(b, tepEnv);
  }
}

/** Bảo đảm có bản mã hoá đọc lại được của `tep`, KHÔNG đụng bản cũ. Trả về đường dẫn bản mã hoá. */
export function maHoaRa(tep, bien) {
  const moi = `${tep}.moi`;
  if (!existsSync(tep) || laMaHoa(tep)) {
    const co = existsSync(tep) ? tep : moi;
    napKhoaMaHoa(co, bien);
    return co;
  }
  if (existsSync(`${tep}.cho-huy`)) dung(`có cả ${tep} lẫn ${tep}.cho-huy, cần xem tay`);
  const goc = createPrivateKey(readFileSync(tep, 'utf8'));
  chmodSync(tep, 0o600);
  rmSync(moi, { force: true });
  ghiMoi(moi, maHoaPem(goc.export({ type: 'pkcs8', format: 'pem' }), bien));
  if (!spki(napKhoaMaHoa(moi, bien)).equals(spki(goc))) dung(`${basename(tep)}: bản mã hoá đọc lại không khớp, giữ nguyên bản cũ`);
  return moi;
}

/**
 * Đưa bản mã hoá vào đúng tên rồi mới huỷ bản cũ. Ngắt ở bất kỳ đâu cũng còn ít nhất một bản dùng được; chạy lại thì làm nốt.
 */
export function thayBanCu(tep, bien) {
  const moi = `${tep}.moi`;
  const huy = `${tep}.cho-huy`;
  if (existsSync(tep) && !laMaHoa(tep)) {
    if (!spki(napKhoaMaHoa(moi, bien)).equals(spki(createPrivateKey(readFileSync(tep, 'utf8'))))) dung(`${basename(moi)} không khớp ${basename(tep)}`);
    renameSync(tep, huy);
  }
  if (!existsSync(tep)) renameSync(moi, tep);
  napKhoaMaHoa(tep, bien);
  dayThuMuc(dirname(tep));
  if (existsSync(huy)) execFileSync('shred', ['-u', huy]);
}

/** Huỷ bản sao cũ của khoá sao lưu, chỉ khi nó đúng là khoá đã có bản mã hoá đọc lại được. */
export function huyBanSao(tep, banChinh) {
  if (laMaHoa(tep)) return 'đã mã hoá, giữ nguyên';
  let khoa;
  try {
    khoa = createPrivateKey(readFileSync(tep, 'utf8'));
  } catch {
    return `không đọc được, giữ nguyên, cần xem tay: ${tep}`;
  }
  if (!spki(khoa).equals(spki(napKhoaMaHoa(banChinh, BIEN.saoLuu)))) return 'là khoá KHÁC, giữ nguyên, cần xem tay';
  execFileSync('shred', ['-u', tep]);
  return 'trùng khoá đã mã hoá, đã huỷ';
}

/** Khoá sao lưu mới: dùng lại khoá đã sinh ở lần chạy dở, không thì sinh. `banCu` là bản mã hoá của khoá đầu tiên. Chưa ghi toml. */
export function chuanBiSaoLuu(thuMuc, tepToml, banCu, soBit = 4096) {
  const dangDung = [...new Set([...readFileSync(tepToml, 'utf8').matchAll(MAU_CONG_KHAI)].map((m) => m[1]))];
  if (dangDung.length !== 1) dung(`wrangler.toml phải có đúng một giá trị KHOA_SAO_LUU, đang có ${dangDung.length}`);
  const cu = spki(napKhoaMaHoa(banCu, BIEN.saoLuu));
  const tepCua = (kid) => join(thuMuc, `khoa-rieng-${kid}.pem`);
  if (dangDung[0] !== cu.toString('base64')) {
    const kid = kidSpki(Buffer.from(dangDung[0], 'base64'));
    if (!existsSync(tepCua(kid)) || spki(napKhoaMaHoa(tepCua(kid), BIEN.saoLuu)).toString('base64') !== dangDung[0]) dung('khoá công khai trong wrangler.toml không thuộc khoá riêng nào trên máy này');
    return { kid, congKhai: dangDung[0], tep: tepCua(kid), moi: false };
  }
  const co = readdirSync(thuMuc).filter((t) => /^khoa-rieng-[0-9a-f]{16}\.pem$/.test(t) && t !== `khoa-rieng-${kidSpki(cu)}.pem`);
  if (co.length > 1) dung(`có nhiều khoá sao lưu mới trong ${thuMuc}, cần xem tay`);
  if (co.length) {
    const congKhai = spki(napKhoaMaHoa(join(thuMuc, co[0]), BIEN.saoLuu));
    return { kid: kidSpki(congKhai), congKhai: congKhai.toString('base64'), tep: join(thuMuc, co[0]), moi: true };
  }
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: soBit });
  const congKhai = spki(privateKey);
  const kid = kidSpki(congKhai);
  const tam = join(thuMuc, 'khoa-sao-luu-moi.tam');
  rmSync(tam, { force: true });
  ghiMoi(tam, maHoaPem(privateKey.export({ type: 'pkcs8', format: 'pem' }), BIEN.saoLuu));
  if (!spki(napKhoaMaHoa(tam, BIEN.saoLuu)).equals(congKhai)) dung('khoá sao lưu mới đọc lại không khớp');
  renameSync(tam, tepCua(kid));
  dayThuMuc(thuMuc);
  return { kid, congKhai: congKhai.toString('base64'), tep: tepCua(kid), moi: true };
}

/** Ghi khoá công khai vào mọi môi trường của wrangler.toml. */
export function ghiCongKhai(tepToml, congKhai) {
  writeFileSync(tepToml, readFileSync(tepToml, 'utf8').replace(MAU_CONG_KHAI, `KHOA_SAO_LUU = "${congKhai}"`));
}

/** Đọc từ /dev/tty: Node đặt stdin ở chế độ không chặn nên đọc thẳng fd 0 lỗi EAGAIN khi chưa ai gõ. */
export function hoi(cau) {
  process.stdout.write(cau);
  const fd = openSync('/dev/tty', 'r');
  try {
    const dem = Buffer.alloc(200);
    return dem.toString('utf8', 0, readSync(fd, dem, 0, dem.length, null)).trim();
  } finally {
    closeSync(fd);
  }
}

/** Thư mục cất gói: không ở RAM, không ở ổ của máy. Ổ Windows gắn ngoài không tự phân biệt chắc được nên hỏi. */
export function kiemOCat(thuMuc, xacNhan = hoi) {
  if (!thuMuc || !existsSync(thuMuc) || !statSync(thuMuc).isDirectory()) dung('cần --ban-cat <thư mục đang có trên USB hoặc ổ rời>');
  const that = realpathSync(thuMuc);
  const loai = execFileSync('stat', ['-f', '-c', '%T', that], { encoding: 'utf8' }).trim();
  if (/^(tmpfs|ramfs|overlayfs|devtmpfs)$/.test(loai)) dung(`${that} không phải ổ lưu trữ thật (${loai}), mất khi khởi động lại`);
  if (statSync(that).dev === statSync(homedir()).dev || /^\/mnt\/c(\/|$)/.test(that)) dung('--ban-cat phải ở USB hoặc ổ rời, không phải ổ của máy này');
  if (xacNhan(`Gói cất sẽ ghi vào ${that}. Nếu đây đúng là USB hoặc ổ rời, gõ USB rồi Enter: `).toUpperCase() !== 'USB') dung('chưa xác nhận ổ rời');
  return that;
}

/** Không có ổ rời: gói ghi ra ổ của máy, chủ dự án tải lên OneDrive. Chưa xác nhận đã tải thì khoá cũ còn nguyên. */
export function kiemChoTaiLen(thuMuc) {
  if (!thuMuc || !existsSync(thuMuc) || !statSync(thuMuc).isDirectory()) dung('cần --onedrive <thư mục đang có trên máy>');
  const that = realpathSync(thuMuc);
  const loai = execFileSync('stat', ['-f', '-c', '%T', that], { encoding: 'utf8' }).trim();
  if (/^(tmpfs|ramfs|overlayfs|devtmpfs)$/.test(loai)) dung(`${that} không phải ổ lưu trữ thật (${loai}), mất khi khởi động lại`);
  return that;
}

export function xacNhanDaTai(tepRa, xacNhan = hoi) {
  console.log(`\nTải tệp này lên OneDrive, rồi mở onedrive.live.com kiểm đã thấy tệp:\n  ${tepRa}`);
  if (xacNhan('Đã thấy tệp trên OneDrive thì gõ DA TAI rồi Enter: ').toUpperCase() !== 'DA TAI') dung('chưa xác nhận đã tải lên. Khoá cũ còn nguyên, chạy lại lệnh này');
}

/** Gói tar chỉ nằm trong bộ nhớ, không ghi bản chưa mã hoá ra đĩa. Ghi tên tạm, mở thử từng byte rồi mới đặt tên thật. */
function catGoi(oCat, sauKhiCat = () => {}) {
  return (nha, dsTep, { kid }) => {
    const goi = execFileSync('tar', ['-C', nha, '-cf', '-', ...dsTep.map((t) => relative(nha, t))], { maxBuffer: 64 * 1024 * 1024 });
    const tepRa = join(oCat, `la-ban-khoa-${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}-${kid}.tar.age`);
    const tam = `${tepRa}.tam`;
    try {
      console.log('\nĐặt mật khẩu cho gói cất: gõ hai lần, KHÔNG để trống. Ghi mật khẩu này vào trình quản lý mật khẩu:');
      if (spawnSync('age', ['-p', '-o', tam], { input: goi, stdio: ['pipe', 'inherit', 'inherit'] }).status !== 0) dung('không tạo được gói cất. Khoá cũ còn nguyên, chạy lại lệnh này');
      console.log('Nhập lại mật khẩu một lần để thử mở gói:');
      const thuMo = spawnSync('age', ['-d', tam], { stdio: ['inherit', 'pipe', 'inherit'], maxBuffer: 64 * 1024 * 1024 });
      if (thuMo.status !== 0 || !goi.equals(thuMo.stdout)) dung('gói cất không mở lại được. Khoá cũ còn nguyên, chạy lại lệnh này');
      renameSync(tam, tepRa);
    } finally {
      rmSync(tam, { force: true });
    }
    execFileSync('sync', ['-f', tepRa]);
    console.log(`3/4 đã cất và mở thử gói: ${tepRa}\n    Trong gói, tệp nào có đuôi .moi thì bỏ đuôi đó khi khôi phục.`);
    sauKhiCat(tepRa);
  };
}

/** Chỉ một lượt chạy cùng lúc: hai lượt song song có thể ghi đè cụm mật khẩu của nhau. */
export function giuKhoaChay(tep) {
  try {
    ghiMoi(tep, `${process.pid}\n`);
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    dung(`một lượt khác đang chạy. Nếu chắc chắn không có, xoá ${tep} rồi chạy lại`);
  }
  return () => { rmSync(tep, { force: true }); };
}

function lam({ nha, tepToml, soBit, cat }) {
  const cauHinh = join(nha, '.config/la-ban/cau-hinh');
  const saoLuu = join(nha, '.config/la-ban/sao-luu');
  const tepEnv = join(nha, '.config/tsumind/app-la-ban-khoa.env');
  const ds = [
    [join(cauHinh, 'app-1.pem'), BIEN.cauHinh],
    [join(cauHinh, 'web-1.pem'), BIEN.cauHinh],
    [join(saoLuu, 'khoa-rieng.pem'), BIEN.saoLuu],
  ];
  for (const [tep] of ds) if (!existsSync(tep) && !existsSync(`${tep}.cho-huy`)) dung(`không thấy ${tep}. Lệnh này phải chạy trên máy đang giữ khoá La bàn`);
  const moKhoa = giuKhoaChay(join(nha, '.config/la-ban/.xoay-khoa.lock'));
  try {
    for (const t of [cauHinh, saoLuu]) chmodSync(t, 0o700);
    chuanBiMatKhau(tepEnv);
    const banMaHoa = ds.map(([tep, bien]) => maHoaRa(tep, bien));
    console.log('1/4 ba khoá đã có bản mã hoá, đọc lại khớp. Bản cũ chưa bị đụng tới');
    const kq = chuanBiSaoLuu(saoLuu, tepToml, banMaHoa[2], soBit);
    console.log(`2/4 khoá sao lưu ${kq.moi ? 'mới' : 'đã xoay từ trước'}: kid ${kq.kid}`);
    cat(nha, [...banMaHoa, kq.tep, tepEnv], kq);
    for (const [tep, bien] of ds) thayBanCu(tep, bien);
    if (kq.moi) ghiCongKhai(tepToml, kq.congKhai);
    const banSao = join(nha, '.config/tsumind/khoa-ky/app-la-ban-pem/khoa-rieng.pem');
    if (existsSync(banSao)) console.log(`4/4 bản sao cũ của khoá sao lưu: ${huyBanSao(banSao, join(saoLuu, 'khoa-rieng.pem'))}`);
    console.log('4/4 đã thay bản cũ bằng bản mã hoá');
    return kq;
  } finally {
    moKhoa();
  }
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
    const cat = () => { console.log('3/4 bỏ qua gói cất (--thu)'); };
    const a = lam({ nha, tepToml, soBit: 2048, cat });
    const b = lam({ nha, tepToml, soBit: 2048, cat });
    if (!a.moi || b.moi || a.kid !== b.kid) dung('chạy lần hai không cho cùng kết quả');
    console.log('Chạy thử đạt. Khoá giả đã huỷ, khoá thật chưa bị đụng tới.');
  } finally {
    rmSync(nha, { recursive: true, force: true });
  }
}

function main() {
  const doi = process.argv.slice(2);
  for (const c of ['openssl', 'shred', 'age', 'tar', 'stat', 'sync']) if (spawnSync('which', [c]).status !== 0) dung(`thiếu lệnh ${c}`);
  if (doi.length === 1 && doi[0] === '--thu') return thu();
  const quaOneDrive = doi[0] === '--onedrive';
  if (doi.length !== 2 || (doi[0] !== '--ban-cat' && !quaOneDrive)) dung('dùng: --thu | --ban-cat <thư mục ổ rời> | --onedrive <thư mục>');
  if (process.env.CLAUDECODE || process.env.CLAUDE_CODE_ENTRYPOINT) dung('chỉ chủ dự án chạy, trong cửa sổ terminal riêng, không qua agent');
  if (!process.stdin.isTTY || !process.stdout.isTTY) dung('chạy trong cửa sổ terminal thật, không qua ống');
  const cat = quaOneDrive ? catGoi(kiemChoTaiLen(doi[1]), xacNhanDaTai) : catGoi(kiemOCat(doi[1]));
  const kq = lam({ nha: homedir(), tepToml: join(GOC, 'workers/api/wrangler.toml'), cat });
  console.log(`\nXONG.${quaOneDrive ? '' : ' Bấm Eject USB trong Windows trước khi rút.'} Gửi agent nguyên dòng sau (khoá CÔNG KHAI, không bí mật):\nKHOA_SAO_LUU=${kq.congKhai}`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(`DỪNG: ${e.message}`);
    process.exit(1);
  }
}
