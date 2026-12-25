# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - Băng cập nhật còn nút "Để sau"

- **Mã phiếu**: LO-0072
- **Từ**: tsumind-standards (phiên điều phối) - **Đến**: app-la-ban
- **Thời điểm**: 25/12/2026
- **Trạng thái**: MỞ
- **Ưu tiên / hạn**: vừa - trước bản phát hành kế tiếp, chậm nhất 28/02/2027
- **AKB**: không

## 1. Bối cảnh

Rà theo HD-0261 (chủ dự án yêu cầu 24/12/2026): có bản mới thì app phải khoá ngay, không có nút bỏ qua (`APP_INTEGRITY.md` I2, mục 2.2). Từ bộ quy ước `v13.151.0`, cổng
`check-install-update.sh` đòi ca test chứng minh điều này và chặn phát hành từ 01/03/2027.

## 2. Việc cần làm

- [x] `packages/app_shell/lib/src/cap_nhat.dart`: bỏ `BangCapNhat`, `boQuaCapNhatProvider`; mức `khuyenNghi` cũng hiện màn khoá.
- [x] Màn khoá có đúng hai nút **Cập nhật ngay** và **Xuất dữ liệu**. Hiện màn này chỉ có một nút, khoá mà không cho xuất là trái I6. Dùng lại `xuatDuLieu` ở `rieng_tu.dart`.
- [ ] Đọc bản kê có chữ ký ở `tsumind.com` thay `/v1/status` (mục 2.1); cập nhật một chạm thay việc mở trang tải (mục 2.7). Trang tải còn trỏ `compass.tsudev.com`.
- [x] Thêm `app-integrity.json`, gồm `update_gate.no_skip_test`.

Làm cả bốn việc trong một Phase. `MUST NOT` chỉ xoá nút rồi phát hành: người dùng sẽ bị khoá mà không lấy được dữ liệu ra.

## 3. Bằng chứng

- `cap_nhat.dart` dòng 65 (bỏ qua băng), 125-128 (nút `cap-nhat-de-sau`); test `packages/app_shell/test/cap_nhat_test.dart` dòng 105 đang khẳng định bỏ qua được.

## 6. Tiêu chí xong

- `check-install-update.sh` đạt, không còn LƯU Ý về `no_skip_test`; thử trên máy thật: bản cũ bị khoá, xuất được dữ liệu, cập nhật xong mở lại được.

## 7. Kết quả (phiên nhận điền)

- **Đã làm**: có bản mới thì khoá, đúng hai nút, đọc bản kê có chữ ký qua gói chung `tsumind_update_gate`; khi khoá thì gỡ app bên dưới nên cảm biến, camera, vị trí đều nhả.
- **Ngày**: 25/12/2026
- **Ghi chú cho phiên gửi**: còn cập nhật một chạm (mục 2.7), huy hiệu, đăng ký `compass` vào bản kê ở `tsumind`, thử trên máy thật. Phiếu giữ MỞ tới khi xong.
