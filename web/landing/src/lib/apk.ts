// Thông tin bản APK mới nhất, đọc LÚC BUILD từ compass-cdn (tools/build/phat-hanh-apk.sh ghi latest.json) -> trang tĩnh,
// không gọi mạng ở trình duyệt. Mạng lỗi / chưa phát hành -> null, trang hiện "đang chuẩn bị" (build không hỏng).
import { readFileSync } from 'node:fs';

export type TepApk = { loai: 'arm64' | 'armv7' | 'universal'; ten: string; url: string; co: number; sha256: string };
export type BanApk = {
  phienBan: string;
  maPhienBan: number;
  ngay: string;
  minSdk: number;
  chungChiSha256: string;
  github: string;
  tep: TepApk[];
};

const NOI_APK = 'https://compass-cdn.tsumind.com/android/';
export const URL_LATEST = `${NOI_APK}latest.json`;

export function hopLe(x: unknown): x is BanApk {
  const b = x as BanApk;
  return (
    typeof b?.phienBan === 'string' &&
    /^[0-9a-f]{64}$/.test(b.chungChiSha256 ?? '') &&
    Array.isArray(b.tep) &&
    b.tep.length > 0 &&
    b.tep.every((t) => /^[a-z0-9][a-z0-9._-]*\.apk$/i.test(t.ten) && /^[0-9a-f]{64}$/.test(t.sha256) && t.co > 0)
  );
}

/** Tự dựng địa chỉ từ tên tệp, không dùng `url` trong latest.json (tệp của beta.17 còn ghi tên miền cũ). */
export function voiDiaChi(b: BanApk): BanApk {
  return { ...b, tep: b.tep.map((t) => ({ ...t, url: NOI_APK + t.ten })) };
}

/** Bản mới nhất còn mang mã gói cũ (0.1.0-beta.17 trở về trước)? Quyết định nút "Mở trong app" gọi app nào. */
export function laMaGoiCu(b: BanApk | null): boolean {
  return b?.phienBan.startsWith('0.1.0-beta.') ?? false;
}

let daNap: Promise<BanApk | null> | null = null;

/** LA_BAN_APK_JSON=<tệp> để build ngoại tuyến / thử; LA_BAN_APK_JSON=none để bỏ qua mạng. */
export function napBanApk(): Promise<BanApk | null> {
  daNap ??= (async () => {
    const tep = process.env.LA_BAN_APK_JSON;
    if (tep === 'none') return null;
    try {
      const du: unknown = tep
        ? JSON.parse(readFileSync(tep, 'utf8'))
        : await (await fetch(URL_LATEST, { signal: AbortSignal.timeout(8000) })).json();
      return hopLe(du) ? voiDiaChi(du) : null;
    } catch {
      return null;
    }
  })();
  return daNap;
}

export function dinhDangCo(byte: number): string {
  return `${new Intl.NumberFormat('vi', { maximumFractionDigits: 1 }).format(byte / 1024 / 1024)} MB`;
}

/** minSdk -> phiên bản Android tối thiểu dễ đọc. */
export function androidToiThieu(minSdk: number): string {
  const bang: Record<number, string> = { 21: '5.0', 23: '6.0', 24: '7.0', 26: '8.0', 28: '9', 29: '10', 30: '11', 31: '12', 33: '13', 34: '14' };
  return `Android ${bang[minSdk] ?? `API ${minSdk}`}+`;
}
