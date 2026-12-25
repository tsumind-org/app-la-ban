# ADR-0004: Bỏ giám sát thiết bị, dữ liệu chỉ ở máy

Ngày: 2026-12-26 · Trạng thái: Chấp nhận (chủ dự án duyệt 26/12/2026) · Thay: Q7, Q13, Q35, Q43, Q49, phần app của Q47, Q51, Q62 · Ghi ở QUYET_DINH Q73

## Bối cảnh

Bộ quy ước (ADR-0008) không cho app gửi dữ liệu người dùng, báo lỗi hay chứng thực thiết bị lên máy chủ. La bàn không có tài khoản và
không giữ dữ liệu nào trên máy chủ cần bảo vệ, nên phần giám sát chỉ làm tăng dữ liệu phải khai và rủi ro khi duyệt cửa hàng.

## Quyết định

1. Gỡ khỏi app: đăng ký thiết bị, khoá thiết bị, Play Integrity, freeRASP, thư viện native dò môi trường, gửi sự kiện, cấu hình từ xa,
   màn khoá theo mức rủi ro, gói `packages/network`.
2. Báo lỗi chỉ ghi tại máy (tối đa 20 bản ghi: loại lỗi, dấu vết mã, phiên bản, thời điểm; không giữ thông điệp lỗi vì có thể kèm nội dung người dùng). Người dùng tự bấm "Xuất báo lỗi ra tệp" rồi tự gửi.
3. Không còn bước hỏi đồng ý gửi dữ liệu. Cổng cập nhật luôn tải bản kê phiên bản có chữ ký, không kèm dữ liệu nào.
4. Giữ: cổng bắt buộc cập nhật, kiểm chữ ký gói tại máy, chặn chế độ Nhà phát triển tại máy (Q57; ADR-0005 đã bỏ).
5. Lần mở đầu của bản mới xoá `dinh_danh.json`, `rasp.json`, `cau_hinh_tu_xa.json` và khoá thiết bị trong Keystore. Điểm mốc, ảnh, cài
   đặt giữ nguyên.
6. `kiem-apk.mjs` (APK) và `build-aab.sh` (AAB) chặn bản phát hành còn thư viện của freeRASP hay thư viện dò môi trường.

## Hệ quả

- Không còn phát hiện bản bị sửa đổi từ xa, không khoá được thiết bị từ xa. Bản đóng gói lại vẫn bị chặn tại máy bằng kiểm chữ ký.
- Không tắt được tính năng hay màn chặn Nhà phát triển từ xa. Kỳ duyệt Google Play trước đây dựa vào cách này (Q62).

## Chưa làm ở đây

> Phần bản đồ đã chốt ở ADR-0005.

- Ô bản đồ vẫn tải từ `compass-api.tsudev.com/ban-do`: máy chủ thấy IP và vùng bản đồ được xem. Cần chủ dự án chọn đóng gói sẵn hay xin
  ngoại lệ ở bộ quy ước; chưa khai `network-egress.json` tới khi chốt.
- Máy chủ giám sát và dữ liệu đã nhận giữ nguyên vì bản 0.1.0-beta.17 trở về trước còn gọi. Dừng và xoá dữ liệu cần chủ dự án duyệt riêng.
- Bản 0.1.0-beta.5 đến beta.9 đã đăng ký thiết bị khi chưa hỏi đồng ý; người đã cập nhật không còn mã thiết bị để yêu cầu xoá riêng. Vì
  vậy nên xoá toàn bộ dữ liệu giám sát, không xoá theo từng yêu cầu.
