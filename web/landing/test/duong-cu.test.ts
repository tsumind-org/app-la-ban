import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import worker from '../edge/_worker';
import { DUONG_DAN } from '../src/i18n/noi-dung';
import { chuyenDuongCu, DUONG_CU } from '../src/lib/duong-cu';

const G = 'https://compass.tsumind.com';

describe('đường dẫn cũ (HD-0245)', () => {
  it('chuyển thẳng tới trang mới, có hay không có dấu gạch chéo cuối, giữ chuỗi truy vấn', () => {
    for (const [cu, moi] of Object.entries(DUONG_CU)) {
      expect(chuyenDuongCu(`${G}${cu}?ref=LB-7K2Q&a=1`)).toBe(`${G}${moi}?ref=LB-7K2Q&a=1`);
      expect(chuyenDuongCu(`${G}${cu.slice(0, -1)}`)).toBe(`${G}${moi}`);
    }
  });
  it('đích là trang có thật, không chuyển tiếp lần hai', () => {
    const trang = Object.values(DUONG_DAN);
    for (const moi of Object.values(DUONG_CU)) {
      expect(trang).toContain(moi);
      expect(existsSync(new URL(`../src/pages${moi.slice(0, -1)}.astro`, import.meta.url))).toBe(true);
      expect(chuyenDuongCu(`${G}${moi}`)).toBeNull();
    }
  });
  it('trang tiếng Anh đã gỡ về trang tiếng Việt trong một lần chuyển', () => {
    for (const d of Object.values(DUONG_DAN)) {
      expect(chuyenDuongCu(`${G}/en${d}?ref=LB-7K2Q`)).toBe(`${G}${d}?ref=LB-7K2Q`);
      expect(chuyenDuongCu(`${G}/en${d.slice(0, -1)}`)).toBe(`${G}${d}`);
    }
    expect(chuyenDuongCu(`${G}/en/guide/`)).toBe(`${G}/docs/`);
    expect(new URL(chuyenDuongCu(`${G}/en//ke-xau.example/`) as string).host).toBe(new URL(G).host);
  });
  it('trang khác và khoá kế thừa không bị chuyển', () => {
    for (const d of ['/', '/w/AQ', '/tai-ve/x/', '/__proto__', '/constructor/']) expect(chuyenDuongCu(`${G}${d}`)).toBeNull();
  });
  it('worker trả 301 mà không đọc tài sản', async () => {
    const env = { ASSETS: { fetch: () => Promise.reject(new Error('không được gọi')) } };
    const r = await worker.fetch(new Request(`${G}/khieu-nai?ref=LB-7K2Q`), env);
    expect(r.status).toBe(301);
    expect(r.headers.get('location')).toBe(`${G}/appeal/?ref=LB-7K2Q`);
  });
});
