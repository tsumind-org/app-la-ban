# Google Play - trang ứng dụng (listing)

Dán vào Play Console > Grow > Store presence > Main store listing (từng bước: `huong-dan-play-console.md` mục A11). Chỉ **vi-VN** (ADR-0021 của bộ quy ước); xoá bản dịch en-US nếu còn trên Play.
Giới hạn Play: tên <= 30, mô tả ngắn <= 80, mô tả đầy đủ <= 4000 ký tự (đếm ở `tools/build/kiem-listing.mjs`).
Không dùng từ ngữ xếp hạng / khuyến mãi ("số 1", "tốt nhất", "miễn phí" trong tên), không emoji trong tên (chính sách Metadata).

| Mục | Giá trị |
|---|---|
| Gói | `com.tsumind.laban` (flavor prod) |
| Tên nhà phát triển | TsuMIND |
| Danh mục | Ứng dụng > Công cụ (Tools) |
| Thẻ | Bản đồ và chỉ đường, Công cụ, Đo lường |
| Email liên hệ | contact@tsumind.com |
| Website | https://compass.tsumind.com |
| Chính sách quyền riêng tư | https://tsumind.com/privacy/compass |
| Quảng cáo | **Không** - vĩnh viễn (Q69: sản phẩm TsuMIND không quảng cáo) |
| Mua trong ứng dụng | Không (ADR-0003) |
| Biểu tượng 512 x 512 | `design/store/play-icon-512.png` |
| Ảnh nổi bật 1024 x 500 | `design/store/play-feature-1024x500.png` (`node tools/build/thuong-hieu.mjs` sinh) |
| Ảnh điện thoại | `design/store/play/vi/light-*.png` (6 ảnh 1080 x 1920, `./tools/build/anh-store.sh`); bộ `dark-*` dùng cho bài đăng / A-B |

<!-- listing:vi -->
## vi-VN

### Tên
La bàn - TsuMIND Compass

### Mô tả ngắn
Bắc thực chính xác, điểm mốc, bản đồ ngoại tuyến - không quảng cáo

### Mô tả đầy đủ
La bàn của TsuMIND chỉ hướng chính xác, mượt và hoạt động hoàn toàn ngoại tuyến - cho đi rừng, đi biển, đo hướng nhà và làm việc ngoài trời.

CHÍNH XÁC TỪ CẢM BIẾN TỚI CON SỐ
• Bắc thực tính bằng mô hình từ trường thế giới WMM theo vị trí và ngày, chạy ngay trên máy - không cần mạng.
• Hợp nhất từ kế, gia tốc kế và con quay: kim ổn định, không giật khi bạn di chuyển.
• Báo độ tin cậy cảm biến và hướng dẫn hiệu chuẩn hình số 8 khi cần.
• Cảnh báo nhiễu từ khi gần nam châm, kim loại hay thiết bị điện.

ĐIỂM MỐC VÀ DẪN ĐƯỜNG
• Lưu điểm với toạ độ, độ cao, ghi chú và ảnh.
• Chỉ hướng và khoảng cách tới điểm đích.
• Toạ độ DD, DMS, UTM, MGRS; nhập / xuất GPX, KML.
• Chia sẻ điểm bằng link hoặc mã QR có hạn dùng.

BẢN ĐỒ VÀ CAMERA
• Bản đồ Việt Nam tải một lần theo vùng, dùng cả khi ở chế độ máy bay.
• Camera AR chồng hướng và điểm mốc lên hình camera để tìm đường trực quan. Hình camera chỉ hiển thị, không chụp, không lưu, không gửi đi.

DỄ DÙNG CHO MỌI NGƯỜI
• Chế độ sáng / tối, chữ lớn, hỗ trợ TalkBack, tôn trọng tuỳ chọn giảm chuyển động.

RIÊNG TƯ VÀ AN TOÀN
• Không cần tài khoản. Điểm mốc lưu trong cơ sở dữ liệu mã hoá trên máy, không đi theo bản sao lưu đám mây.
• Không đọc IMEI, số sê-ri, địa chỉ MAC. Không bán dữ liệu, không quảng cáo.
• Điểm mốc và toạ độ chính xác không gửi về máy chủ. Mạng chỉ dùng để kiểm bản mới và tải bản đồ; khi mở bản đồ, máy chủ thấy vùng bạn xem.
• Cài đặt > Quyền riêng tư: xuất dữ liệu ra JSON, xoá toàn bộ dữ liệu trên máy.

Lưu ý: la bàn điện thoại có thể sai do nhiễu từ hoặc cảm biến. Không dùng làm công cụ định hướng duy nhất trong tình huống nguy hiểm đến tính mạng, hàng hải hay hàng không.

Góp ý: contact@tsumind.com · Báo lỗ hổng bảo mật: security@tsumind.com
<!-- /listing:vi -->

## Ghi chú phát hành (Release notes) bản internal đầu tiên
- vi: Bản thử nội bộ đầu tiên trên Google Play: la bàn bắc thực, điểm mốc, bản đồ ngoại tuyến, Camera AR, trợ năng.
