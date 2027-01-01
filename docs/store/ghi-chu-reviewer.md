# Ghi chú cho người duyệt (Play Console > App content > App access + ghi chú phát hành nội bộ)

App access: chọn **"All functionality is available without special access"** (không tài khoản, không đăng nhập).
Dán bản en vào ô "Instructions" nếu Play hỏi thêm; bản vi để người dùng đối chiếu.

## en (dán vào Play Console)

No account or login is required. All features work without credentials.

1. On first launch the welcome screen explains where data is kept. Tap "Get started". The app has no account and sends no waypoints or precise coordinates.
2. Location permission (while in use) is requested only when a feature needs it (true north, coordinates, navigation).
   Camera permission is requested only when opening Camera AR from the compass screen; the camera image is displayed
   only and is never captured, stored or sent.
3. Network: the app only checks for a new version and loads map tiles; the tile server sees the approximate area being viewed (declared as Approximate location). No account, no device monitoring.
4. Offline maps: Settings or the Map tab > download a region of Vietnam; the map then works in airplane mode.
5. Privacy controls: Settings > Privacy (export data as JSON, export an error report, erase all data on the device).

Contact during review: contact@tsumind.com

## vi (đối chiếu)

Không cần tài khoản / đăng nhập.
1. Lần mở đầu: màn giới thiệu nói dữ liệu nằm ở đâu, bấm "Bắt đầu". App không có tài khoản, không gửi điểm mốc hay toạ độ chính xác.
2. Quyền vị trí (khi dùng app) chỉ hỏi khi tính năng cần; quyền camera chỉ hỏi khi mở Camera AR, hình chỉ hiển thị.
3. Mạng: chỉ kiểm bản mới và tải ô bản đồ; máy chủ bản đồ thấy vùng gần đúng đang xem (đã khai Vị trí gần đúng); không tài khoản, không giám sát thiết bị.
4. Bản đồ offline: tab Bản đồ > tải vùng; dùng được ở chế độ máy bay.
5. Quyền riêng tư: Cài đặt > Quyền riêng tư.

## Kiểm trước khi gửi duyệt
- [ ] Data Safety điền theo `docs/store/data-safety.md`; Privacy policy URL mở được.
- [ ] Nhãn nút ở mục 1 khớp chuỗi ARB hiện hành (`onboardingStart`).

