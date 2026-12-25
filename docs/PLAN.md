# KẾ HOẠCH - La bàn, việc còn lại

> Gom từ các phiếu cũ, đối chiếu với mã ngày 25/12/2026. Lịch sử và thẻ phase đã làm: `docs/ke-hoach/KE_HOACH_TONG_THE_LA_BAN.md`.
> Làm từ trên xuống, xong Phase thì làm tiếp (`.standards/docs/AGENT_PROTOCOL.md` mục 4.5).

- **Mục tiêu**: bản Android đầu tiên có cổng cập nhật, dữ liệu chỉ ở thiết bị, lên Google Play.

## Phase NB1 - Dữ liệu chỉ ở thiết bị (ADR-0008, phiếu NB1R)

**Nghiệm thu**: `check-network-egress.sh` đạt; chế độ máy bay dùng đủ tính năng; đo proxy không có yêu cầu ngoài kiểm và tải bản cập nhật.

- [x] Phạm vi: gỡ hẳn phần gửi dữ liệu và giám sát thiết bị (chủ dự án duyệt 26/12/2026, ADR-0004).
- [x] Gỡ các lệnh gọi `/v1/device/*`, `/v1/session/*`, `/v1/events`, `/v1/app/su-co`, `/v1/status`, `/v1/config` ở app.
- [x] Sửa trang quyền riêng tư, tờ khai An toàn dữ liệu, ghi chú cho người duyệt.
- [x] Bản đồ: máy chủ riêng không lưu nhật ký, theo ngoại lệ ADR-0057 của bộ quy ước (chủ dự án duyệt 26/12/2026, ADR-0005).
- [x] Thêm `network-egress.json`; `check-standards.sh` trong CI chạy cổng này.
- [ ] 👤 Dừng máy chủ giám sát và xoá dữ liệu đã nhận, sau khi mọi người dùng thử đã rời bản 0.1.0-beta.17.

## Phase CN2 - Cập nhật một chạm (LO-0072, DP-0003)

**Nghiệm thu**: test năm ca ở `APP_INTEGRITY.md` mục 2.7 đạt; thử trên máy thật.

- [ ] Đăng ký `compass` (kênh `github`, `play`) vào bản kê ở repo `tsumind`, chỉ khi bản đầu tiên có cổng đã xuất bản.
- [ ] Tải, kiểm chữ ký, cài APK trong app; tự mở lại sau cập nhật; `silent_update: true`.
- [x] `version_raise`: `environment: versions` và `kenh-phat-hanh.yml` (25/12/2026). Workflow chờ biến repo `PHAT_HANH_SAN_SANG=true`, bật khi bản đầu có cổng đã xuất bản.

## Phase VI1 - Chỉ tiếng Việt (ADR-0021, HD-0018)

**Nghiệm thu**: một tệp chuỗi `vi`; `/en/*` chuyển hướng 301; không còn mục chọn ngôn ngữ.

- [x] Gỡ `app_en.arb`, `app_en_XA.arb`, mục Ngôn ngữ trong Cài đặt; lựa chọn đã lưu `en` coi như `vi`.
- [x] Website: gỡ trang `/en`, `hreflang`, bộ chuyển ngôn ngữ; 301 về trang tiếng Việt.
- [x] Hồ sơ cửa hàng chỉ tiếng Việt.
- [ ] Trang quản trị giám sát còn vi + en: bỏ cùng lúc dừng máy chủ giám sát (Phase NB1), không sửa riêng.

## Phase TM7 - Tên TsuMIND và tên miền mới (TM7, HD-0007, HD-0217)

**Nghiệm thu**: `NAMING_LEGACY=full NAMING_STRICT=1 check-naming.sh` đạt và bật trong CI. Đo 25/12/2026: 925 dòng.

- [x] Không dựng `compass-api.tsumind.com`: máy chủ giám sát sẽ dừng (Phase NB1); bản đồ chạy ở `compass-map.tsumind.com`.
- [x] Mã đọc và ghi `compass-cdn.tsumind.com` (đang chạy).
- [ ] Thử trên máy thật: chạm và trình đọc màn hình ở góc dưới trái bản đồ không mở trình duyệt.
- [x] Mã gói `com.tsumind.laban` (ADR-0005).
- [ ] 👤 Tạo mục app mới trên Google Play với mã gói mới, rồi làm theo `docs/store/huong-dan-play-console.md` mục B2 (gói đầu, lấy khoá, gói thật). Khoá upload không có ở máy `vp`: dựng gói trên máy đang giữ khoá.
- [x] App Links và liên kết chia sẻ sang `compass.tsumind.com`, vẫn mở được liên kết cũ.
- [x] `allowlist-legacy.txt` cho lịch sử và máy chủ sắp dừng; cổng tên bật trong CI.
- [ ] Khi dừng máy chủ giám sát: gỡ `workers/api`, `web/admin`, `web/shield`, `web/status`, `tools/cloudflare`, `tools/thu` rồi bỏ các dòng tương ứng ở `allowlist-legacy.txt`.

## Phase GD1 - Logo và biểu tượng (HD-0117, HD-0154)

**Nghiệm thu**: `check-logo-nen.py` đạt trong CI; ảnh chụp thật ở 390 và 1280 px, Sáng và Tối.

- [x] Nguồn logo SVG hoặc PNG từ 512 px, nền trong suốt; đo vùng an toàn của icon maskable và adaptive.
- [x] Test tương phản thanh điều hướng ở hai chế độ (HD-0209).

## Phase MN1 - Hộp xác nhận trước khi ra ngoài app (HD-0096 phần C)

**Nghiệm thu**: ca test ở `.standards/docs/templates/MO_NGOAI_APP.md` mục 3 điểm 9 đạt.

- [x] Liên kết chính sách, trang tải và Google Play đi qua hộp xác nhận của gói `tsumind_ui`; chỉ mở địa chỉ trong danh sách cho phép. App không còn liên kết yêu cầu xoá dữ liệu và khiếu nại (ADR-0004).
- [x] Ghi nguồn OpenStreetMap là dòng chữ của app, phủ nút của MapLibre (nút đó tự mở trình duyệt).

## Phase RQ1 - Lý do cho cảnh báo còn mở

**Nghiệm thu**: mỗi cảnh báo Scorecard còn mở có một dòng lý do.

- [x] Lập `docs/THREAT_MODEL.md`: đường tấn công chính, rào chắn, lý do cho BranchProtection, CodeReview, Maintained, Fuzzing, CIIBestPractices.

## Phase HT1 - Triển khai qua CI (TK1)

- [ ] Workflow deploy website bằng Environment `production` và token tối thiểu, thay việc chạy tay từ máy.

## Phase ⏰ Play Console (sau 25/12/2026)

⏰ 26/12/2026 - điều kiện: NB1, VI1 và đổi mã gói ở TM7 xong - lý do: chủ dự án ấn định ngày (DP-0010).

- [x] Bỏ màn chặn chế độ Nhà phát triển (chủ dự án duyệt 26/12/2026, ADR-0005).
- [ ] Sửa `docs/store/data-safety.md`, `play-listing.md` cho khớp bản sẽ gửi; chủ dự án bấm gửi.

## Kế hoạch huy hiệu

Theo `CERTIFICATION.md` mục 3. Repo công khai, giấy phép riêng (mọi quyền được bảo lưu).

| Mã | Huy hiệu | Trạng thái |
| --- | --- | --- |
| C1 | OpenSSF Best Practices | Chưa làm: cần xét điều kiện giấy phép vì repo không phải nguồn mở |
| C2 | OpenSSF Scorecard | Có `scorecard.yml` |
| C8 | Google Play Console | Chưa nộp, xem Phase Play Console |
| C9 | Search Console, Bing (Domain `tsumind.com`) | Dùng chung cả hệ, phiên website làm |
| C10, C11 | Chứng nhận trả phí | Không làm (chi phí 0) |

## Việc cần chủ dự án

- [ ] Duyệt việc dừng máy chủ giám sát và xoá dữ liệu (Phase NB1).
- [ ] Tạo mục app mới trên Google Play (Phase TM7).
