# PHIẾU XOAY KHOÁ - Khoá riêng PEM của app-la-ban trên ổ E:

> Mẫu theo `SECURITY_BASELINE.md` mục 12.3. **KHÔNG ghi giá trị bí mật, kể cả một phần, vào phiếu này.**

- **Mã phiếu**: 20261202-XK3
- **Trạng thái**: MỞ
- **Người phát hiện**: phiên agent `tsuguard-a6` (Tsu Guard `audit`, Phase PD) - **Thời điểm**: 21:18 02/12/2026
- **Mức độ**: Cao

## 1. Bí mật

| Tên biến / loại | Dịch vụ + phạm vi quyền | Nơi lưu hiện tại | Nơi đang dùng (phải cập nhật khi xoay) |
| --- | --- | --- | --- |
| Khoá riêng PEM (`khoa-rieng.pem`, kèm `khoa-cong-khai.b64`) - mục đích cần chủ dự án xác nhận (ký giấy phép/quyền lợi? xem XK2) | Theo mục đích của cặp khoá | `/mnt/e/disk-D/.vscode/docs/projects/app-la-ban/khoa-rieng-pem/` (ổ `E:`, không mã hoá) | Nơi dùng khoá công khai tương ứng (app/máy chủ kiểm chữ ký) |

## 2. Lộ ở đâu, khi nào

- Bản sao dạng rõ trên ổ `E:` từ 02/11/2026 (theo mtime).
- Ổ `E:` thuộc máy Windows từng nhiễm mã độc (sự cố 26-27/11/2026, tsuguard ADR-0002; Windows cài lại 29/11 nhưng ổ `E:`
  không bị xoá) ⇒ theo `SECURITY_BASELINE.md` 12.3 coi như **có nguy cơ đã lộ**. NTFS không giữ quyền 600 (tệp đang `rwxrwxrwx`).
- Phát hiện bằng `tsuguard audit --no-history` (chỉ đọc tên tệp + vài KiB đầu để nhận diện loại khoá; agent KHÔNG mở/đọc giá trị).

## 3. Việc của chủ dự án

- [ ] Xác nhận khoá này dùng để làm gì và có trùng khoá trong XK2 không
- [ ] Nếu còn dùng: sinh cặp khoá mới trên máy sạch, cập nhật khoá công khai ở mọi nơi kiểm chữ ký, thu hồi khoá cũ
- [ ] Xoá bản rõ trên `E:`; bản sao lưu (nếu cần) mã hoá bằng `age -p`
- [ ] Ghi ngày xoay vào mục 4, đổi Trạng thái -> ĐÓNG

## 4. Kết quả

- 02/12/2026 - phiếu mở, chưa xoay - phiên `tsuguard-a6`
- 02/12/2026 21:30 - phiên điều phối `tsudev-standards-6d` (chủ dự án ủy quyền khắc phục triệt để các khoá): **bảo vệ lúc lưu trữ XONG** -
  2 tệp chép về `~/.config/tsumind/khoa-ky/app-la-ban-pem/` (700/600, sha256 khớp); sao lưu mã hoá `/mnt/e/tsudev-sao-luu/app-la-ban-pem-khoa-ky-20261202.tar.age`
  (giải mã thử khớp); bản rõ trên E: đã ghi đè + xoá.
  Đã quét toàn ổ E: (`*.jks`, `*.keystore`, `khoa-rieng*.pem`, `mat-khau-kho-khoa*`): không còn bản rõ nào khác. 👤 còn: chạy
  `cipher /w:E:\` trong Windows (xoá vùng trống NTFS - ghi đè từ WSL chỉ là cố gắng tốt nhất); giữ `AGE_IDENTITY` (`~/.config/tsumind/backup-age.env`)
  một bản ngoại tuyến (KeePassXC) - mất nó thì bản `.age` không giải mã được.
  Đo: khoá công khai tương ứng nằm trong `workers/api/wrangler.toml` ⇒ Worker kiểm chữ ký bằng cặp khoá này; KHÔNG trùng khoá XK2 (XK2 là khoá
  đối xứng 45 byte). **Chủ dự án đã ủy quyền XOAY khoá này (02/12, không phải khoá ký phát hành)** ⇒ phiên repo app-la-ban: xác định nơi ký bằng
  khoá riêng; sinh cặp mới trên máy (Ed25519/ECDSA như hiện dùng, tệp 600 ở `~/.config/tsumind/`); Worker chấp nhận song song khoá cũ + mới (như
  XK2), deploy, ký bằng khoá mới, gỡ khoá cũ khi không còn chữ ký cũ cần kiểm; điền kết quả, đóng phiếu.
