# Đối chiếu Google Play Console - La bàn (giao diện tiếng Việt)

> **26/12/2026 - ADR-0004, ADR-0005 thay các phần sau của tệp này**: mọi bước E1/E2 và tắt, bật chặn chế độ Nhà phát triển (đã bỏ); mục app cũ `com.tsudev.laban` (tạo mục mới `com.tsumind.laban`). Mục 2.4 ghi "không tắt" tự động bảo vệ cũng hết hiệu lực: app mới **tắt**. Khác nhau thì theo `google-play.md`.

Tổng hợp 06/11/2026 từ video giao diện Play Console của người dùng (thư mục ngoài repo, không commit) + mã nguồn `main`.
Mục đích: điền / sửa / kiểm Play Console THEO ĐÚNG THỨ TỰ, không để hai nơi nói khác nhau (nguyên nhân hay bị từ chối).
Tệp chi tiết từng ô: `huong-dan-play-console.md` (Phần A-F) - tệp NÀY là danh sách đối chiếu + thứ tự + chỗ đang lệch.

Quy ước: **[ĐANG LỆCH]** = trạng thái trong video khác điều app / tài liệu khai -> phải sửa trước khi gửi duyệt.
**[GIỮ NGUYÊN]** = đã đúng, đừng đổi. Tên mục / nút ghi đúng chữ Play Console tiếng Việt.

---

> **CẬP NHẬT 24/12/2026 - ADR-0003 (thay Q70 / ADR-0002):** app không bán gì, không nhận tiền. Trên Play Console, chủ dự án làm ba việc:
> 1. Gói thuê bao `pro_thang`, `pro_nam`: ngừng hoạt động từng gói cơ sở, rồi lưu trữ. Sản phẩm một lần `pro_tron_doi`: ngừng hoạt động.
> 2. Bản nháp `com.tsudev.laban.pro` (nếu có): không nộp, xoá nếu Play cho phép.
> 3. Khi tải bản kế tiếp: khai "Mua trong ứng dụng" = Không và bỏ mục Purchase history ở An toàn dữ liệu (`data-safety.md`).

## Rà soát trực tiếp Play Console 21/11/2026 (tsb hồ sơ `play`, chỉ đọc + sửa chỗ sai)

| Mục | Thấy trên Play | Kết quả |
|---|---|---|
| Nội dung ứng dụng | 11/11 khai báo "Đã xử lý", 0 "Cần chú ý" | Khớp mục 2: Quảng cáo = Không; Mã QC = Không; Thông tin đăng nhập = Không hạn chế; Đối tượng 13-15 / 16-17 / 18+; Chính phủ / Tài chính / Sức khoẻ = Không; Quyền riêng tư `compass.tsudev.com/quyen-rieng-tu`; Người bán = Có + điều khoản `tsudev.com/terms` (đúng `STORE_SUBMISSION.md` mục 1) |
| An toàn dữ liệu | Loại dữ liệu + mục đích + chia sẻ Talsec khớp `data-safety.md` mục 3 | **SAI 1 câu**: "Đăng nhập bằng tài khoản tạo ngoài app" = Có (Định danh bên ngoài) -> sửa thành **Không** |
| Trang thông tin (vi; en đã bỏ ở Phase VI1) | Tên 23 ký tự, mô tả ngắn / đầy đủ khớp `play-listing.md`; 6 ảnh điện thoại, icon, ảnh đầu trang | Đổi "không quảng cáo theo dõi" -> "không quảng cáo" (Q69: không có quảng cáo nào) |
| Cài đặt cửa hàng | Ứng dụng > Công cụ; thẻ Bản đồ và chỉ đường / Công cụ / Đo lường; `contact@tsumind.com`; `https://compass.tsudev.com` | Khớp |
| Giá ứng dụng | Miễn phí | Khớp (KHÔNG đổi) |
| Thử nghiệm nội bộ | Đang hoạt động, bản 17 (0.1.0-beta.17) | Cần bản mới `26.11.2101` (versionCode 26112101) cho thử kín |
| Thử nghiệm khép kín - Alpha | Quốc gia Việt Nam; chưa chọn người thử; 0 bản phát hành; 0/12 người | Việc mục 3 (👤: danh sách >= 12 Gmail, gửi xét duyệt) |
| Tổng quan xuất bản | Có thay đổi chưa gửi (trang thông tin, nội dung app, kênh Alpha); nút gửi khoá tới khi xong bước bắt buộc của trang tổng quan | Gửi sau khi kênh thử kín có bản phát hành |

## 0. Trạng thái thấy trong video (06/11/2026)

| Mục | Thấy trong video | Đánh giá |
|---|---|---|
| Danh sách ứng dụng (Trang chủ) | chỉ 1 app `La bàn - TsuDev Compass` (`com.tsudev.laban`), "Thử nghiệm nội bộ" | Đúng, chỉ một app (ADR-0003) |
| Trang tổng quan app | "Bản nháp của ứng dụng", tên tạm `com.tsudev.laban (unreviewed)` | Bình thường tới khi Google duyệt lần đầu |
| Thử nghiệm nội bộ | Đang hoạt động, bản 17 (0.1.0-beta.17) | [GIỮ NGUYÊN] |
| Thử nghiệm khép kín | chưa có bản, "0 người kiểm thử chọn tham gia" | Việc kế tiếp (mục 3) |
| Phát hành công khai | khoá - cần >= 12 người thử kín x 14 ngày | Chờ |
| Được bảo vệ bằng Play | Tự động bảo vệ 1/1, API Tính toàn vẹn 3/7, Cửa hàng 6/7, Play Billing 4/4 - "Mức độ bảo vệ cao" | [GIỮ NGUYÊN] (xem lưu ý mục 2.4) |
| Xác minh nhà phát triển Android | 1 tên gói `com.tsudev.laban` "Đã đăng ký", 3 khoá | [GIỮ NGUYÊN] |
| Người dùng và quyền | 3 người dùng (2 Gmail + service account `la-ban-integrity@...`) | [GIỮ NGUYÊN] |
| Danh sách Email (Nhóm người thử nghiệm) | 1 danh sách "TsuDev Compass noi bo" = 5 địa chỉ | **Thử kín cần >= 12** (mục 3) |
| Kiếm tiền qua Play > Giá ứng dụng (app La bàn) | "Miễn phí" + link "Thay đổi ứng dụng thành có tính phí" | **[GIỮ NGUYÊN] MIỄN PHÍ - TUYỆT ĐỐI KHÔNG bấm link đó** (mục 4.1) |

---

## 1. Thứ tự làm (đừng đảo)

1. **App La bàn - hoàn tất "Nội dung ứng dụng"** (mục 2) -> kiểm từng dòng khớp tài liệu.
2. **App La bàn - Kiếm tiền**: sửa gói thuê bao + tạo sản phẩm một lần (mục 4) - KHÔNG đổi giá app.
3. **App La bàn - Thử nghiệm khép kín** với >= 12 Gmail, làm E0 + E1 rồi "Gửi để xem xét" (mục 3).
5. Chờ Google duyệt -> E2 (bật lại chặn chế độ Nhà phát triển) -> agent làm việc sau duyệt (mục 6).

Mỗi lần đổi một mục trong Play Console: bấm **Lưu** ở góc dưới phải, rồi vào **Tổng quan về việc xuất bản** xem
"Thay đổi chưa xuất bản" - các thay đổi Nội dung ứng dụng / trang thông tin chỉ đến Google khi bấm **Gửi thay đổi để xem xét**.

---

## 2. App La bàn `com.tsudev.laban` - Nội dung ứng dụng (Theo dõi và cải thiện > Chính sách và chương trình > Nội dung ứng dụng)

| Mục Play Console | Trả lời ĐÚNG | Nguồn | Lỗi hay gặp |
|---|---|---|---|
| Chính sách quyền riêng tư | `https://compass.tsudev.com/quyen-rieng-tu` | landing (cập nhật 06/11) | dùng URL en hay trang chủ |
| Quyền truy cập vào ứng dụng (Thông tin đăng nhập) | "Tất cả chức năng đều có thể dùng mà không cần quyền truy cập đặc biệt" + hướng dẫn en | `ghi-chu-reviewer.md` phần đầu | chọn "có hạn chế" |
| Quảng cáo | **Không, ứng dụng của tôi không chứa quảng cáo** | Q69: không quảng cáo - vĩnh viễn (M1b huỷ 19/11/2026) | chọn "Có" - SAI |
| Mã nhận dạng quảng cáo | **Không** dùng | APK không có `AD_ID` | |
| Mức phân loại nội dung (IARC) | Loại: **Tất cả các loại ứng dụng khác**; Không cho mọi câu bạo lực / tình dục / chất kích thích / cờ bạc; tương tác người dùng: **Không**; chia sẻ vị trí hiện tại: **Không**; **mua hàng kỹ thuật số: Có** | `huong-dan-play-console.md` A4 | quên "mua hàng kỹ thuật số" khi đã có gói thuê bao |
| Đối tượng mục tiêu | 13-15, 16-17, 18+ (KHÔNG chọn dưới 13) | A5 | chọn "mọi độ tuổi" -> kéo Chính sách gia đình |
| An toàn dữ liệu | đúng bảng `data-safety.md` mục 3 (Vị trí gần đúng, Mã thiết bị - chia sẻ Talsec, Nhật ký sự cố - tuỳ chọn, **Lịch sử mua hàng**, Chẩn đoán - chia sẻ Talsec); mã hoá khi truyền = Có; yêu cầu xoá = Có | `data-safety.md` | thiếu "Lịch sử mua hàng" trong khi đã có gói thuê bao -> lệch, bị từ chối |
| Ứng dụng của chính phủ | Không | | |
| Tính năng tài chính | "Ứng dụng của tôi không cung cấp tính năng tài chính" | |  |
| Sức khoẻ | Không có tính năng sức khoẻ | | |
| Danh mục + liên hệ (Cài đặt cửa hàng) | Ứng dụng > Công cụ; email `contact@tsumind.com`; web `https://compass.tsudev.com` | `play-listing.md` | dùng website khác domain app (trang "Tài khoản nhà phát triển" đang để website khác - KHÔNG sao, nhưng ô Website của app phải là compass.tsudev.com) |
| Trang thông tin chính | dán `play-listing.md` (chỉ vi-VN), ảnh `design/store/play/vi/light-*.png` (6 ảnh), biểu tượng `design/store/play-icon-512.png`, ảnh nổi bật `design/store/play-feature-1024x500.png` | `play-listing.md` | dán ảnh của app Pro (`design/store/pro/`) vào app miễn phí |

### 2.3 Ghi chú cho người duyệt
Dán đúng bản en ở `ghi-chu-reviewer.md`. Nhãn nút trong ghi chú khớp app: "Agree and start" / "Use offline only".

### 2.4 Được bảo vệ bằng Play - "Tự động bảo vệ" đang BẬT
Chặn cài bản tải ngoài của các bản Play phân phối. KHÔNG ảnh hưởng APK tự ký tải trực tiếp ở `compass.tsudev.com/tai-ve`
(R0) vì APK đó không đi qua Play. Không tắt. Liên kết dự án Cloud Play Integrity giữ nguyên (Worker cần để giải mã token).

---

## 3. Thử nghiệm khép kín (BẮT BUỘC với tài khoản cá nhân trước khi phát hành công khai)

Đường dẫn: **Kiểm thử và phát hành > Thử nghiệm > Thử nghiệm khép kín > Bắt đầu**.

1. **Nhóm người thử nghiệm** (Quản lý tài khoản > Nhóm người thử nghiệm / Danh sách Email): danh sách hiện có 5 địa chỉ ->
   **thêm cho đủ >= 12 Gmail THẬT** (tốt nhất 14-15 để dự phòng người không chọn tham gia).
2. Kênh thử kín: Chọn quốc gia và khu vực = **Việt Nam** (thêm nước khác tuỳ ý); Người thử nghiệm = tick danh sách ở bước 1;
   **URL phản hồi** = `contact@tsumind.com`.
3. **Tạo bản phát hành mới** -> "Thêm từ thư viện" chọn bản ĐÃ có ở nội bộ (beta.17, mã phiên bản 17) hoặc bản mới hơn
   agent build -> Ghi chú phát hành tiếng Việt (`play-listing.md` cuối tệp) -> Tiếp -> Lưu.
4. Trước khi bấm **Gửi để xem xét**: làm **E0** (danh sách kiểm) + **E1** (tắt chặn chế độ Nhà phát triển cho kỳ duyệt) ở
   `huong-dan-play-console.md` Phần E. Báo agent để agent kiểm Worker prod `CHAN_DEV_MODE = "0"` + Remote Config.
5. Gửi link tham gia (trang kênh > "Tham gia trên web") cho người thử; mỗi người phải **chọn tham gia** + **cài** app.
   Trang tổng quan đếm "Hiện có N người kiểm thử chọn tham gia" - cần >= 12 và giữ 14 ngày liên tục.
6. Sau 14 ngày: **Trang tổng quan > Đăng ký phát hành công khai** -> trả lời câu hỏi về đợt thử (Phần D1).

---

## 4. Kiếm tiền qua Play (app La bàn `com.tsudev.laban`)

### 4.1 Giá ứng dụng - **[GIỮ NGUYÊN] Miễn phí**
App La bàn là app MIỄN PHÍ, không bán gì (ADR-0003).
Play cảnh báo: sau khi phát hành không đổi được giữa miễn phí / có phí. **Không bấm "Thay đổi ứng dụng thành có tính phí".**

## 6. Những chỗ dễ mâu thuẫn -> bị từ chối (kiểm lần cuối)

| # | Mâu thuẫn | Cách tránh |
|---|---|---|
| 1 | Trang thông tin La bàn nói "không quảng cáo" nhưng mục Quảng cáo = Có (hoặc ngược lại) | Cả hai "không" - vĩnh viễn (Q69) |
| 2 | Có gói thuê bao nhưng An toàn dữ liệu thiếu "Lịch sử mua hàng" / IARC thiếu "mua hàng kỹ thuật số" | khai đủ ở app La bàn |
| 5 | Đổi app La bàn sang "có tính phí" | không bao giờ |
| 7 | Ghi chú người duyệt nói nút "Agree and start" nhưng app đổi nhãn | đối chiếu ARB trước khi gửi |
| 8 | Gửi duyệt khi chặn chế độ Nhà phát triển còn bật | làm E1 trước, E2 sau duyệt |

---

## 7. Sau khi làm xong - báo agent

Gửi ảnh chụp (hoặc video) các trang: Gói thuê bao và Sản phẩm tính phí một lần (đều đã ngừng hoạt động), Thử nghiệm khép kín (số người
chọn tham gia), Xác minh nhà phát triển Android. Agent sẽ ghi tiến độ.
