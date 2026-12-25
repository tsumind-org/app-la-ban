# Mô hình đe doạ - La bàn

> Cập nhật 26/12/2026 (ADR-0004). Yêu cầu chi tiết và mã yêu cầu: `docs/ke-hoach/KE_HOACH_BAO_MAT_CHONG_XAM_NHAP.md`.
> Repo công khai: lỗ hổng chưa vá không ghi ở đây, báo theo `SECURITY.md`.

## 1. Tài sản

| Tài sản | Mức | Nơi giữ |
| --- | --- | --- |
| Điểm mốc, ghi chú, ảnh, vị trí đã lưu | D3 | CSDL SQLCipher trên máy; khoá bọc bằng kho khoá của hệ điều hành |
| Tín hiệu an toàn thiết bị và sự cố do bản 0.1.0-beta.17 trở về trước đã gửi; khiếu nại | D2 | Máy chủ (Cloudflare D1), có dọn định kỳ |
| Phiên và quyền của người quản trị | D2 | Cloudflare Access và khoá truy cập (passkey) |
| Khoá ký app, khoá ký cấu hình | D3 | Ngoài repo; chỉ chủ dự án giữ khoá ký app |

App không gửi dữ liệu người dùng lên máy chủ (ADR-0004). Các dòng máy chủ còn ở đây tới khi dừng máy chủ giám sát.

## 2. Đường tấn công và rào chắn

| Đường tấn công | Rào chắn | Kiểm ở đâu |
| --- | --- | --- |
| Lấy dữ liệu từ máy bị mất hoặc từ bản sao lưu | CSDL mã hoá; `allowBackup="false"` và luật loại trừ khi chuyển máy | `packages/storage/test` |
| Nghe lén, đứng giữa | Không cho kết nối không mã hoá (`usesCleartextTraffic="false"`); website có HSTS | `AndroidManifest.xml`, xem khi duyệt PR |
| Bản cài giả hoặc cũ | App tự kiểm chữ ký gói tại máy; bản kê phiên bản có chữ ký; màn khoá chỉ có hai nút | `packages/app_shell/test/cong_cap_nhat_test.dart` |
| Gọi API dồn dập, dữ liệu xấu | Giới hạn tốc độ theo IP và tuyến; kiểm dữ liệu bằng zod; lỗi trả về không lộ chi tiết | `workers/api/test` |
| Chiếm trang quản trị | Cloudflare Access, vai trò, passkey, nhật ký chỉ thêm | `workers/api/test/admin*.test.ts` |
| Chèn mã vào website | CSP chặt, chỉ nới cho Turnstile ở trang khiếu nại; không tải thư viện ngoài | `workers/api/test/edge-web.test.ts` |
| Phụ thuộc bị cài mã độc | Lockfile, action ghim SHA, `npm audit`, Dependabot, quét lộ bí mật | `.github/workflows/ci.yml` |
| Nút mở trang ngoài bị lợi dụng | Danh sách địa chỉ được mở; hộp xác nhận làm ở Phase MN1 | `packages/settings_feature` |

## 3. Rủi ro chấp nhận

- **Máy đã root hoặc bị chiếm hoàn toàn**: không bảo vệ được dữ liệu khi app đang mở.
- **Bản bị sửa mã**: kiểm chữ ký tại máy chỉ chặn người thường; người có chuyên môn vẫn gỡ được. App không giữ bí mật nào dựa vào nó.
- **Tải ô bản đồ**: máy chủ thấy địa chỉ IP và vùng bản đồ được xem. Chờ chốt nguồn bản đồ ở Phase NB1.

## 4. Cảnh báo OpenSSF Scorecard còn mở

| Cảnh báo | Lý do | Xử lý |
| --- | --- | --- |
| Branch-Protection | `main` đòi PR và cấm ghi đè, cấm xoá; Scorecard còn đòi nhiều người duyệt | Để mở, theo ADR-0011 của bộ quy ước |
| Code-Review | Dự án một người; PR được rà bằng agent độc lập, Scorecard không tính là người duyệt khác | Để mở |
| Maintained | Repo tạo ngày 28/10/2026; Scorecard chỉ tính repo từ 90 ngày tuổi | Tự hết sau 26/01/2027 |
| Fuzzing | Chưa có đích fuzz mà Scorecard nhận ra | Xét cho phần đọc tệp GPX, KML và liên kết chia sẻ |
| CII-Best-Practices | Chưa đăng ký huy hiệu | Xét sau khi có bản phát hành công khai đầu tiên |
