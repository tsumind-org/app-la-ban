# ADR-0005: Bản đồ từ máy chủ riêng, mã gói `com.tsumind.laban`, bỏ màn chặn chế độ Nhà phát triển

Ngày: 2026-12-26 · Trạng thái: Chấp nhận (chủ dự án duyệt 26/12/2026) · Thay: Q57, Q62 · Ghi ở QUYET_DINH Q74

## Quyết định

1. **Bản đồ**: app chỉ tải ô bản đồ từ `compass-map.tsumind.com`, theo ngoại lệ ADR-0057 của bộ quy ước. Máy chủ này là Worker riêng
   (`workers/ban-do`): chỉ đọc kho ô bản đồ, không cơ sở dữ liệu, không bí mật, không lưu nhật ký yêu cầu. App chỉ gửi địa chỉ ô cần xem;
   máy chủ thấy địa chỉ IP và vùng bản đồ, không nhận toạ độ chính xác hay điểm mốc. Cloudflare có thể giữ dữ liệu vận hành và sự kiện bảo mật theo thời hạn của họ. Trang Quyền riêng tư nói rõ điều này.
2. **Đường mạng**: khai ở `network-egress.json`, CI chạy `check-network-egress.sh`. Ngoài bản đồ, app chỉ kiểm bản kê phiên bản ở `tsumind.com`.
   `scan_exclude` chỉ gồm thứ không nằm trong app: máy chủ và trang của hệ giám sát cũ (gỡ khi dừng máy chủ đó) và công cụ dựng.
   `www.openstreetmap.org` ở `allow_open_in_browser` chỉ dành cho nút xem bản đồ trên website (`/w/`), app không mở.
3. **Ghi nguồn OpenStreetMap**: dòng chữ luôn thấy trên bản đồ, chạm mở hộp thông tin trong app. Không mở trình duyệt, vì danh sách địa chỉ được
   mở ngoài app chỉ gồm trang của hệ và cửa hàng.
4. **Mã gói**: `com.tsudev.laban` thành `com.tsumind.laban` (cả hậu tố `.dev`, `.stg`), cùng khoá upload. Android coi đây là app mới, không đọc
   được dữ liệu của app cũ; người dùng thử xuất tệp điểm mốc ở app cũ rồi nhập ở app mới. Kho khoá Android và khoá ký giữ nguyên.
5. **Liên kết chia sẻ**: tạo mới ở `compass.tsumind.com/w/`; liên kết cũ vẫn mở được.
6. **Bỏ màn chặn chế độ Nhà phát triển**: app không giữ bí mật nào của người khác trên máy, nên chặn chỉ gây phiền cho người dùng và làm máy duyệt của Google
   Play (luôn bật gỡ lỗi) không vào được app. App không còn đọc trạng thái này. Kiểm chữ ký gói tại máy vẫn giữ.

## Hệ quả

- Mục app cũ trên Google Play không dùng nữa; cần tạo mục app mới. Google sinh ba khoá ký mới cho mục đó: phải điền đủ vào `chungChiPlay` ở
  `flavor.dart` và `assetlinks.json` trước khi dựng gói thật (`huong-dan-play-console.md` mục B2). `build-aab.sh` dừng khi hai nơi lệch.
- Bản 0.1.0-beta.17 trở về trước vẫn gọi máy chủ cũ `compass-api.tsudev.com` cho tới khi chủ dự án duyệt dừng.
