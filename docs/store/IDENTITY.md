# Sổ định danh cửa hàng - La bàn

Một nguồn cho mọi biểu mẫu cửa hàng (`STORE_SUBMISSION.md` mục 1.1). Đổi giá trị ở đây trước, rồi mới sửa `google-play.md` và trang trên cửa hàng.

| Khoá | Giá trị | Nguồn |
| --- | --- | --- |
| Tên hiển thị | `La bàn - TsuMIND Compass` | `docs/store/play-listing.md` khối `listing:vi` |
| Tên dưới biểu tượng | `La bàn` | `app/android/app/build.gradle.kts` |
| Mô tả ngắn | `Bắc thực chính xác, điểm mốc, bản đồ ngoại tuyến - không quảng cáo` | `docs/store/play-listing.md` |
| Android `applicationId` | `com.tsumind.laban` | `app/android/app/build.gradle.kts`; ADR-0005 |
| Mã gói cũ | `com.tsudev.laban` (mục app riêng trên Play, không sửa, không gỡ) | ADR-0005 |
| Nhà phát triển | `TsuMIND` | `docs/store/play-listing.md` |
| Trang chủ | `https://compass.tsumind.com` | `web/landing` |
| Chính sách quyền riêng tư | `https://tsumind.com/privacy/compass` | `STORE_SUBMISSION.md` mục 1.1; phiếu XD-0105 ở repo `tsumind` |
| Điều khoản | `https://tsumind.com/terms` | website chính |
| Email hỗ trợ công khai | `contact@tsumind.com` | `docs/store/play-listing.md` |
| Danh mục | `Công cụ` | `docs/store/play-listing.md` |
| Xếp hạng nội dung | mọi câu trả lời "Không", dự kiến 3+ | `docs/store/google-play.md` mục 4 |
| Đối tượng | 13-15, 16-17, 18 trở lên | `docs/store/google-play.md` mục 4 |
| Dữ liệu người dùng | theo `docs/store/data-safety.md` | mã app và `network-egress.json` |
| Thanh toán | Miễn phí, không bán gì, không quảng cáo | ADR-0003, Q69 |
| Ngôn ngữ | `Tiếng Việt - vi` | ADR-0021 của bộ quy ước |
