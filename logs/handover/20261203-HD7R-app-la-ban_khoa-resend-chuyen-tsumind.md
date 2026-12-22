# PHIẾU TRAO ĐỔI - HD7R: khoá Resend của máy chuyển sang `~/.config/tsumind/resend.env`

- **Mã phiếu**: 20261203-HD7R-app-la-ban (loại `HD` - đổi chỗ để khoá dùng chung; phiếu gốc tsumind-standards `20261203-HD7` mục 3)
- **Từ / Đến**: phiên điều phối (tsumind-standards) → phiên app-la-ban
- **Thời điểm**: 03/12/2026 - **Trạng thái**: MỞ - **Ưu tiên**: thấp (không có mã chạy đọc tệp cũ)

## Nội dung

- `docs/store/antivirus.md` (mục "Thư báo nhầm Huorong") ghi khoá `~/.config/tsudev/resend.env` - đây là chỗ DUY NHẤT trong `~/projects`
  còn nhắc tệp đó. Tệp cũ sắp bị XOÁ và khoá cũ sắp bị THU HỒI trên Resend (HD7 mục 3).
- Từ nay gửi mail qua Resend (vd. thư báo nhầm antivirus lần sau) dùng `~/.config/tsumind/resend.env` (`RESEND_API_KEY`, nạp bằng
  `set -a; . <tệp>; set +a`, không in), From `security@tsumind.com` hoặc địa chỉ `@tsumind.com` đã xác minh.
- Dòng lịch sử ngày 24/11 giữ nguyên (đúng sự thật lúc đó); chỉ thêm ghi chú "từ 03/12/2026 dùng `~/.config/tsumind/resend.env`".

## Việc của phiên nhận

- [ ] Thêm ghi chú trên vào `docs/store/antivirus.md` (commit theo quy trình repo).
- [ ] Không còn script/tài liệu hướng dẫn nào trỏ `~/.config/tsudev/resend.env`.

## Bài học rút ra

Ghi đường dẫn khoá vào tài liệu vận hành thì phải theo kịp đợt đổi tên `tsudev` → `tsumind`; tra bằng
`grep -rn "config/tsudev/" docs scripts` trước khi đóng phiên.

## Kết quả (phiên nhận điền)

- **Đã làm**:
- **Ngày**:
