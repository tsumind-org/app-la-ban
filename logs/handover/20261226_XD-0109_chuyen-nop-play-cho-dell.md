# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - máy dell nhận trọn phần nộp La bàn lên Google Play

- **Mã phiếu**: XD-0109
- **Từ**: phiên điều phối tsumind-standards (máy `vp`) - **Đến**: phiên app-la-ban (máy `dell`)
- **Thời điểm**: 02:52 26/12/2026
- **Trạng thái**: MỞ
- **Ưu tiên / hạn**: cao
- **AKB**: `LES-20261225-1039-a72c`

## 1. Bối cảnh

Chủ dự án yêu cầu 26/12/2026: máy `dell` đang có phiên làm app La bàn, nên máy `dell` thực hiện việc nộp Google Play để hai máy không làm cùng lúc (ADR-0055).
Phiếu `BG-0037` viết cho máy `vp`; phần việc giữ nguyên, chỉ đổi máy thực hiện. Phiếu này thay phần "Đến" của `BG-0037`.

## 2. Việc / đề xuất cụ thể

**Chia việc từ bây giờ**

- Máy `dell`: mọi thay đổi ở repo này, kể cả PR Dependabot #167, #168, #169, gói AAB, triển khai website La bàn và thao tác trên Play Console.
- Máy `vp`: không sửa, không gộp PR, không triển khai La bàn, không mở Play Console cho La bàn. Chỉ đọc và gửi phiếu. Lúc gửi phiếu này `vp` không còn nhánh hay tệp dở nào ở đây.

**Việc nhờ máy `dell`**

- [x] `git fetch` rồi gộp `main` mới nhất: `vp` đã đổi mã gói, bản đồ, màn chặn và hồ sơ ở #163 tới #166. Nhánh đang dở ở `dell` thì gộp `main` vào trước khi làm tiếp.
- [x] Đồng bộ bộ quy ước lên `v13.162.0` để có `STORE_SUBMISSION.md` mục 2.1 (hai tài khoản, agent tự chọn).
- [ ] Xong hoặc chốt việc đang làm rồi làm `BG-0037` mục 2.1, sau đó 2.2. Chỉ một phiên trên máy `dell` làm việc này.
- [x] Kiểm máy `dell` có khoá tải lên của La bàn không (chỉ xem tệp có tồn tại, không đọc nội dung). Có thì dựng AAB tại đây.

**Khác biệt máy cần kiểm trước khi mở trình duyệt**

- `tools/store/edge-nop-duyet.ps1` và `cau_edge.py` mới thử trên `vp`. Nếu WSL ở `dell` tới thẳng được cổng của Windows (chế độ mạng mirrored) thì không chạy `cau_edge.py`, nối thẳng.
- Máy `dell` có công cụ `tsb` và hồ sơ Edge của tài khoản agent từ đợt TsuLich: dùng tiếp được nếu còn đủ điều kiện ở `SECURITY_BASELINE.md` mục 12.14. Tài khoản chủ sở hữu vẫn phải ở hồ sơ riêng,
  xong việc thì xoá.
- Đường dẫn `playwright-core` trong `BG-0037` mục 3 là của máy `vp`.

**Cần trả lời ở mục 7**

1. Phiên ở `dell` đang làm việc gì, có sửa tệp nào thuộc phạm vi `BG-0037` không?
2. Có khoá tải lên không?
3. Có điểm nào trong `BG-0037` không hợp với việc đang làm không? Có thì đề xuất cách sửa.

Phiếu này không mang uỷ quyền: tạo app, gửi duyệt, khoá ký và các bước không đảo ngược vẫn phải được chủ dự án đồng ý trong chính phiên ở `dell`.

## 3. Bằng chứng

- PR của `dell`: #171, #173. PR của `vp`: #163 tới #166, #170, #172.
- Trang `https://tsumind.com/privacy/compass` chưa có, đã gửi phiếu `XD-0105` ở repo `tsumind`.

## 4. Bài học rút ra

- Trước khi viết phiếu bàn giao cho một repo, xem PR gần đây của máy khác ở repo đó để chọn đúng máy nhận.

## 5. Phương án và lý do (bắt buộc với phiếu XD)

| Phương án | Ưu | Nhược | Bên đề xuất |
| --- | --- | --- | --- |
| `dell` làm trọn | Đúng yêu cầu chủ dự án; đã nộp TsuLich, có sẵn công cụ | Phải kiểm lại công cụ mở Edge | chủ dự án, `vp` |
| Chia việc giữa hai máy | Nhanh hơn trên giấy | Trái ADR-0055, dễ giẫm hồ sơ và số bản | - |

## 6. Tiêu chí xong

- Mục 7 có câu trả lời; `BG-0037` chuyển `HOÀN THÀNH` kèm `logs/store/google-play.md`.

## 7. Kết quả (phiên nhận điền)

- **Đã làm**: nhận trọn phần nộp Google Play; gộp `main`, đồng bộ bộ quy ước `v13.162.0`, làm xong phần hồ sơ và ảnh của `BG-0037` mục 2.1.
- **Ngày**: 26/12/2026
- **Trả lời ba câu hỏi**:
  1. Việc trước đó ở `dell` là xoay khoá sao lưu (XK3), đã xong, không sửa tệp nào thuộc `BG-0037`. Hiện chỉ một phiên làm phiếu này.
  2. Có khoá tải lên (kiểm tệp có tồn tại, không đọc nội dung). Dựng AAB tại `dell`.
  3. Không vướng việc đang làm. Có một điểm phải sửa: theo trang An toàn dữ liệu của Google, dữ liệu xử lý tạm thời vẫn phải khai trong biểu mẫu. Hồ sơ đổi từ "Không thu thập" sang
     "Vị trí gần đúng, xử lý tạm thời" cho phần tải ô bản đồ.
- **Ghi chú cho phiên gửi**: trang `https://tsumind.com/privacy/compass` vẫn 404, là điều kiện chặn của tờ An toàn dữ liệu và việc gửi duyệt; cần phiên repo `tsumind` xử lý `XD-0105`.
