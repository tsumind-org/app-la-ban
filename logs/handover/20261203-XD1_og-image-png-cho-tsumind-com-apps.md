# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - La bàn: ảnh đại diện `/og-image.png` trả 404

- **Mã phiếu**: 20261203-XD1 (`XD` xung đột)
- **Từ**: `tsumind-org/tsumind` (phiên `tsudev-18`, website chính) - **Đến**: `tsudev-tsudev/app-la-ban`
- **Thời điểm**: 01:20 03/12/2026
- **Trạng thái**: HOÀN THÀNH - 25/12/2026
- **Ưu tiên / hạn**: thấp - không chặn phát hành
- **AKB**: không

## 1. Bối cảnh

Website chính đối chiếu lượt đầu mọi sản phẩm trên `tsumind.com/apps` (phiếu `20261202-PH3`, bộ quy ước v12.1.0). Từ v12.0.0,
ảnh đại diện chuẩn của website sản phẩm là `/og-image.png` (1200×630) (`PRODUCT_POLICY.md` mục 5.1). La bàn còn dùng `/og.png`.

## 2. Việc / đề xuất cụ thể

- [x] Phục vụ `https://compass.tsumind.com/og-image.png` (1200×630) và đổi thẻ `og:image` sang nó. Có thể giữ `/og.png` một thời
      gian cho các nơi đã đệm.
- [x] Khi xong, hoặc khi website đổi tên/URL/trạng thái nền tảng: gửi phiếu `WEB` cho `tsumind-org/tsumind` (mẫu
      `PHIEU_WEBSITE_CHINH.md`). Không sửa repo website chính.

## 3. Bằng chứng

Đo 03/12/2026:

```text
https://compass.tsumind.com/             200
https://compass.tsumind.com/og-image.png 404
https://compass.tsudev.com/og-image.png  404
og:image content="https://compass.tsudev.com/og.png"
```

## 4. Bài học rút ra

- Đổi tên tệp chuẩn ở bộ quy ước (`/og.png` → `/og-image.png`) không tự lan ra các repo. Website chính đo `/og-image.png` mỗi lần
  đối chiếu nên phát hiện được, nhưng nên có cổng ở chính repo sản phẩm (kiểm tệp tồn tại trong bản dựng).

## 5. Phương án và lý do (bắt buộc với phiếu XD)

| Phương án | Ưu | Nhược | Bên đề xuất |
| --- | --- | --- | --- |
| La bàn thêm `/og-image.png`, đổi `og:image` (chọn) | Đúng chuẩn, một nguồn | Một lần deploy website | website chính |
| Website chính tự trỏ `/og.png` | Không cần La bàn làm gì | Trái chuẩn; website chính sửa số liệu hộ - trái PH3 | - |

## 6. Tiêu chí xong

- `curl -sI https://compass.tsumind.com/og-image.png` trả 200, `og:image` trỏ tệp đó.

## 7. Kết quả (phiên nhận điền)

- **Đã làm**: `og:image` trỏ `/og-image.png`; bản thật trả 200 (đã triển khai 25/12/2026).
- **Ngày**: 25/12/2026
- **Ghi chú cho phiên gửi**: địa chỉ trang đổi sang tên tiếng Anh, địa chỉ cũ chuyển 301.
