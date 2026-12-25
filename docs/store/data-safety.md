# Google Play - mục An toàn dữ liệu (Data Safety) khớp thực tế

Áp dụng cho bản đầu tiên sau `0.1.0-beta.17` (ADR-0004, 26/12/2026). Đổi luồng dữ liệu / thêm SDK -> sửa tệp này + trang Quyền riêng tư landing
(`web/landing/src/i18n/noi-dung.ts`, mục `rieng`) CÙNG một PR. Nguồn: QUYET_DINH Q73.

## 1. Quyền Android của bản prod (manifest đã gộp, đo bằng `bundletool dump manifest`)

| Quyền | Dùng cho | Hỏi lúc |
|---|---|---|
| `INTERNET` | kiểm bản mới, tải ô bản đồ | - |
| `ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION` | bắc thực (WMM), toạ độ, dẫn đường - toạ độ chính xác chỉ xử lý TRÊN MÁY; bản đồ xem mục 3 | khi dùng tính năng (chỉ khi đang mở app) |
| `CAMERA` | Camera AR: khung hình đi thẳng vào texture hiển thị, không đọc pixel / chụp / lưu / gửi | khi mở màn AR |
| `ACCESS_NETWORK_STATE` | MapLibre: biết có mạng hay không (không đọc nội dung) | - (quyền thường) |
| `ACCESS_WIFI_STATE` | MapLibre: trạng thái kết nối khi tải tile | - (quyền thường) |
| `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` | androidx.core: bảo vệ receiver nội bộ (quyền chữ ký của chính app) | - |

Plugin mới kéo thêm quyền -> `build-aab.sh` dừng tới khi khai ở bảng này.

Không có: vị trí nền, danh bạ, bộ nhớ ngoài (xuất / nhập tệp qua SAF), `QUERY_ALL_PACKAGES`, quảng cáo (`AD_ID`).
Kiểm lại mỗi bản: `./tools/build/build-aab.sh` đọc quyền từ AAB (`bundletool dump manifest`) và so với bảng này.

## 2. Câu trả lời tổng quát

| Câu hỏi | Trả lời | Lý do |
|---|---|---|
| Ứng dụng có thu thập hoặc chia sẻ loại dữ liệu bắt buộc khai báo? | **Có** - chỉ `Vị trí gần đúng` | tải ô bản đồ quanh chỗ đang xem (mục 3) |
| Mã hoá khi truyền | **Có** | mọi kết nối là https |
| Người dùng yêu cầu xoá dữ liệu | **Không** | máy chủ không giữ gì để xoá; dữ liệu trên máy xoá trong app |
| Tài khoản | Không có tài khoản -> không cần URL xoá tài khoản | |
| Phương thức tạo tài khoản | **Ứng dụng của tôi không cho phép người dùng tạo tài khoản**; câu phụ "Người dùng có thể đăng nhập bằng tài khoản tạo bên ngoài ứng dụng?" = **Không** | app không có màn đăng nhập nào |
| Tuân thủ Chính sách gia đình | Không nhắm trẻ em (13+) | |
| Đánh giá bảo mật độc lập (MASA) | Không (chưa) | |

Khai `Vị trí gần đúng`: thu thập, không phải xử lý tạm thời, không bắt buộc, mục đích "Chức năng của ứng dụng", không chia sẻ. Trang cửa hàng sẽ hiện loại dữ liệu này.

## 3. Từng luồng dữ liệu

- **Vị trí chính xác**: xử lý trên máy (bắc thực, toạ độ, dẫn đường) - "on-device processing" không phải thu thập.
- **Điểm mốc, ảnh điểm mốc**: SQLCipher trên máy; cài đặt và vị trí gần nhất ở vùng riêng của app; `allowBackup=false`.
- **Báo lỗi**: chỉ ghi tại máy; người dùng tự xuất tệp qua SAF rồi tự gửi.
- **Chia sẻ điểm mốc**: link / QR do người dùng chủ động gửi qua bảng chia sẻ hệ thống -> "user-initiated sharing", được miễn.
- **Camera**: không lưu / không gửi khung hình.
- **Xuất JSON / GPX / KML**: người dùng chọn nơi lưu qua SAF.
- **Kiểm bản mới**: `GET` một tệp chung ở `tsumind.com`, không kèm tham số hay mã thiết bị.
- **Tải ô bản đồ** (`compass-map.tsumind.com/ban-do/...`): yêu cầu HTTP thông thường, không kèm mã thiết bị, chỉ có địa chỉ ô cần xem. Mở tab Bản đồ khi
  đã có vị trí thì bản đồ tự tới chỗ người dùng ở mức 14, nên các ô được hỏi nằm quanh chỗ họ đứng (ô nhỏ nhất khoảng 5 km2): đây là **Vị trí gần đúng**.
  Khai **không phải xử lý tạm thời**: Worker của ta không ghi gì (ADR-0005, `workers/ban-do/test/cau-hinh.test.ts` chặn bật lại nhật ký), nhưng Cloudflare
  có thể giữ sự kiện bảo mật gồm IP và ô bản đồ theo thời hạn của họ, mà Google chỉ coi là tạm thời khi dữ liệu nằm trong bộ nhớ.
- **Mở link chia sẻ `/w/<token>`** trên máy chưa cài app: trình duyệt của người nhận gửi đường dẫn, có toạ độ điểm được chia sẻ, tới `compass.tsumind.com`.
  Do người dùng chủ động chia sẻ.
- **Khiếu nại** (email, mô tả): gửi ở WEBSITE, không qua app.

## 4. Bên thứ ba

Không có SDK quảng cáo, phân tích, báo lỗi hay bảo mật của bên thứ ba. Cloudflare là hạ tầng xử lý thay mặt TsuMIND nên không tính là
"chia sẻ". Tỷ lệ lỗi và ANR lấy từ Android vitals của Play Console.
