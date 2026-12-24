# Runbook - phát hành Google Play (R2)

Người dùng bấm trong Play Console (CLAUDE.md: agent KHÔNG tự đẩy lên store); agent chuẩn bị AAB + tài liệu.
Hướng dẫn điền TỪNG TRANG Play Console (thiết lập 11 mục, thử nội bộ / kín, phát hành công khai, kill-switch kỳ duyệt):
`docs/store/huong-dan-play-console.md`.
Tài khoản nhà phát triển Play cá nhân "TsuDev" đã duyệt 04/11/2026; thử nghiệm nội bộ chạy từ 04/11 (mục 3).

## 1. Chuẩn bị (agent, không cần Play Console)

```bash
./tools/build/build-aab.sh          # AAB prod ký khoá upload + kiểm quyền + đo download size -> build/phat-hanh/<pb>/
./tools/build/anh-store.sh          # 6 ảnh x {light, dark} x {vi, en} 1080x1920 -> design/store/play/
node tools/build/thuong-hieu.mjs    # icon 512 + ảnh nổi bật 1024x500 -> design/store/
node tools/build/kiem-listing.mjs   # độ dài tên / mô tả ngắn / mô tả đầy đủ của docs/store/play-listing.md
```

- Biểu tượng `design/store/play-icon-512.png`, ảnh nổi bật `design/store/play-feature-1024x500.png` (PNG 24-bit, không alpha).
- Ảnh điện thoại: tải bộ `light-1..6` (thứ tự = tên tệp), tối đa 8 ảnh / ngôn ngữ.
- Listing: `docs/store/play-listing.md`; Data Safety: `docs/store/data-safety.md`; App access: `docs/store/ghi-chu-reviewer.md`.

## 1b. Trạng thái tài khoản (03/11/2026)

- Người dùng đã tạo tài khoản nhà phát triển **cá nhân** "TsuDev" (mã tài khoản 6673606179625007616) và thanh toán
  25 USD thành công 03/11.
- Thứ tự xác minh thật của Play Console: **danh tính (CCCD) trước** -> mới mở xác minh số điện thoại -> thiết bị Android
  thật (app Play Console trên M32) -> nút "Tạo ứng dụng" sáng. 03/11 17:04: danh tính đang chờ Google duyệt (vài giờ - vài
  ngày); số điện thoại hiện "Việc cần làm" nhưng bị khoá chờ - không phải lỗi.
- Tài khoản cá nhân (tạo sau 13/11/2023): trước production phải **thử nghiệm kín >= 12 người kiểm thử liên tục 14 ngày**
  rồi "Đăng ký quyền truy cập bản phát hành công khai". Internal testing không bị điều kiện này -> R2b làm được ngay khi
  xác minh xong; R4 phụ thuộc thêm 14 ngày thử kín. Người dùng gom >= 12 Gmail.

## 2. Tạo ứng dụng + Play App Signing (ĐÃ XONG 04/11/2026 - Q63)

- App "La bàn - TsuDev Compass" (`com.tsudev.laban`, app id 4973918380597875482) đã tạo. Bản AAB đầu tải lên không qua
  PEPK -> **Google Play tạo khoá ký ứng dụng**, SHA-256 `b84d4191...f18b7b` (đo bằng `apksigner verify --print-certs` trên
  `base.apk` kéo từ M32, installer `com.android.vending`). Khoá upload R0 `cf09e724...f6bd` vẫn ký AAB tải lên + APK tải
  trực tiếp. Không làm PEPK nữa.
- Hai chứng chỉ đều hợp lệ: Worker prod `PI_CHUNG_CHI` (danh sách phẩy), app `Flavor.chungChiHopLe` (native + freeRASP,
  từ beta.17), `web/landing/public/.well-known/assetlinks.json` (gói `com.tsudev.laban`).
- APK trực tiếp và bản Play không cập nhật đè lên nhau (khác chữ ký) - chuyển kênh phải gỡ cài đặt.
- Đo lại chứng chỉ bản Play bất cứ lúc nào:
  ```bash
  ADB=/mnt/c/Users/devng/AppData/Local/Android/Sdk/platform-tools/adb.exe
  P=$($ADB shell pm path com.tsudev.laban | head -1 | sed 's/package://' | tr -d '\r')
  $ADB pull "$P" 'C:\Users\devng\Downloads\laban\play-base.apk'
  ~/tools/android-sdk/build-tools/<bản>/apksigner verify --print-certs /mnt/c/Users/devng/Downloads/laban/play-base.apk
  ```
- Play Integrity: trang **Được bảo vệ bằng Play** -> API Tính toàn vẹn của Play -> **Bắt đầu** -> liên kết dự án Cloud
  `app-la-ban` (930761930572) (Q35 - không đổi mã).

## 3. Bản internal

Đã chạy 04/11/2026: bản `16 (0.1.0-beta.16)`, danh sách `TsuDev Compass noi bo` (2 người), link tham gia
`https://play.google.com/apps/internaltest/4700876326543944136`; M32 cài từ Play và mở được. Từ beta.17 mỗi bản AAB mới tải
lên cùng kênh (build: `./tools/build/build-aab.sh`, chép sang `C:\Users\devng\Downloads\laban\`).


1. Testing > Internal testing > Create release > tải `build/phat-hanh/<pb>/la-ban-<pb>.aab`.
2. Ký hiệu Dart (obfuscate) ở `~/.config/la-ban/android/symbols/<pb>/aab` - giải stack trace bằng `flutter symbolize`; mapping R8 Play tự nhận trong AAB.
3. Testers: danh sách email (người dùng + máy thử). Release notes ở cuối `play-listing.md`.
4. Cổng R2: cài từ link opt-in trên Galaxy M32 -> mở app -> SOC thấy thiết bị có phán quyết app `PLAY_RECOGNIZED`.
5. Đo download size Play hiển thị (Android vitals > App size) và đối chiếu `kich-thuoc.txt`.

## 4. Kỳ duyệt: kill-switch + miễn trừ thiết bị duyệt

Trước mỗi lần gửi duyệt: E0 + E1 ở `docs/store/huong-dan-play-console.md` (SOC tích `chanDevMode` four-eyes,
`./tools/build/ky-duyet-play.sh bat`, miễn trừ ASN Google); duyệt xong E2 (`ky-duyet-play.sh tat`).

### 4a. Miễn trừ thiết bị duyệt / pre-launch (agent-laban, Worker)

Thiết bị duyệt của Google và pre-launch report (Firebase Test Lab) có thể là giả lập / máy đã mở khoá -> điểm rủi ro cao.
Không dùng định danh phần cứng (CLAUDE.md) -> thêm quy tắc cho phép (`choPhep`, khớp `asn`) ở SOC cho ASN của Google
(AS15169, AS396982) trong thời gian duyệt, có hạn + lý do + audit; gỡ sau khi duyệt xong. Trạng thái `banned` (màn khoá)
không bao giờ áp tự động cho thiết bị khớp quy tắc này.

Cách làm (đã có từ 02/11/2026): SOC -> **Can thiệp** -> mục **Danh sách cho phép** -> nút **ASN Google Play review**
(điền AS15169 + AS396982) -> chọn hạn 7 hoặc 30 ngày -> lý do + passkey (Security Admin). Worker chuyển ASN của kết nối
(`request.cf.asn`) vào Threat Engine cho mọi sự kiện (app, bẫy, giới hạn tốc độ, khiên web), nên thiết bị qua mạng Google
được cho điểm 0 + rule chỉ shadow (vẫn ghi sự kiện để xem lại). Gỡ bằng nút **Gỡ miễn trừ** khi duyệt xong. Mọi lần thêm /
gỡ ghi audit `cho-phep:them` / `cho-phep:go`.

## 5. Sau duyệt

- Trang `/tai-ve` landing: đổi nút "Google Play - sắp có" thành link Play (agent-laban).
- Bản APK tải trực tiếp vẫn phát hành song song (Q34) - cùng `versionCode` tăng dần với bản Play.

## 6. Gói Pro (đã bỏ, ADR-0003)

App không còn mua bán. Worker vẫn giữ `/v1/mua/*`, RTDN và bảng D1 `quyen_loi*` nhưng không app nào gọi; gỡ ở phase dọn máy chủ.
