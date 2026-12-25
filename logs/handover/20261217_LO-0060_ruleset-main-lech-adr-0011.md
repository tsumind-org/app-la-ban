# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - ruleset main lech adr 0011

- **Mã phiếu**: LO-0060
- **Từ**: tsumind-standards (phiên kiểm kê CL4) - **Đến**: tsumind-tsudev/app-la-ban
- **Thời điểm**: 21:37 17/12/2026
- **Trạng thái**: HOÀN THÀNH - 25/12/2026, đối chiếu với mã. `ruleset-mau.py --kiem`: khớp mẫu, 0 lệch.
- **Ưu tiên / hạn**: vừa
- **AKB**: không

## 1. Bối cảnh

Kiểm kê chỉ đọc Phase CL4 (ADR-0034). Ruleset duy nhất "bao-ve-main": bypass vai trò admin (chế độ PR), 0 người duyệt, không có check bắt buộc; không có branch protection cổ điển.

## 2. Việc / đề xuất cụ thể

- [ ] Đưa ruleset về mẫu ADR-0011 mục 2.1: 0 bypass, 1 người duyệt, check bắt buộc là job CI đang chạy.
- [ ] Kiểm trước người duyệt có quyền `write` trên repo (mục 2.4), không thì mọi PR bị kẹt.

## 3. Bằng chứng

Đọc `gh api repos/tsumind-tsudev/app-la-ban/rulesets/<id>` (và branch protection cổ điển) ngày 17/12/2026.

## 4. Bài học rút ra

- Kiểm từng ruleset và từng Environment, không chỉ kiểm "đã có": một ruleset đạt không bù được luật nằm ở ruleset khác có bypass.

## 6. Tiêu chí xong

- Đọc lại bằng đúng API ở mục 3 cho kết quả đã sửa; CI và lượt phát hành/deploy kế tiếp đạt.

## 7. Kết quả (phiên nhận điền)

- **Đã làm**:
- **Ngày**:
- **Ghi chú cho phiên gửi**:
