import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kiemListing, phanTichListing } from './kiem-listing-luat.mjs';

const md = ({ ten = 'La bàn - TsuMIND Compass', ngan = 'La bàn bắc thực', day = 'Mô tả.' } = {}) => `
<!-- listing:vi -->
### Tên
${ten}

### Mô tả ngắn
${ngan}

### Mô tả đầy đủ
${day}
<!-- /listing:vi -->
`;

test('đọc đúng 3 mục, mô tả nhiều đoạn', () => {
  const ds = phanTichListing(md({ day: 'Dòng 1.\n\nDòng 2.' }));
  assert.equal(ds.vi.ten, 'La bàn - TsuMIND Compass');
  assert.equal(ds.vi.day, 'Dòng 1.\n\nDòng 2.');
  assert.deepEqual(kiemListing(ds), []);
});

test('quá giới hạn đếm theo ký tự Unicode', () => {
  assert.deepEqual(kiemListing(phanTichListing(md({ ten: 'à'.repeat(30) }))), []);
  assert.match(kiemListing(phanTichListing(md({ ten: 'à'.repeat(31) })))[0], /vi\.ten: 31 > 30/);
  assert.match(kiemListing(phanTichListing(md({ day: 'x'.repeat(4001) })))[0], /vi\.day/);
});

test('từ xếp hạng / khuyến mãi / emoji trong tên hoặc mô tả ngắn', () => {
  assert.match(kiemListing(phanTichListing(md({ ten: 'La bàn tốt nhất' })))[0], /xếp hạng/);
  assert.match(kiemListing(phanTichListing(md({ ngan: 'Best compass' })))[0], /xếp hạng/);
  assert.match(kiemListing(phanTichListing(md({ ngan: 'La bàn 🧭' })))[0], /emoji/);
});

test('thiếu ngôn ngữ / mục trống', () => {
  assert.deepEqual(kiemListing({}), ['vi: thiếu khối listing']);
  assert.match(kiemListing(phanTichListing(md({ ngan: '' })))[0], /vi\.ngan: trống/);
});
