# ADR-0003: Bỏ gói Pro và mọi lối góp tiền

Ngày: 2026-12-24 · Trạng thái: Chấp nhận · Thay: ADR-0002 · Ghi ở QUYET_DINH Q72

## Bối cảnh

Bộ quy ước không cho sản phẩm bán gì hay kêu gọi góp tiền (ADR-0030, ADR-0047). Bản prod chưa từng mở bán (`moBanProTrongProd = false`),
chưa có người mua thật.

## Quyết định

1. Gỡ khỏi app: mục Pro, Play Billing, quyền `BILLING`, app riêng `app_pro/`, chuyển dữ liệu sang app Pro cùng quyền `CHUYEN_PRO`.
2. Lần mở đầu của bản mới xoá tệp cục bộ `quyen_loi.json`. Điểm mốc, ảnh và cài đặt không bị đụng tới.
3. Kịch bản đóng gói chặn bản AAB còn quyền thanh toán.
4. Trang giới thiệu không còn nhắc gói Pro hay góp tiền.

## Chưa làm ở đây

- Máy chủ: `/v1/mua/*`, thông báo Play, bảng D1 `quyen_loi*`, trang Quyền lợi của SOC. Không app nào gọi nữa; gỡ cần deploy và xoá bảng.
- `security_sdk`: hàm hộp thoại bản quyền của Play (Dart và Kotlin), trường `quyenLoi` của `/v1/status`.
- Chủ dự án làm trên Play Console: xem đầu `docs/store/doi-chieu-play-console.md`.
