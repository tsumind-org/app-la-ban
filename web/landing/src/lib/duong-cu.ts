// Đường dẫn cũ của website (HD-0245): app và gói đã phát hành còn trỏ tới, nên giữ vĩnh viễn. Chuyển ngay ở worker vì
// `_redirects` không áp dụng cho yêu cầu đi qua `_worker.js`.
export const DUONG_CU: Readonly<Record<string, string>> = Object.freeze({
  '/tai-ve/': '/download/',
  '/huong-dan/': '/docs/',
  '/quyen-rieng-tu/': '/privacy/',
  '/dieu-khoan/': '/terms/',
  '/khieu-nai/': '/appeal/',
  '/bao-cao-lo-hong/': '/security/',
  '/guide/': '/docs/',
});

/** Địa chỉ mới cho một URL cũ (giữ nguyên chuỗi truy vấn, cùng host), hoặc null khi không phải đường dẫn cũ. */
export function chuyenDuongCu(url: string): string | null {
  const u = new URL(url);
  let duong = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
  // Bản tiếng Anh `/en/...` đã gỡ (ADR-0021): về trang tiếng Việt cùng tên, một lần chuyển.
  const tiengAnh = duong.startsWith('/en/');
  if (tiengAnh) duong = duong.slice('/en'.length);
  if (Object.hasOwn(DUONG_CU, duong)) duong = DUONG_CU[duong] as string;
  else if (!tiengAnh) return null;
  u.pathname = duong;
  return u.toString();
}
