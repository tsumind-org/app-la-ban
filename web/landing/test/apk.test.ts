import { describe, expect, it } from 'vitest';
import { hopLe, laMaGoiCu, voiDiaChi } from '../src/lib/apk';

const ban = (ten: string, phienBan = '0.1.0-beta.17') => ({
  phienBan,
  maPhienBan: 17,
  ngay: '2026-11-04T12:52:19.022Z',
  minSdk: 26,
  chungChiSha256: 'c'.repeat(64),
  github: '',
  tep: [{ loai: 'arm64' as const, ten, url: 'https://example.com/khac.apk', co: 1, sha256: 'a'.repeat(64) }],
});

describe('latest.json', () => {
  it('địa chỉ tải luôn ở máy chủ của hệ, bất kể latest.json ghi gì', () => {
    const b = ban('la-ban-0.1.0-beta.17-arm64.apk');
    expect(hopLe(b)).toBe(true);
    expect(voiDiaChi(b).tep[0]?.url).toBe('https://compass-cdn.tsumind.com/android/la-ban-0.1.0-beta.17-arm64.apk');
  });
  it.each(['../x.apk', 'a/b.apk', 'x.exe', '', 'a.apk?x=1'])('từ chối tên tệp %s', (t) => {
    expect(hopLe(ban(t))).toBe(false);
  });
  it('laMaGoiCu', () => {
    expect(laMaGoiCu(ban(''))).toBe(true);
    expect(laMaGoiCu(ban('', '27.1.501'))).toBe(false);
    expect(laMaGoiCu(null)).toBe(false);
  });
});
