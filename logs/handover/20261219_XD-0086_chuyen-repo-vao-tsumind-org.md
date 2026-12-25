# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - Chuyển `app-la-ban` từ tài khoản `tsumind-tsudev` vào org `tsumind-org`: việc của repo sau khi chuyển

- **Mã phiếu**: XD-0086
- **Từ**: tsumind-standards (phiên điều phối, BG-0024) - **Đến**: app-la-ban
- **Thời điểm**: 19/12/2026
- **Trạng thái**: HOÀN THÀNH - 25/12/2026, đối chiếu với mã. Đủ các mục; trang chủ, mô tả, nhãn repo và địa chỉ Release đã đổi. Phiếu HD-0241 theo dõi riêng.
- **Ưu tiên / hạn**: cao - làm ngay phiên kế sau khi repo đã nằm ở `tsumind-org/app-la-ban`
- **AKB**: không

## 1. Bối cảnh

`app-la-ban` là repo sản phẩm duy nhất còn ở tài khoản cá nhân (Public, 17 Release, ruleset `bao-ve-main`, CodeQL default setup bật,
secret scanning + push protection bật, không Environment/secret Actions/webhook/Pages). Việc chuyển do chủ dự án chạy (lệnh chuyển repo
bị chặn cứng với agent); phiên điều phối chụp trạng thái trước và bật lại/đối chiếu sau (quy trình
`~/projects/tsudev/logs/handover/20261109-03_*.md`). App không gọi GitHub lúc chạy nên không có updater nào phụ thuộc URL repo.

Lưu ý: tên `tsudev-tsudev` nay là tài khoản giữ tên (03/12/2026), nên mọi URL `github.com/tsudev-tsudev/app-la-ban` trong repo ĐÃ gãy từ trước.

## 2. Việc cụ thể (sau khi chuyển)

- [x] `git remote set-url origin https://github.com/tsumind-org/app-la-ban.git` trong `~/projects/app-la-ban` (phiên điều phối đã làm 19/12).
- [ ] `tools/build/phat-hanh-apk.sh:84`: `github.com/tsudev-tsudev/app-la-ban` ⇒ `github.com/tsumind-org/app-la-ban`; rà thêm
      `git grep -nE "(tsudev-tsudev|tsumind-tsudev|tsudev-org)/app-la-ban"` ngoài `logs/` (tài liệu lịch sử giữ nguyên).
- [ ] Bộ quy ước đang ghim **`5.0.0`** (rất cũ): đồng bộ lên >= `13.114.0` (PR riêng theo `.standards/docs/SYNC.md`), xử lý mọi cổng mới đỏ.
- [ ] Cảnh báo Dependabot mở: 8 (3 cao, 5 vừa) trên nhánh mặc định - gộp PR vá (#128, #132, #133, #134, #135) qua `duyet-pr.py --gop` khi CI
      xanh; MAJOR (#116 typescript 7, #117 secretlint 14) làm PR nâng cấp riêng.
- [ ] PR dở: #129 `sec/xk2-xoay-khoa-quyen-loi`, #130 `sec/mh1-ma-hoa-khoa-cuc-bo` (cây làm việc đang ở nhánh #129 với 3 tệp l10n sinh bị xoá
      + 1 phiếu chưa theo dõi), #33 `phase/a7c-ar` (từ 10/2026) - hoàn tất hoặc đóng có lý do.
- [ ] `homepageUrl` của repo + README còn `compass.tsudev.com` ⇒ tên miền `*.tsumind.com` theo `NAMING_CONVENTION.md` mục 21 (hỏi phiên website
      chính tên miền đã chốt nếu chưa rõ; đổi tên miền thật thì gửi phiếu `WEB`).
- [ ] Phiếu `HD-0241.app-la-ban` (Flutter 3.47.8, Node 24 trôi, 2 wrapper Gradle thiếu tổng kiểm) làm sau khi đồng bộ bộ quy ước.
- [ ] `MUST NOT` tạo lại repo `app-la-ban` dưới `tsumind-tsudev` (mất chuyển hướng từ tên cũ).

## 4. Bài học rút ra

- Repo để lâu ở tài khoản cá nhân bị bỏ sót mọi đợt nâng bộ quy ước (ghim `5.0.0` khi hệ đã `13.114.0`); kiểm kê định kỳ cần quét cả
  repo ngoài org (`gh repo list <tài khoản>`).

## 6. Tiêu chí xong

- Remote trỏ `tsumind-org/app-la-ban`; không còn URL chủ repo cũ ngoài tài liệu lịch sử; bộ quy ước >= `13.114.0`, cổng kiểm xanh;
  cảnh báo Dependabot cao = 0.

## 7. Kết quả (phiên nhận điền)

- 19/12/2026 (phiên điều phối): đã chuyển xong. Giữ nguyên secret scanning + push protection, CodeQL default setup, 17 Release; URL cũ 301.
  Ruleset `bao-ve-main` mất `bypass_actors` (admin, `pull_request`) - chủ dự án khôi phục (hook chặn agent ghi ruleset).
