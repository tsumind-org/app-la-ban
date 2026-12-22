# PHIẾU TRAO ĐỔI LIÊN DỰ ÁN - CT0/G0: thay đổi chưa commit, nhánh chưa đẩy, worktree trước khi chuyển thư mục

- **Mã phiếu**: 20261203-CT0 (`HD` - chuyển bố cục `~/projects` theo ADR-0010)
- **Từ**: tsumind-standards (phiên `tsudev-standards-87`, điều phối) - **Đến**: `app-la-ban`
- **Thời điểm**: 04:36 03/12/2026
- **Trạng thái**: MỞ
- **Ưu tiên / hạn**: vừa - trước lô CT5 của repo này (không trả lời sau 24 giờ ⇒ repo để lô sau, KHÔNG chuyển hộ)
- **AKB**: không

## 1. Bối cảnh

Bộ quy ước chuyển `~/projects` sang bố cục `<org>/<kind>-<slug>` (ADR-0010, `docs/PROJECTS_MIGRATION.md`). Phase CT0 (chỉ đọc)
đã chạy 03/12/2026: `git bundle --all` của repo này nằm ở `~/archive/_bundle/20261203/` (đã verify, có bản mã hoá `age` ở ổ ngoài),
và các tệp chưa commit đã được chụp vào bản WIP mã hoá `~/archive/_bundle/20261203-wip.tar.age` (danh sách: `20261203-wip.lst`).
**Chưa có gì bị di chuyển.** Cổng G0 đòi: repo không còn thay đổi chưa commit HOẶC phiên chủ đã ghi lý do; mọi nhánh đã đẩy.

## 2. Việc / đề xuất cụ thể

- [ ] Thay đổi chưa commit (27 mục, liệt kê ở mục 3): phiếu `logs/handover/*` của phiên khác gửi tới ⇒ đọc, điền "Kết quả" và commit theo
      `AGENT_PROTOCOL.md` 7.2; mã/tài liệu dở ⇒ commit vào nhánh tính năng và đẩy (hoặc nhánh tạm `ct/luu-20261203`); tệp không cần ⇒ đưa
      vào `.gitignore` hoặc chuyển ra `~/archive/` (KHÔNG `rm -rf`/`git clean`)
- [ ] Nhánh chưa đẩy (2): đẩy lên remote hoặc ghi lý do giữ cục bộ
- [ ] Worktree (2): nhánh đã gộp ⇒ `git worktree remove` (sau khi commit/đẩy); còn dùng ⇒ ghi ở mục 7 (lô A sẽ chuyển sang `~/worktrees/`)
- [ ] Còn lại gì vì lý do chính đáng ⇒ ghi lý do ở mục 7 + một dòng `logs/STATE.md`

## 3. Bằng chứng (đo 03/12/2026, `git status --porcelain`, `git for-each-ref`, `git worktree list`)

Thay đổi chưa commit:

```text
 D packages/i18n/lib/src/gen/lb_l10n.dart
 D packages/i18n/lib/src/gen/lb_l10n_en.dart
 D packages/i18n/lib/src/gen/lb_l10n_vi.dart
?? logs/handover/20261124-QR1_dang-nhap-qr-ui1-dk2.md
?? logs/handover/20261125-AP2_quy-trinh-apple-cicd-thong-nhat.md
?? logs/handover/20261125-AP3_iphone-ipad-qua-pwa-truoc-apple-developer.md
?? logs/handover/20261125-INT1_toan-ven-ung-dung-bat-buoc-cap-nhat.md
?? logs/handover/20261125-PRO3_pro-goi-tu-nguyen-ung-ho-tac-gia.md
?? logs/handover/20261125-SEC2_trang-security-bang-chung-tin-cay.md
?? logs/handover/20261125-SYN1_dong-bo-truc-tiep-giua-thiet-bi.md
?? logs/handover/20261125-UI2_ra-soat-giao-dien-web.md
?? logs/handover/20261126-LG4_bo-nhac-dang-nhap-tu-dong-khong-lam-phien-toan-he.md
?? logs/handover/20261126-SEC3_ra-soat-an-toan-bao-mat-va-lam-sach-ma-toan-he.md
?? logs/handover/20261126-XK1_xoay-virustotal-api-key.md
?? logs/handover/20261127-GH1_ra-quet-khac-phuc-moi-van-de-repo-github-toan-he.md
?? logs/handover/20261130-TM7_doi-ten-tsudev-tsumind.md
?? logs/handover/20261201-ACC1R_tai-khoan-giu-ten-tsudev-tsudev.md
?? logs/handover/20261201-AM1_agent-tu-xu-ly-merge-pr-cua-may.md
?? logs/handover/20261201-MH1_ma-hoa-bi-mat-luc-luu-tru.md
?? logs/handover/20261201-TMD1_gan-subdomain-tsumind-com.md
?? logs/handover/20261201-XK2_xoay-khoa-quyen-loi-prod.md
?? logs/handover/20261202-NB1R_du-lieu-tuyet-doi-o-thiet-bi-kiem-ke-duong-mang.md
?? logs/handover/20261202-NN1_ngon-ngu-manh-nen-tang-theo-giai-doan-website-rieng.md
?? logs/handover/20261202-TK1-ADR3_chuyen-token-theo-adr-0003.md
?? logs/handover/20261202-UT1_dung-ios-macos-linux-thu-tu-website-windows-android.md
?? logs/handover/20261202-XK3_xoay-khoa-rieng-pem-o-ngoai.md
?? logs/handover/20261203-XD1_og-image-png-cho-tsumind-com-apps.md

```

Nhánh chưa đẩy:

- `phase/a8b`: [ahead 3, behind 1] so với `origin/phase/a8b`
- `phase/m1a-app`: chưa có nhánh theo dõi trên remote

Worktree:

- `~/projects/app-la-ban-a9` (phase/a9b-sua): 3 thay đổi chưa commit
- `~/projects/app-la-ban-mh1` (sec/mh1-ma-hoa-khoa-cuc-bo): 0 thay đổi chưa commit


## 4. Bài học rút ra

- Phiếu `logs/handover/` do phiên khác thêm vào nằm ngoài git tới khi phiên nhận commit ⇒ `git bundle` không chứa chúng; trước mọi lần
  chuyển/dọn thư mục cần chụp riêng phần chưa commit (CT0 đã làm) và phiên nhận nên commit phiếu ngay khi đọc.
- `git bundle verify` phải chạy trong ngữ cảnh một repo (`git -C <repo> bundle verify`), chạy ngoài repo báo "need a repository".

## 6. Tiêu chí xong

- `git status --porcelain` rỗng (hoặc mục 7 ghi lý do cho từng phần còn lại); mọi nhánh có upstream và không `ahead`; worktree đã gỡ hoặc ghi lý do.
- Gửi một dòng `SendMessage` tới phiên `tsudev-standards-87` (hoặc phiên điều phối hiện hành): "G0 app-la-ban: xong / còn <lý do>".

## 7. Kết quả (phiên nhận điền)

- **Đã làm**:
- **Ngày**:
- **Ghi chú cho phiên gửi**:
