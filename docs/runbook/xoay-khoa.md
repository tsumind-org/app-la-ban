# Runbook - xoay khoá, pin, gỡ chặn (S10a, MON-04)

Nguyên tắc: khoá mới thêm TRƯỚC, khoá cũ gỡ SAU (chồng lấp) -> không làm rơi người dùng. Mọi bước nạp
`tsu-kv --tai-khoan may-agent-ghi chay cloudflare-tsumind-workers -- <lệnh>` cho mọi lệnh wrangler (bẫy WRANGLER OAUTH). Ghi audit / nhật ký mỗi lần xoay.

Nhận bí mật mới (phiếu SEC1): KHÔNG dán vào chat / tệp / lệnh `!`. Agent chạy `tsu-nhan-bi-mat ... --stdout | npx wrangler secret put
<TÊN>` (nền), chủ dự án chỉ bấm Copy trên trang dịch vụ; công cụ xoá mục khỏi clipboard + lịch sử Win+V. Không in giá trị
(`cat` tệp `.env`); chỉ in tên / độ dài / kết quả kiểm tra. Bí mật lỡ lộ trong chat -> coi là đã lộ, xoay ngay theo bảng dưới.

| Khoá | Ở đâu | Xoay thế nào | Hậu quả nếu lộ |
|---|---|---|---|
| `KHOA_PHIEN` (ES256 ký phiên thiết bị) | `wrangler secret` | secret là MẢNG JWK có `kid`: thêm khoá mới đứng đầu (ký bằng khoá đầu, xác minh mọi khoá), deploy; sau thời hạn phiên gỡ khoá cũ | giả phiên thiết bị |
| `KHOA_URL_KY` (HMAC URL `/v1/tn/*`) | `wrangler secret` | đặt giá trị mới -> URL ký cũ hết hiệu lực ngay (URL sống ngắn) | tải tài nguyên trái phép |
| `KHOA_KY_APP` / `KHOA_KY_WEB` + khoá ngoại tuyến app-1 / web-1 (Ed25519 Remote Config) | `~/.config/la-ban/cau-hinh/` + secret | sinh kid mới (`ky-cau-hinh.mjs khoa --kid app-2`), đưa khoá CÔNG KHAI mới vào app (bản phát hành) / web shield TRƯỚC, khi đa số đã cập nhật mới ký bằng kid mới | đẩy cấu hình giả (tắt tính năng, pin) |
| Pin TLS app | Remote Config `pin` | chọn pin trong 5 CA đóng gói (>= 2) ở SOC four-eyes; CA mới phải theo bản app | app không kết nối được (pin sai) |
| `TELEGRAM_BOT_TOKEN` | secret | @BotFather `/revoke` -> secret mới | gửi tin giả vào nhóm SOC |
| `CF_LISTS_TOKEN`, `CF_AE_TOKEN` | secret | tạo token mới cùng quyền hẹp ở dashboard -> secret mới -> xoá token cũ | sửa danh sách chặn / đọc số liệu |
| `KHOA_QUYEN_LOI` (AES-GCM purchase token, M1a) | `wrangler secret` + `~/.config/la-ban/quyen-loi/<moi-truong>.env` (`KHOA_QUYEN_LOI=...`, 600) | XK2 - hai khoá song song, không gián đoạn: (0) deploy bản mã hỗ trợ hai khoá TRƯỚC khi đụng secret; (1) `KHOA_QUYEN_LOI_CU` = khoá đang dùng; (2) `KHOA_QUYEN_LOI` = khoá mới (cả hai qua stdin, đúng thứ tự); (3) cron hằng ngày `quyen-loi-ma-hoa-lai` mã hoá lại tối đa 1000 dòng/lượt; (4) log có `quetHet: true` và `conLai: 0` -> `wrangler secret delete KHOA_QUYEN_LOI_CU`. `khongGiaiMa` khác 0 thì KHÔNG gỡ: so `kidKhoaCu` trong log với kid của khoá cũ đã lưu (kid nằm ở phần thứ hai của bản mã `v2.<kid>.…`); lệch hoặc `sai-dinh-dang` là đặt nhầm khoá cũ, đặt lại rồi chờ lượt sau. Kid khớp mà vẫn còn dòng: thử giải từng dòng bằng khoá cũ đã lưu, ghi id và kết quả vào phiếu, chủ dự án duyệt rồi mới gỡ; (5) giữ khoá cũ dạng mã hoá `age` 90 ngày để đọc được bản sao lưu D1 cũ, hết hạn mới `shred` | đọc purchase token từ bản sao lưu D1 |
| `TURNSTILE_SECRET` | secret | Turnstile -> Rotate secret -> secret mới | bỏ qua Turnstile ở form khiếu nại |
| `PLAY_INTEGRITY_SA_JSON` | secret | Cloud Console: tạo key mới cho service account -> secret -> xoá key cũ | giải mã phán quyết Play Integrity |
| Sao lưu `KHOA_SAO_LUU` (RSA-OAEP) | công khai trong `wrangler.toml`, riêng ở `~/.config/la-ban/sao-luu/` | chủ dự án chạy `node tools/chu-du-an/xoay-khoa.mjs --ban-cat <ổ rời>`, hoặc `--onedrive <thư mục>` khi không có ổ rời (thử trước bằng `--thu`), gộp PR đổi biến công khai, deploy; GIỮ khoá riêng cũ tới khi bản cũ hết hạn (90 ngày) - tiêu đề tệp có `kid` | lộ khoá riêng = đọc được bản sao lưu: xoay ngay, xoá các bản cũ khi hết khoá R2 |
| Khoá upload Android | `~/.config/la-ban/android/upload.jks` + `key.properties` (chỉ `storeFile`, `keyAlias`); mật khẩu ở `~/.config/tsumind/app-la-ban-android.env` (`LA_BAN_STORE_PASSWORD`, `LA_BAN_KEY_PASSWORD`, 600 - MH1) | Play Console -> yêu cầu đặt lại khoá upload (Play App Signing giữ khoá ký ứng dụng) | phát hành bản giả lên Play (cần cả tài khoản Play) |
| `cf.env` (token Cloudflare của agent) | máy dev | dashboard -> Roll token | toàn quyền hạ tầng trong phạm vi token |

Chuyển mật khẩu upload Android (làm tay một lần, trước lần dựng kế tiếp): tạo `~/.config/tsumind/app-la-ban-android.env` quyền 600 với hai dòng
`LA_BAN_STORE_PASSWORD=...` và `LA_BAN_KEY_PASSWORD=...` chép từ `key.properties`, dựng thử đạt rồi mới xoá hai dòng mật khẩu khỏi `key.properties`.
`xoay-khoa.mjs` không làm bước này.

## Gỡ chặn

- Một thiết bị / IP: SOC -> Can thiệp -> Thu hồi (lý do + passkey + audit), hoặc duyệt khiếu nại (chấp nhận = gỡ + điểm 0).
- Chặn nhầm hàng loạt do rule: SOC -> Luật -> đưa rule về shadow / khôi phục phiên bản trước (four-eyes), rồi thu hồi các
  enforcement rule đã tạo (lọc theo rule ở Can thiệp). Sau đó theo `ung-pho-su-co.md` bước 5.
- Thiết bị duyệt của Google Play: allow-list ASN có hạn ở SOC -> Danh sách cho phép (R2, không bao giờ tự động chặn).

## Khoá riêng cục bộ mã hoá lúc lưu trữ (MH1, 02/12/2026)

Khoá ký cấu hình (`~/.config/la-ban/cau-hinh/app-1.pem`, `web-1.pem`) và khoá riêng khôi phục sao lưu (`~/.config/la-ban/sao-luu/khoa-rieng.pem`)
là PKCS#8 **mã hoá** (AES-256-CBC, PBKDF2-HMAC-SHA256 200000 vòng). Passphrase ở `~/.config/tsumind/app-la-ban-khoa.env` (600):
`LA_BAN_KHOA_CAU_HINH_PASS`, `LA_BAN_KHOA_SAO_LUU_PASS` - hoặc biến môi trường cùng tên. `tools/khoa-rieng.mjs` từ chối khoá bản rõ,
tệp quyền mở, hoặc nằm trên `/mnt/*`. Sao lưu: tệp khoá và passphrase ở HAI nơi (passphrase vào trình quản lý mật khẩu).

