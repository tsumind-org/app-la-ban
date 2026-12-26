# Hồ sơ Google Play - La bàn (`com.tsumind.laban`)

Bản soạn trước của mọi trường trong Play Console (`STORE_SUBMISSION.md` mục 2). Giá trị lấy từ `IDENTITY.md`; điền xong tải lại trang và đọc lại từng giá trị.
Trường không có ở đây thì dừng, hỏi chủ dự án, rồi bổ sung vào tệp này. Nhật ký phiên nộp: `logs/store/google-play.md`.

## 1. Tạo ứng dụng (tài khoản chủ sở hữu)

| Trang / modal | Tên trường (đúng chữ trên trang) | Giá trị | Nguồn (IDENTITY.md / tệp mã / URL) | Giới hạn | Ngày đối chiếu chính sách |
| --- | --- | --- | --- | --- | --- |
| Tạo ứng dụng | Tên ứng dụng | `La bàn - TsuMIND Compass` | IDENTITY.md | 30 | 26/12/2026 |
| Tạo ứng dụng | Tên gói | `com.tsumind.laban` | `app/android/app/build.gradle.kts`; ADR-0005 | không đổi được | 26/12/2026 |
| Tạo ứng dụng | Ngôn ngữ mặc định | `Tiếng Việt - vi` | IDENTITY.md | - | 26/12/2026 |
| Tạo ứng dụng | Ứng dụng hay trò chơi | `Ứng dụng` | sản phẩm là công cụ la bàn | - | 26/12/2026 |
| Tạo ứng dụng | Miễn phí hay có tính phí | `Miễn phí` | ADR-0003 | không đổi sang có phí | 26/12/2026 |
| Tạo ứng dụng | Tự động bảo vệ | `Tắt` | app còn phát APK ngoài Play (`tools/build/phat-hanh-apk.sh`) | - | 26/12/2026 |
| Tạo ứng dụng | Tuyên bố và điều khoản | chủ dự án đồng ý trong phiên | `STORE_SUBMISSION.md` mục 2.1 | pháp lý | 26/12/2026 |

Tạo trong đúng tài khoản nhà phát triển đang chứa TsuLich. Quyền cấp cho tài khoản agent: chỉ riêng app này, tối đa 90 ngày, gồm xem thông tin app, phát hành lên kênh thử,
quản lý kênh thử và người thử, trang cửa hàng, nội dung khai báo. Không cấp quản trị, tài chính, phát hành công khai.

## 2. Trang cửa hàng và liên hệ

| Trang / modal | Tên trường (đúng chữ trên trang) | Giá trị | Nguồn (IDENTITY.md / tệp mã / URL) | Giới hạn | Ngày đối chiếu chính sách |
| --- | --- | --- | --- | --- | --- |
| Trang thông tin mặc định | Tên ứng dụng | `La bàn - TsuMIND Compass` | IDENTITY.md | 30 | 26/12/2026 |
| Trang thông tin mặc định | Mô tả ngắn | `Bắc thực chính xác, điểm mốc, bản đồ ngoại tuyến - không quảng cáo` | IDENTITY.md | 80 | 26/12/2026 |
| Trang thông tin mặc định | Mô tả đầy đủ | khối `listing:vi` ở `docs/store/play-listing.md` | `node tools/build/kiem-listing.mjs` | 4000 | 26/12/2026 |
| Trang thông tin mặc định | Biểu tượng ứng dụng | `design/store/play-icon-512.png` | `tools/build/thuong-hieu.mjs` | 512 x 512 | 26/12/2026 |
| Trang thông tin mặc định | Hình ảnh nổi bật | `design/store/play-feature-1024x500.png` | `tools/build/thuong-hieu.mjs` | 1024 x 500 | 26/12/2026 |
| Trang thông tin mặc định | Ảnh chụp màn hình điện thoại | 6 ảnh `design/store/play/vi/light-*.png`, theo thứ tự số | `packages/app_shell/test_store/anh_store_test.dart` | 2-8 ảnh, 320-3840 px | 26/12/2026 |
| Cài đặt cửa hàng | Danh mục | `Công cụ` | IDENTITY.md | - | 26/12/2026 |
| Cài đặt cửa hàng | Thẻ | Bản đồ và chỉ đường, Công cụ, Đo lường | tính năng thật; đã dùng ở mục app cũ | 5 | 26/12/2026 |
| Cài đặt cửa hàng | Địa chỉ email | `contact@tsumind.com` | IDENTITY.md | công khai | 26/12/2026 |
| Cài đặt cửa hàng | Số điện thoại | để trống, trường không bắt buộc | - | - | 26/12/2026 |
| Cài đặt cửa hàng | Trang web | `https://compass.tsumind.com` | IDENTITY.md | - | 26/12/2026 |

Ô "nội dung do AI tạo" của ảnh: ảnh là màn hình app do script của repo chụp, biểu tượng và ảnh nổi bật do script vẽ từ mã, nên không thuộc diện gắn nhãn.

## 3. An toàn dữ liệu

| Trang / modal | Tên trường (đúng chữ trên trang) | Giá trị | Nguồn (IDENTITY.md / tệp mã / URL) | Giới hạn | Ngày đối chiếu chính sách |
| --- | --- | --- | --- | --- | --- |
| An toàn dữ liệu | Có thu thập hoặc chia sẻ loại dữ liệu bắt buộc khai báo | `Có` | `docs/store/data-safety.md` mục 3 | - | 26/12/2026 |
| An toàn dữ liệu | Mọi dữ liệu có được mã hoá khi truyền | `Có` | app chỉ gọi https (`network-egress.json`, `check-network-egress.sh`) | - | 26/12/2026 |
| An toàn dữ liệu | Phương thức tạo tài khoản | `Ứng dụng của tôi không cho phép người dùng tạo tài khoản` | app không có màn đăng nhập | - | 26/12/2026 |
| An toàn dữ liệu | Đăng nhập bằng tài khoản tạo bên ngoài ứng dụng | `Không` | app không có màn đăng nhập | - | 26/12/2026 |
| An toàn dữ liệu | Yêu cầu xoá dữ liệu | `Không`, vì máy chủ không giữ dữ liệu nào để xoá | `workers/ban-do` | - | 26/12/2026 |
| An toàn dữ liệu | Loại dữ liệu | chỉ `Vị trí gần đúng` | `packages/map_feature/lib/src/domain/ban_do.dart` (ô nhỏ nhất mức 14, khoảng 5 km2) | - | 26/12/2026 |
| An toàn dữ liệu > Vị trí gần đúng | Thu thập hay chia sẻ | `Thu thập`; không chia sẻ | Cloudflare là bên xử lý thay mặt TsuMIND | - | 26/12/2026 |
| An toàn dữ liệu > Vị trí gần đúng | Xử lý tạm thời | `Không` | Worker không ghi, nhưng Cloudflare có thể giữ sự kiện bảo mật gồm ô bản đồ (`data-safety.md` mục 3) | - | 26/12/2026 |
| An toàn dữ liệu > Vị trí gần đúng | Bắt buộc hay không bắt buộc | `Người dùng có thể chọn` | la bàn chạy đủ khi không mở tab Bản đồ | - | 26/12/2026 |
| An toàn dữ liệu > Vị trí gần đúng | Mục đích | `Chức năng của ứng dụng` | hiển thị bản đồ | - | 26/12/2026 |

Lý do khai "Có": `data-safety.md` mục 3. Trang cửa hàng sẽ hiện "Vị trí gần đúng" là dữ liệu có thu thập.

## 4. Nội dung ứng dụng

| Trang / modal | Tên trường (đúng chữ trên trang) | Giá trị | Nguồn (IDENTITY.md / tệp mã / URL) | Giới hạn | Ngày đối chiếu chính sách |
| --- | --- | --- | --- | --- | --- |
| Nội dung ứng dụng | Chính sách quyền riêng tư | `https://tsumind.com/privacy/compass` | IDENTITY.md | https, trả 200 | 26/12/2026 |
| Nội dung ứng dụng | Thông tin đăng nhập: có phần nào bị hạn chế | `Không` | app không có tài khoản (`network-egress.json`) | - | 26/12/2026 |
| Nội dung ứng dụng | Quảng cáo | `Không, ứng dụng của tôi không chứa quảng cáo` | `tools/build/build-aab.sh` chặn lớp và quyền quảng cáo | - | 26/12/2026 |
| Nội dung ứng dụng | Mã nhận dạng quảng cáo | `Không` | gói không có quyền `AD_ID`, `build-aab.sh` kiểm | - | 26/12/2026 |
| Mức phân loại nội dung | Loại ứng dụng | `Tất cả các loại ứng dụng khác` | công cụ la bàn | - | 26/12/2026 |
| Mức phân loại nội dung | Bạo lực, tình dục, ngôn từ, chất kích thích, cờ bạc | `Không` cho mọi câu | app không có nội dung loại này | - | 26/12/2026 |
| Mức phân loại nội dung | Người dùng tương tác hoặc trao đổi nội dung | `Không` | chia sẻ điểm mốc đi qua bảng chia sẻ của hệ thống | - | 26/12/2026 |
| Mức phân loại nội dung | Có nội dung trực tuyến không nằm trong gói tải xuống | `Có`, là ô bản đồ; bốn câu phụ về bạo lực, tình dục, ngôn từ, chất cấm đều `Không` | `workers/ban-do`; bản đồ chỉ có nhãn địa danh, đường, nước, đảo | - | 26/12/2026 |
| Mức phân loại nội dung | Chia sẻ vị trí hiện tại với người khác | `Không` | app không tự gửi vị trí cho ai | - | 26/12/2026 |
| Mức phân loại nội dung | Mua hàng kỹ thuật số | `Không` | ADR-0003 | - | 26/12/2026 |
| Đối tượng mục tiêu | Nhóm tuổi | 13-15, 16-17, 18 trở lên | IDENTITY.md | không chọn dưới 13 | 26/12/2026 |
| Đối tượng mục tiêu | Có thể vô tình thu hút trẻ em | `Không` | giao diện công cụ, xem 6 ảnh | - | 26/12/2026 |
| Trang cửa hàng | Khai báo các thành phần do AI tạo (17262077) | `Không gắn nhãn cho các thành phần` | biểu tượng, ảnh nổi bật: script `tools/build/thuong-hieu.mjs` vẽ từ hình vector; 6 ảnh màn hình: `tools/build/anh-store.sh` chụp app thật | - | 26/12/2026 |
| Nội dung ứng dụng | Tư cách người bán và Điều khoản dịch vụ ở cấp ứng dụng | `Có, tư cách người bán của tôi áp dụng cho ứng dụng này`; điều khoản `https://tsumind.com/terms` | IDENTITY.md; `STORE_SUBMISSION.md` mục 2.1 | pháp lý | 26/12/2026 |
| Quyền vị trí | Tính năng cần `ACCESS_FINE_LOCATION` | `Gắn thẻ vị trí (do người dùng thực hiện)`, `Chỉ đường`, `Khác` (toạ độ và độ cao nơi đang đứng, kèm sai số) | `packages/location_feature`, `packages/waypoint_feature` | chỉ hiện sau khi tải gói lên | 26/12/2026 |
| Quyền vị trí | Lý do cần vị trí chính xác | vị trí gần đúng lệch khoảng 1 đến 3 km nên toạ độ, điểm mốc và dẫn đường không dùng được; app vẫn chạy khi chỉ cho vị trí gần đúng; không xin vị trí nền | `ViTriPlugin.kt`, manifest đã gộp | 4000 ký tự | 26/12/2026 |
| Nội dung ứng dụng | Ứng dụng của chính phủ | `Không` | sản phẩm của TsuMIND | - | 26/12/2026 |
| Nội dung ứng dụng | Tính năng tài chính | `Ứng dụng của tôi không cung cấp bất kỳ tính năng tài chính nào` | app không có | - | 26/12/2026 |
| Nội dung ứng dụng | Sức khoẻ | `Ứng dụng của tôi không có bất kỳ tính năng nào liên quan đến sức khoẻ` | app không có | - | 26/12/2026 |

## 5. Quyền trong gói

App xin các quyền dưới đây, đo trên manifest đã gộp của gói (`tools/build/build-aab.sh`). Riêng `ACCESS_FINE_LOCATION` cần tờ khai "Quyền vị trí" (mục 4); tờ này chỉ hiện sau khi tải gói lên.

| Quyền | Dùng cho |
| --- | --- |
| `android.permission.INTERNET` | kiểm bản mới, tải ô bản đồ |
| `android.permission.ACCESS_COARSE_LOCATION` | vị trí gần đúng cho bắc thực, khi đang mở app |
| `android.permission.ACCESS_FINE_LOCATION` | toạ độ, điểm mốc, dẫn đường, khi đang mở app |
| `android.permission.CAMERA` | Camera AR, chỉ hiển thị |
| `android.permission.ACCESS_NETWORK_STATE` | thư viện bản đồ biết có mạng hay không |
| `android.permission.ACCESS_WIFI_STATE` | thư viện bản đồ xem trạng thái kết nối |

## 6. Kênh thử

| Trường | Giá trị |
| --- | --- |
| Thử nghiệm nội bộ | danh sách do chủ dự án chọn; trên Play Console hiện chỉ có danh sách 6 người của bản La bàn trước |
| Thử nghiệm khép kín | ít nhất 12 người tham gia liên tục 14 ngày trước khi xin phát hành công khai |
| Quốc gia | Việt Nam |
| Phản hồi | `contact@tsumind.com` |
| Ghi chú phát hành | cuối tệp `docs/store/play-listing.md` |

## 7. Trang chính sách đã đọc ngày 26/12/2026

Địa chỉ: `support.google.com/googleplay/android-developer/answer/<mã>`.

| Mã | Nội dung dùng cho hồ sơ |
| --- | --- |
| 10787469 | An toàn dữ liệu: xử lý trên máy không phải khai; xử lý tạm thời phải khai trong biểu mẫu |
| 10144311 | phải có chính sách quyền riêng tư ở trang cửa hàng và trong app |
| 9859455 | danh sách trang Nội dung ứng dụng |
| 14151465 | thử kín 12 người, 14 ngày với tài khoản cá nhân |
| 9842756 | app mới có ba khoá ký, phải đăng ký đủ vân tay |
| 11926878 | app mới phải nhắm Android 16 (API 36); app đang nhắm 36 |
| 9866151 | kích thước biểu tượng, ảnh nổi bật, ảnh màn hình |
| 9898842 | tên không biểu tượng cảm xúc, không từ xếp hạng |
| 9888379 | bản Play không tự cập nhật ngoài Play |
| 9867159 | nhóm tuổi có trẻ em kéo theo Chính sách gia đình |
| 13849271, 14738291, 6048248 | tờ khai tài chính, sức khoẻ, mã quảng cáo |
| 17262077 | nhãn nội dung do AI tạo |
