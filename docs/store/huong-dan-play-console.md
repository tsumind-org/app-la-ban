# Hướng dẫn điền Google Play Console - La bàn (`com.tsumind.laban`)

Cập nhật 04/11/2026 (bản 2: khoá ký Play, trang Được bảo vệ bằng Play, E0-E2 từng bước) theo ảnh chụp Play Console tiếng Việt của tài khoản cá nhân **TsuMIND** (mã 6673606179625007616,
app 4973918380597875482). Người dùng bấm trong Play Console; agent chuẩn bị AAB và nội dung.
Nguồn nội dung dán: `docs/store/play-listing.md` (listing), `docs/store/data-safety.md` (An toàn dữ liệu),
`docs/store/ghi-chu-reviewer.md` (người duyệt), runbook `docs/runbook/phat-hanh-play.md` (PEPK).

> **06/11/2026: đối chiếu trạng thái thật + thứ tự làm + chỗ đang lệch ở `docs/store/doi-chieu-play-console.md`** (đọc tệp đó TRƯỚC).

Trạng thái lúc chụp: "Hoàn tất bước thiết lập ứng dụng" **2/11** (xong: Chính sách quyền riêng tư, Thông tin đăng nhập).
Thứ tự làm đề xuất: Phần A (9 mục còn lại) -> Phần B (thử nội bộ, làm song song được) -> Phần C (thử kín 12 người x 14 ngày)
-> Phần D (đăng ký + phát hành công khai).

> **Đọc trước:**
> - Giá trị từng trường: `docs/store/google-play.md`. Tệp này chỉ còn là hướng dẫn thao tác; khác nhau thì theo `google-play.md`.
> - Mã gói mới là `com.tsumind.laban` (ADR-0005): **tạo mục app mới**, không dùng lại mục `com.tsudev.laban`. Google sinh ba khoá ký mới: làm theo
>   mục B2 trước khi dựng gói thật.
> - App không còn chặn chế độ Nhà phát triển và không còn giám sát thiết bị, nên máy duyệt của Google vào app bình thường, không cần bước tắt chặn.
> - **Khai báo phải khớp bản AAB.** Mục nào khai "Không" (quảng cáo, mã quảng cáo...) thì AAB không được có SDK / quyền
>    tương ứng (`build-aab.sh` đã kiểm quyền + lớp quảng cáo). Không bao giờ có quảng cáo (Q69).

---

## Phần A - "Hoàn tất bước thiết lập ứng dụng" (Trang tổng quan)

Vào: menu trái **Trang tổng quan** -> khối "Hoàn tất bước thiết lập ứng dụng" -> bấm từng dòng. Mỗi trang xong bấm **Lưu**
(góc dưới phải), rồi mũi tên "<- Trang tổng quan" để quay lại. Dòng xong sẽ bị gạch ngang.

### A1. Chính sách quyền riêng tư
Nhập `https://tsumind.com/privacy/compass` (`IDENTITY.md`). Trang phải trả 200 trước khi lưu.

### A2. Thông tin đăng nhập (trước là "Quyền truy cập vào ứng dụng") - ĐÃ XONG, giữ nguyên
- "Có phần nào trong ứng dụng của bạn bị hạn chế không?" -> **Không** (đúng: không tài khoản, không đăng nhập).

### A3. Quảng cáo (ảnh 03)
- Chọn **"Không, ứng dụng của tôi không chứa quảng cáo"** -> **Lưu**.
- Lý do: AAB không có SDK quảng cáo và sẽ không bao giờ có (Q69, 19/11/2026 - chính sách toàn hệ TsuMIND; M1b AdMob đã
  huỷ). `build-aab.sh` chặn AAB có lớp quảng cáo / quyền `AD_ID`.
- Mục này phải xong trước A5 (ảnh 05 báo "Hoàn thành phần Quảng cáo").

### A4. Mức phân loại nội dung - bảng câu hỏi IARC (ảnh 04)
Bấm **Bắt đầu trả lời bộ câu hỏi**.
1. **Danh mục / Category**
   - Địa chỉ email: `contact@tsumind.com` (IARC gửi chứng nhận phân loại về đây).
   - Chọn loại: **"Tất cả các loại ứng dụng khác"** (All Other App Types - tiện ích, công cụ). KHÔNG chọn Trò chơi /
     Mạng xã hội / Tham chiếu-Tin tức.
   - Tích đồng ý Điều khoản IARC -> **Tiếp theo**.
2. **Bảng câu hỏi** - trả lời **Không** cho mọi câu về: bạo lực, máu, nỗi sợ, nội dung tình dục / khoả thân, ngôn ngữ
   thô tục, chất kích thích (rượu, thuốc lá, ma tuý), cờ bạc / mô phỏng cờ bạc, hài thô, biểu tượng thù ghét / Đức quốc xã.
   Các câu "Thông tin khác / Miscellaneous":

   | Câu hỏi (ý chính) | Trả lời | Lý do |
   |---|---|---|
   | Người dùng có thể tương tác / trao đổi nội dung với nhau trong ứng dụng? | **Không** | không chat, không bình luận; chia sẻ điểm mốc là link gửi qua bảng chia sẻ của hệ thống |
   | Ứng dụng chia sẻ vị trí thực tế HIỆN TẠI của người dùng với người khác? | **Không** | không tự gửi vị trí; người dùng chủ động chia sẻ một điểm mốc qua app khác |
   | Ứng dụng cho phép mua hàng kỹ thuật số? | **Không** | app không bán gì (ADR-0003); đã khai Có trước 24/12/2026 thì sửa lại |
   | Ứng dụng là trình duyệt web / công cụ tìm kiếm? | **Không** | |
   | Ứng dụng chủ yếu là tin tức / giáo dục? | **Không** | |

3. **Lưu** -> **Tiếp theo** -> xem kết quả (dự kiến: IARC 3+, PEGI 3, ESRB Everyone, có thể kèm "Mua hàng trong ứng dụng")
   -> **Gửi**.

### A5. Đối tượng mục tiêu và nội dung (ảnh 05)
Chỉ mở được sau A3.
1. **Nhóm tuổi mục tiêu**: tích **13-15**, **16-17**, **18 trở lên**. KHÔNG tích nhóm dưới 13 (sẽ kéo theo Chính sách
   Gia đình + yêu cầu SDK được chứng nhận cho trẻ em). -> **Tiếp theo**.
2. **"Ứng dụng có thể vô tình thu hút trẻ em không?"** -> **Không** (giao diện công cụ, không nhân vật hoạt hình / trò chơi).
3. Nếu có câu **"Ứng dụng tin tức?"** -> **Không**.
4. **Lưu**.

### A6. An toàn dữ liệu (ảnh 06) - khớp `docs/store/data-safety.md`

Áp dụng khi bản đầu tiên sau `0.1.0-beta.17` thay bản cũ ở MỌI kênh (Play xét theo mọi bản còn hoạt động).

1. "Ứng dụng có thu thập hoặc chia sẻ bất kỳ loại dữ liệu người dùng bắt buộc nào không?" -> **Có**. Mã hoá khi truyền -> **Có**. Yêu cầu xoá -> **Không**.
   Loại dữ liệu: chỉ **Vị trí gần đúng** - thu thập, xử lý tạm thời, không bắt buộc, "Chức năng của ứng dụng", không chia sẻ (`google-play.md` mục 3).
2. Phương thức tạo tài khoản -> **Ứng dụng của tôi không cho phép người dùng tạo tài khoản**; câu phụ -> **Không**.
3. Xem trước phải ghi không chia sẻ dữ liệu với bên thứ ba -> **Lưu**.

### A7. Ứng dụng của chính phủ (ảnh 07)
Chọn **Không** -> **Lưu**.

### A8. Tính năng tài chính (ảnh 08)
Cuộn xuống CUỐI danh sách, tích **"Ứng dụng của tôi không cung cấp bất kỳ tính năng tài chính nào"** (không tích ô nào
ở Ngân hàng / Thanh toán / Tiền mã hoá...) -> **Tiếp theo** -> **Lưu**.

### A9. Sức khoẻ (ảnh 09)
Cuộn xuống cuối, tích **"Ứng dụng của tôi không có bất kỳ tính năng nào liên quan đến sức khoẻ"** -> **Tiếp theo** ->
**Lưu**. (Không tích "Hoạt động và thể dục" - la bàn không theo dõi vận động.)

### A10. Chọn danh mục ứng dụng và cung cấp thông tin liên hệ = "Cài đặt cửa hàng" (ảnh 10)
Menu **Tăng số lượng người dùng > Sự hiện diện trên Cửa hàng > Cài đặt cửa hàng**.
1. Khối **Danh mục ứng dụng** -> **Chỉnh sửa**:
   - Ứng dụng hay trò chơi: **Ứng dụng** (đã có).
   - Loại / danh mục: **Công cụ** (Tools) - khớp `play-listing.md`.
   - Thẻ -> **Quản lý thẻ**: **Bản đồ và chỉ đường**, **Công cụ**, **Đo lường** -> **Áp dụng** -> **Lưu**.
2. Khối **Thông tin liên hệ** -> **Chỉnh sửa**:
   - Địa chỉ email: `contact@tsumind.com` (bắt buộc, hiển thị công khai - phải nhận được thư).
   - Số điện thoại: để trống (không bắt buộc, tránh lộ số cá nhân).
   - Trang web: `https://compass.tsumind.com`
   - **Lưu**.
3. (Nếu có mục **Thông tin bên ngoài / Tiếp thị**) để mặc định.

### A11. Thiết lập trang thông tin trên Cửa hàng Play (ảnh 11)
Menu **Tăng số lượng người dùng > Sự hiện diện trên Cửa hàng > Trang thông tin trên Cửa hàng Play > Trang thông tin mặc định**.
1. Ngôn ngữ: **Mặc định - Tiếng Việt - vi** (giữ). Khối "Nhập bản dịch bằng AI" -> **Đóng** (dùng bản dịch tay ở bước 4).
2. **Thành phần văn bản phổ biến** - chép từ `docs/store/play-listing.md` khối `listing:vi`:
   - Tên ứng dụng: `La bàn - TsuMIND Compass` (23/30 ký tự).
   - Mô tả ngắn: dòng dưới "### Mô tả ngắn" (<= 80).
   - Mô tả đầy đủ: toàn bộ khối dưới "### Mô tả đầy đủ" (<= 4000; `node tools/build/kiem-listing.mjs` đã kiểm).
3. **Thành phần đồ hoạ**:
   - Biểu tượng ứng dụng 512 x 512: `design/store/play-icon-512.png`.
   - Hình ảnh nổi bật 1024 x 500: `design/store/play-feature-1024x500.png`.
   - Ảnh chụp màn hình điện thoại: `design/store/play/vi/light-1-la-ban.png` ... `light-6-rieng-tu.png` (đúng thứ tự số).
   - Máy tính bảng 7 / 10 inch, Chromebook, video YouTube: để trống (không bắt buộc).
   - Ảnh từ WSL: mở `\\wsl.localhost\Ubuntu\home\devtsuitstmy\projects\app-la-ban\design\store` trong hộp chọn tệp Windows.
4. **Bản dịch**: không thêm. Nếu còn bản **en-US** thì **Quản lý bản dịch** -> xoá (chỉ tiếng Việt).
5. **Lưu** (hoặc **Lưu dưới dạng bản nháp** nếu chưa đủ ảnh). Bước 2 "Bài đánh giá" bỏ qua.

Kiểm lần cuối mô tả: không chữ "tốt nhất / số 1 / miễn phí" trong tên, không emoji trong tên, không nhắc tên ứng dụng khác.

### A12. Các trang khác trong **Theo dõi và cải thiện > Chính sách và chương trình > Nội dung ứng dụng**
Không nằm trong 11 dòng nhưng Play có thể yêu cầu - mở trang **Nội dung ứng dụng**, tab "Việc cần làm":
| Trang | Trả lời |
|---|---|
| **Mã nhận dạng quảng cáo** (Advertising ID) | "Ứng dụng có sử dụng mã nhận dạng quảng cáo không?" -> **Không** (AAB không có quyền `AD_ID`) - vĩnh viễn (Q69) |
| Quyền truy cập ảnh và video / Dịch vụ trên nền trước / Vị trí ở chế độ nền | Không áp dụng - app không xin các quyền này. Nếu Play hỏi -> báo agent kiểm lại AAB |
| Ứng dụng VPN, Chính sách Gia đình, Tin tức | Không |

---

## Phần B - Thử nghiệm nội bộ (ảnh `thu-nghiem-noi-bo`, làm được ngay, không cần xong Phần A)

Menu **Kiểm thử và phát hành > Kiểm thử > Thử nghiệm nội bộ**. Tối đa 100 người, không qua duyệt, có sau vài phút.

### B1. Nhân viên kiểm thử (ảnh `..._nhan-vien-kiem-thu`)
1. Tab **Nhân viên kiểm thử** -> **Tạo danh sách email**.
2. Tên danh sách: `TsuMIND noi bo`. Thêm email (Gmail đăng nhập Play trên M32 + email của bạn), mỗi dòng một email hoặc
   cách dấu phẩy -> **Lưu thay đổi**.
3. **Phản hồi**: URL hoặc email -> `contact@tsumind.com`. -> **Lưu** (góc dưới phải).
4. Kéo xuống "Cách người thử nghiệm tham gia" -> **Sao chép đường liên kết** (dạng
   `https://play.google.com/apps/internaltest/...`) - mở trên M32 sau B3.

### B2. Khoá ký ứng dụng của mục app mới (ADR-0005)
> Đã xong 26/12/2026: Google sinh ba khoá ngay lúc tạo app, đã khai ở `flavor.dart` và `assetlinks.json`. Bỏ qua gói `--goi-dau`; các bước dưới chỉ để tham khảo.

Google sinh khoá ký riêng cho `com.tsumind.laban` sau khi nhận gói đầu tiên, khác khoá của mục app cũ. App tự kiểm chữ ký nên phải biết khoá này trước
khi tới tay người thử. Làm đúng thứ tự:
1. Agent dựng gói đầu trên máy có khoá upload: `./tools/build/build-aab.sh --goi-dau` (tệp có đuôi `_CHI-DE-LAY-KHOA`).
2. Chủ dự án tải tệp đó lên ở **Thử nghiệm nội bộ > Tạo bản phát hành mới**, bấm **Lưu dưới dạng bản nháp**. KHÔNG bấm phát hành.
3. Mở **Được bảo vệ bằng Play** -> **Dịch vụ bảo vệ của Cửa hàng Play** -> **Ký ứng dụng Play** -> **Quản lý**, tới khối **Khoá ký ứng dụng**, chép
   **mọi** vân tay **SHA-256** ở khối đó gửi agent. App mới có **ba** khoá: hai cho máy Android 17 trở lên, một cho máy đời cũ. Không lấy vân tay của khoá
   tải lên. Vân tay là thông tin công khai, gửi qua chat được. Số vân tay khác ba thì chụp màn hình gửi agent. Chưa thấy vân tay thì dừng và báo agent, KHÔNG bấm phát hành.
4. Agent điền đủ ba khoá vào `chungChiPlay` ở `packages/app_shell/lib/src/flavor.dart` và `assetlinks.json`, triển khai website, tăng số bản rồi dựng gói
   thật bằng `./tools/build/build-aab.sh`.
5. Chủ dự án bỏ bản nháp, tải gói thật lên theo B3.

Bản APK tải trực tiếp và bản Play không cập nhật đè lên nhau (khác chữ ký): chuyển kênh thì xuất tệp điểm mốc trước rồi mới gỡ.

### B2b. Trang "Được bảo vệ bằng Play" (biểu tượng khiên, URL `.../app/<id>/protect-with-play`)
| Khối | Trạng thái 04/11 | Làm gì |
|---|---|---|
| Tự động bảo vệ (1/1) | Mặc định bật | **Tắt.** App còn phát APK ngoài Play; chủ dự án chốt 26/12/2026 (phiếu BG-0037). |
| API Tính toàn vẹn của Play | Không dùng | Bỏ qua: app không còn kiểm thiết bị (ADR-0004). |
| Dịch vụ bảo vệ của Cửa hàng Play (6/7) | Gần đủ | Mục còn thiếu thường là "Gói giải mã mã nguồn bị làm rối / ký hiệu gỡ lỗi" - không bắt buộc (cảnh báo vàng). |

### B3. Tạo bản phát hành nội bộ
1. Tab **Nhân viên kiểm thử** -> tích chọn danh sách tạo ở B1 -> **Lưu** (làm sau B2 để gói lấy khoá không tới tay ai).
   Rồi **Tạo bản phát hành mới** -> **Tải lên** -> chọn tệp AAB agent gửi (không có đuôi `_CHI-DE-LAY-KHOA`).
2. Tên bản phát hành: để mặc định.
3. Ghi chú phát hành - dán nguyên khối:
   ```
   <vi-VN>
   Bản thử nội bộ đầu tiên trên Google Play: la bàn bắc thực, điểm mốc, bản đồ ngoại tuyến, Camera AR, trợ năng.
   </vi-VN>
   ```
4. **Tiếp theo** -> trang xem lại: cảnh báo vàng (vd thiếu tệp gỡ rối mã gốc / deobfuscation) chấp nhận được; lỗi đỏ ->
   chụp gửi agent. -> **Lưu và xuất bản** (hoặc **Lưu** rồi **Tổng quan về việc xuất bản > Gửi thay đổi**).
5. Trên M32 (đăng nhập Gmail có trong danh sách): mở link B1.4 -> **Chấp nhận / Become a tester** -> **Tải xuống trên Google
   Play** -> cài.
6. So dung lượng tải với `kich-thuoc.txt`.

---

## Phần C - Thử nghiệm khép kín (ảnh `thu-nghiem-khep-kin`) - BẮT BUỘC với tài khoản cá nhân

Mở được khi Phần A xong 11/11. Điều kiện để xin phát hành công khai (ảnh `phat-hanh-cong-khai`): **>= 12 người thử chọn
tham gia, liên tục >= 14 ngày**. Nên mời 15-20 người để dư khi có người rời.

### C1. Chọn quốc gia và khu vực
**Kiểm thử > Thử nghiệm khép kín > Kênh "Alpha" (Closed testing) > Quản lý kênh > Quốc gia / khu vực** -> **Thêm quốc gia /
khu vực** -> **Việt Nam** (thêm nước khác nếu người thử ở nước ngoài) -> **Lưu**.

### C2. Chọn người thử nghiệm
- Tab **Người kiểm thử** -> **Tạo danh sách email** `TsuMIND thu kin` -> dán >= 12 Gmail (người dùng gom) -> **Lưu**; hoặc dùng
  một Google Group (`...@googlegroups.com`) để người thử tự vào.
- Email phản hồi: `contact@tsumind.com` -> **Lưu** -> sao chép link tham gia gửi cho từng người.
- Mỗi người PHẢI: mở link bằng đúng Gmail đó -> **Trở thành người thử nghiệm** -> cài từ Play -> giữ app cài suốt 14 ngày,
  mở vài lần / tuần (Play đếm "người đã chọn tham gia"; số này hiện ở mục C trên Trang tổng quan).

### C3. Tạo và gửi bản phát hành
1. **Tạo bản phát hành mới** -> **Thêm từ thư viện** chọn AAB đã tải ở B3, số bản cao nhất (thư viện còn cả gói lấy khoá) (hoặc **Thăng cấp bản phát hành** từ Thử nội bộ).
2. Ghi chú phát hành tiếng Việt (như B3, đổi chữ "nội bộ" -> "thử kín").
3. Trước khi gửi: đi hết danh sách kiểm ở Phần E.
4. **Tiếp theo** -> **Lưu** -> **Tổng quan về việc xuất bản** -> **Gửi N thay đổi để xem xét**. Duyệt lần đầu thường 1-7 ngày.
5. Có bản bị từ chối -> email + **Trung tâm chính sách**: chụp gửi agent, KHÔNG gửi lại khi chưa sửa.
6. Ngày đủ 12 người ghi vào `AGENTS_LOG.md` (agent) - mốc 14 ngày tính từ đó.

---

## Phần D - Phát hành công khai (ảnh `phat-hanh-cong-khai`)

### D1. Đăng ký phát hành công khai (sau >= 14 ngày thử kín, >= 12 người)
Trang tổng quan -> **Đăng ký phát hành công khai** (nút sáng khi đủ 3 điều kiện). Câu trả lời gợi ý (tiếng Việt, cụ thể,
không bịa số liệu - điền số thật lúc đó):
- **Bạn tuyển người thử thế nào?** Người quen, đồng nghiệp và người dùng bản beta APK trên compass.tsumind.com; đủ máy
  Samsung / Xiaomi / Oppo, Android 8-14, có máy không có từ kế.
- **Người thử dùng những tính năng nào?** La bàn bắc thực + hiệu chuẩn, điểm mốc + dẫn đường, bản đồ ngoại tuyến, Camera AR,
  chia sẻ điểm bằng link / QR, chế độ sáng / tối, TalkBack.
- **Phản hồi nhận được và bạn đã thay đổi gì?** Liệt kê thật (vd nhãn nút bản đồ khó đọc -> viền chữ; độ tin cậy nhảy ->
  ô cố định; máy thiếu từ kế -> chuỗi nguồn hướng GPS / Mặt Trời). Agent tổng hợp từ `AGENTS_LOG.md` + SOC.
- **Ai là đối tượng, giá trị gì?** Người đi rừng / biển / làm việc ngoài trời, cần la bàn chính xác, chạy ngoại tuyến, không
  quảng cáo theo dõi.
- **Ứng dụng đã sẵn sàng thế nào?** Tỷ lệ không sự cố (Android vitals), kiểm thử bảo mật R3, chính sách quyền riêng tư vi / en.
Google trả lời trong ~7 ngày. Bị từ chối -> kéo dài thử kín thêm rồi đăng ký lại.

### D2. Bản phát hành công khai (R4 - sau Release Gate)
1. **Kiểm thử và phát hành > Phát hành công khai > Quốc gia / khu vực**: Việt Nam (+ nước khác nếu muốn) -> **Lưu**.
2. **Tạo bản phát hành mới** -> AAB R4 (versionCode mới, agent build) -> ghi chú tiếng Việt.
3. **Phát hành theo giai đoạn**: 20 % -> theo dõi Android vitals 2-3 ngày -> 50 % -> 100 %.
4. **Tổng quan về việc xuất bản** -> bật **Quản lý việc xuất bản** (để tự bấm xuất bản sau khi duyệt) ->
   **Gửi để xem xét**.
5. Duyệt xong: agent đổi nút "Google Play - sắp có" ở `/tai-ve` thành link Play.

---

## Phần E - Danh sách kiểm trước MỖI lần bấm "Gửi để xem xét"

1. **Trang tổng quan**: "Hoàn tất bước thiết lập ứng dụng" đủ 11/11 (Phần A).
2. **Tổng quan về việc xuất bản**: không còn lỗi đỏ; cảnh báo vàng đọc hết.
3. **Chính sách quyền riêng tư** mở được: `https://tsumind.com/privacy/compass`.
4. **Bản AAB** là bản mới nhất agent dựng (versionCode cao hơn mọi bản đã tải), đã có vân tay khoá ký của mục app mới.
5. **An toàn dữ liệu (A6)** và **Quảng cáo (A3)** khớp bản AAB: không quảng cáo, không mua trong ứng dụng, theo `docs/store/data-safety.md`.
6. **Thông tin đăng nhập (A2)**: không cần đăng nhập.
7. **Ghi chú cho người duyệt**: dán từ `docs/store/ghi-chu-reviewer.md`.
8. Gửi, rồi báo agent ngày giờ gửi.

Giữ **báo cáo trước khi ra mắt** BẬT: báo cáo có ảnh từng màn, giúp thấy lỗi trước người duyệt.

---

## Phụ lục - đối chiếu ảnh chụp (`ky-ung-dung-la-ban/`, thư mục cục bộ, không commit)

| Ảnh | Mục |
|---|---|
| `Google Play Console.png` | Trang tổng quan, khối thử kín + phát hành công khai -> C, D |
| `hoan-tat-cac-buoc-thiet-lap/00` | danh sách 11 việc -> A |
| `02.thong-tin-dang-nhap` | A2 |
| `03.quang-cao` | A3 |
| `04.muc-phan-loai-noi-dung` | A4 |
| `05.noi-dung-va-doi-tuong-muc-tieu` | A5 |
| `06.an-toan-du-lieu` | A6 |
| `07.ung-dung-cua-chinh-phu` | A7 |
| `08.tinh-nang-tai-chinh` | A8 |
| `09.ung-dung-suc-khoe` | A9 |
| `10.cai-dat-cua-hang` | A10 |
| `11.trang-thong-tin-mac-dinh...` | A11 |
| `thu-nghiem-noi-bo/*` | B |
| `thu-nghiem-khep-kin/00` | C |
| `phat-hanh-cong-khai/*` | D |
