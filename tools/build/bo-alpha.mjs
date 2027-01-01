// Bỏ kênh alpha của PNG RGBA 8-bit (ảnh chụp từ flutter test): Play đòi PNG 24-bit. Nền app luôn đặc nên từ chối tệp có điểm trong suốt.
import { readFileSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync, inflateSync } from 'node:zlib';

function khoi(loai, du) {
  const than = Buffer.concat([Buffer.from(loai, 'latin1'), du]);
  const ra = Buffer.alloc(than.length + 8);
  ra.writeUInt32BE(du.length, 0);
  than.copy(ra, 4);
  ra.writeUInt32BE(crc32(than), than.length + 4);
  return ra;
}

export function boAlpha(png) {
  let vt = 8;
  let ihdr;
  const idat = [];
  while (vt < png.length) {
    const dai = png.readUInt32BE(vt);
    const loai = png.toString('latin1', vt + 4, vt + 8);
    const du = png.subarray(vt + 8, vt + 8 + dai);
    if (loai === 'IHDR') ihdr = Buffer.from(du);
    if (loai === 'IDAT') idat.push(du);
    vt += dai + 12;
  }
  if (ihdr[8] === 8 && ihdr[9] === 2) return png;
  if (ihdr[8] !== 8 || ihdr[9] !== 6 || ihdr[12] !== 0) throw new Error('chỉ nhận PNG RGBA 8-bit không xen kẽ');
  const [w, h] = [ihdr.readUInt32BE(0), ihdr.readUInt32BE(4)];
  const vao = inflateSync(Buffer.concat(idat));
  const bw = w * 4;
  const ra = Buffer.alloc(h * (w * 3 + 1));
  let truoc = Buffer.alloc(bw);
  for (let y = 0; y < h; y++) {
    const loc = vao[y * (bw + 1)];
    const dong = Buffer.from(vao.subarray(y * (bw + 1) + 1, (y + 1) * (bw + 1)));
    for (let i = 0; i < bw; i++) {
      const a = i >= 4 ? dong[i - 4] : 0;
      const b = truoc[i];
      const c = i >= 4 ? truoc[i - 4] : 0;
      let d = 0;
      if (loc === 1) d = a;
      else if (loc === 2) d = b;
      else if (loc === 3) d = (a + b) >> 1;
      else if (loc === 4) {
        const [pa, pb, pc] = [Math.abs(b - c), Math.abs(a - c), Math.abs(a + b - 2 * c)];
        d = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      dong[i] += d;
    }
    // Bộ lọc Up cho dòng ra: nén tốt với ảnh giao diện phẳng.
    const o = y * (w * 3 + 1);
    ra[o] = 2;
    for (let x = 0; x < w; x++) {
      if (dong[x * 4 + 3] !== 255) throw new Error(`điểm trong suốt ở ${x},${y}`);
      for (let k = 0; k < 3; k++) ra[o + 1 + x * 3 + k] = dong[x * 4 + k] - truoc[x * 4 + k];
    }
    truoc = dong;
  }
  ihdr[9] = 2;
  return Buffer.concat([png.subarray(0, 8), khoi('IHDR', ihdr), khoi('IDAT', deflateSync(ra, { level: 9 })), khoi('IEND', Buffer.alloc(0))]);
}

for (const f of process.argv.slice(2)) writeFileSync(f, boAlpha(readFileSync(f)));
