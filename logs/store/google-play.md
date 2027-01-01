# Nhật ký nộp Google Play - La bàn (`com.tsumind.laban`)

## 26/12/2026 - tạo app, điền hồ sơ (máy `dell`)

Chủ dự án đồng ý trong phiên trước khi tạo app và cấp quyền.

**Bằng tài khoản chủ sở hữu** (xong thì đã đăng xuất, xoá hồ sơ Edge):

- Tạo app với giá trị ở `docs/store/google-play.md` mục 1, tắt tự động bảo vệ, cùng tài khoản nhà phát triển với TsuLich.
- Cấp cho tài khoản agent năm quyền trên riêng app này, hết hạn 25/03/2027. Không quản trị, tài chính, phát hành công khai.
- Chép vân tay ba khoá ký. Google đã sinh khoá ngay lúc tạo app nên không cần gói `--goi-dau`. Đoạn JSON trên trang chỉ nêu một khoá; hai khoá còn lại lấy bằng nút sao chép.

**Bằng tài khoản agent**, đã lưu:

| Mục | Giá trị | Trạng thái |
| --- | --- | --- |
| Quảng cáo | Không | Đã lưu |
| Thông tin đăng nhập | Không hạn chế | Đã lưu |
| Mã nhận dạng quảng cáo | Không | Đã lưu |
| Ứng dụng của chính phủ | Không | Đã lưu |
| Tính năng tài chính | Không có | Đã lưu |
| Sức khoẻ | Không có | Đã lưu |
| Mức phân loại nội dung | IARC 3+, PEGI 3, ESRB mọi người | Đã lưu |
| Đối tượng mục tiêu | 13-15, 16-17, 18 trở lên | Đã lưu |
| An toàn dữ liệu | Vị trí ước chừng, không phải xử lý tạm thời, không chia sẻ | Đã lưu |
| Chính sách quyền riêng tư | `https://tsumind.com/privacy/compass` | Đã lưu |
| Tư cách người bán | Có, điều khoản `https://tsumind.com/terms` (chủ dự án đồng ý trong phiên) | Đã lưu, đã đọc lại |
| Quyền vị trí (hiện ra sau khi tải gói) | theo hồ sơ mục 4 | Đã lưu |
| Trang cửa hàng (chữ, biểu tượng, ảnh nổi bật, 6 ảnh) | theo `play-listing.md`; không gắn nhãn AI | Đã lưu, đã đọc lại |
| Danh mục, thẻ, liên hệ | theo hồ sơ mục 2 | Đã lưu, đã đọc lại |

**Kênh thử nội bộ**: đã tải gói `26.12.2601` (`26122601`, SHA-256 `86bb678e118cf8f33d4ebdae5e6d2f4d495fea7d450c289dc620168f4c35a60b`), Play báo
tải về 17,6 MB. `check-store-declarations.py --truoc-khi-gui` đạt trên manifest đã gộp.

Trang Play ghi bản này phát hành lên kênh thử nội bộ lúc 15:04 ngày 26/12/2026, không phải do lệnh của agent; chủ dự án đã đồng ý việc phát hành. Đã gắn danh sách 6 người của bản La bàn trước, kênh "Đang hoạt động".

**Đã gửi 9 thay đổi cho Google xem xét ngày 26/12/2026** (chủ dự án đồng ý trong phiên); bước kiểm tra nhanh đã qua, trạng thái "Đang xem xét", Google ghi thường trong 7 ngày. App có đúng một gói, một bản, một kênh; chưa có gì trên kênh thử khép kín hay phát hành công khai. Không tải gói mới và không sửa hồ sơ khi đang xem xét. Trang `tsumind.com/privacy/compass` đã chạy bản sửa câu về vị trí (`XD-0112`), khớp tờ An toàn dữ liệu.
