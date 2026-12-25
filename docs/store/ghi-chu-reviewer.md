# Ghi chú cho người duyệt (Play Console > App content > App access + ghi chú phát hành nội bộ)

App access: chọn **"All functionality is available without special access"** (không tài khoản, không đăng nhập).
Dán bản en vào ô "Instructions" nếu Play hỏi thêm; bản vi để người dùng đối chiếu.

## en (dán vào Play Console)

No account or login is required. All features work without credentials.

1. On first launch the welcome screen explains where data is kept. Tap "Get started". The app sends no user data.
2. Location permission (while in use) is requested only when a feature needs it (true north, coordinates, navigation).
   Camera permission is requested only when opening Camera AR from the compass screen; the camera image is displayed
   only and is never captured, stored or sent.
3. Network: the app only checks for a new version and loads map tiles. No account, no device monitoring.
   The production build asks the user to turn off Developer options / USB debugging before use.
4. Offline maps: Settings or the Map tab > download a region of Vietnam; the map then works in airplane mode.
5. Privacy controls: Settings > Privacy (export data as JSON, export an error report, erase all data on the device).

Contact during review: contact@tsumind.com

## vi (đối chiếu)

Không cần tài khoản / đăng nhập.
1. Lần mở đầu: màn giới thiệu nói dữ liệu nằm ở đâu, bấm "Bắt đầu". App không gửi dữ liệu người dùng.
2. Quyền vị trí (khi dùng app) chỉ hỏi khi tính năng cần; quyền camera chỉ hỏi khi mở Camera AR, hình chỉ hiển thị.
3. Mạng: chỉ kiểm bản mới và tải ô bản đồ; không tài khoản, không giám sát thiết bị. Bản prod yêu cầu tắt Tuỳ chọn nhà phát triển.
4. Bản đồ offline: tab Bản đồ > tải vùng; dùng được ở chế độ máy bay.
5. Quyền riêng tư: Cài đặt > Quyền riêng tư.

## Kiểm trước khi gửi duyệt
- [ ] Đã chốt cách xử lý màn chặn Nhà phát triển khi Google duyệt (Phase Play Console, `docs/PLAN.md`).
- [ ] Data Safety điền theo `docs/store/data-safety.md`; Privacy policy URL mở được (vi + en).
- [ ] Nhãn nút ở mục 1 khớp chuỗi ARB hiện hành (`onboardingStart`).

