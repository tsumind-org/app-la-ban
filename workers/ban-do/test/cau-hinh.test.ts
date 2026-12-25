// ADR-0005: máy chủ bản đồ không nhật ký, không cơ sở dữ liệu, không bí mật.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { convertV4MiniflareOptions, Miniflare } from 'miniflare';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const GOC = join(__dirname, '..');
const toml = readFileSync(join(GOC, 'wrangler.toml'), 'utf8').replace(/^\s*#.*$/gm, '');

describe('cấu hình', () => {
  it('tắt nhật ký; chỉ có kho ô bản đồ và bộ đếm tạm', () => {
    expect(toml).toMatch(/\[observability\]\s*enabled = false/);
    expect(toml).toContain('logpush = false');
    const muc = Array.from(toml.matchAll(/^\[+([\w.]+)\]+$/gm), (m) => m[1]);
    expect(muc.sort()).toEqual(['observability', 'r2_buckets', 'ratelimits']);
    expect(toml).not.toMatch(/tail_consumers|vars|secrets/);
  });

  it('mã không ghi nhật ký, không đặt cookie, không gọi ra ngoài', () => {
    const ds = readdirSync(join(GOC, 'src'), { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.ts'));
    expect(ds.length).toBeGreaterThan(3);
    for (const f of ds) expect(readFileSync(join(GOC, 'src', f), 'utf8'), f).not.toMatch(/console\.|set-cookie|\bfetch\(|writeDataPoint/i);
  });
});

describe('chạy trên workerd', () => {
  let mf: Miniflare;
  const goc = 'https://compass-map.tsumind.com';
  beforeAll(async () => {
    const kq = await build({ entryPoints: [join(GOC, 'src/index.ts')], bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', write: false });
    const script = kq.outputFiles[0]?.text;
    if (!script) throw new Error('esbuild không ra tệp');
    mf = new Miniflare(
      convertV4MiniflareOptions({ workers: [{ name: 'ban-do-thu', modules: true, script, compatibilityDate: '2026-10-01', r2Buckets: ['BAN_DO'] }] }),
    );
    await (await mf.getR2Bucket('BAN_DO')).put('ban-do/phong/Noto Sans Regular/0-255.pbf', new Uint8Array([1, 2, 3]));
  }, 60_000);
  afterAll(async () => mf?.dispose());

  it('kiểu bản đồ trỏ về chính máy chủ này, không cookie', async () => {
    const r = await mf.dispatchFetch(`${goc}/ban-do/kieu/toi-vi.json`);
    expect(r.status).toBe(200);
    expect(r.headers.get('set-cookie')).toBeNull();
    const k = (await r.json()) as { glyphs: string; sources: { vn: { tiles: string[] } } };
    expect([k.glyphs, ...k.sources.vn.tiles].every((u) => u.startsWith(`${goc}/ban-do/`))).toBe(true);
  });

  it('phông có thật -> 200', async () => {
    const r = await mf.dispatchFetch(`${goc}/ban-do/phong/Noto%20Sans%20Regular/0-255.pbf`);
    expect(new Uint8Array(await r.arrayBuffer())).toEqual(new Uint8Array([1, 2, 3]));
  });

  it.each(['/', '/v1/health', '/admin/v1/toi', '/ban-do/', '/ban-do/kieu/toi-vi.json?u=1'])('%s -> 404', async (p) => {
    const r = await mf.dispatchFetch(goc + p);
    expect(r.status).toBe(404);
    await r.arrayBuffer();
  });

  it.each(['POST', 'PUT', 'DELETE'])('%s -> 405', async (method) => {
    const r = await mf.dispatchFetch(`${goc}/ban-do/kieu/toi-vi.json`, { method });
    expect(r.status).toBe(405);
    await r.arrayBuffer();
  });
});
