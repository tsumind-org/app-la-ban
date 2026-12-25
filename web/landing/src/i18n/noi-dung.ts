// Toàn bộ chữ của landing, chỉ tiếng Việt (ADR-0021 của bộ quy ước).

export type TrangId = 'chu' | 'tai' | 'huong' | 'rieng' | 'khoan' | 'khieu' | 'loHong';

/** Đường dẫn từng trang - nguồn duy nhất cho nav, sitemap. */
export const DUONG_DAN: Record<TrangId, string> = {
  chu: '/',
  tai: '/download/',
  huong: '/docs/',
  rieng: '/privacy/',
  khoan: '/terms/',
  khieu: '/appeal/',
  loHong: '/security/',
};

type Muc = { tieuDe: string; noiDung: string };
type Icon = 'la-ban-hoa-gio' | 'bac-thuc' | 'hieu-chuan-so-8' | 'thuoc-thuy' | 'ghim-gps' | 'diem-moc' | 'ban-do' | 'camera-ar' | 'khien' | 'chia-se-qr' | 'mat-la-ban-3d' | 'cai-dat';

export type NoiDung = {
  boQua: string;
  nav: { tinhNang: string; baoMat: string; huongDan: string; taiVe: string; menu: string };
  chan: { banQuyen: string; lienHe: string; giayPhepFont: string; trangThai: string; giaoDien: string; sang: string; toi: string; heThong: string };
  trang: Record<TrangId, { tieuDe: string; moTa: string }>;
  chu: {
    nhan: string;
    tieuDe: string;
    tieuDeNhan: string;
    moTa: string;
    nutApk: string;
    nutPlay: string;
    ghiChuBeta: string;
    soLieu: { so: string; nhan: string }[];
    soLieuNhan: string;
    tinhNangTieuDe: string;
    tinhNangMoTa: string;
    tinhNang: (Muc & { icon: Icon; sapCo?: boolean })[];
    sapCo: string;
    chinhXacTieuDe: string;
    chinhXacMoTa: string;
    chinhXac: Muc[];
    baoMatTieuDe: string;
    baoMatMoTa: string;
    baoMat: (Muc & { icon: Icon })[];
    loTrinhTieuDe: string;
    loTrinh: { moc: string; tieuDe: string; noiDung: string; trangThai: 'xong' | 'dang' | 'sau' }[];
    trangThaiLoTrinh: Record<'xong' | 'dang' | 'sau', string>;
    hoiDapTieuDe: string;
    hoiDap: Muc[];
    cuoiTieuDe: string;
    cuoiMoTa: string;
  };
  tai: {
    tieuDe: string;
    moTa: string;
    phienBan: string;
    ngay: string;
    yeuCau: string;
    dungLuong: string;
    banArm64: string;
    banArm64MoTa: string;
    banArmv7: string;
    banArmv7MoTa: string;
    banUniversal: string;
    banUniversalMoTa: string;
    nutTai: string;
    sha: string;
    chungChi: string;
    quetQr: string;
    chuaCo: string;
    trongAppTieuDe: string;
    trongAppMoTa: string;
    moChrome: string;
    caiTieuDe: string;
    buocCai: Muc[];
    kiemTieuDe: string;
    kiemMoTa: string;
    canhBao: string;
    nenTangKhac: Muc[];
  };
  huong: { tieuDe: string; moTa: string; muc: (Muc & { icon: Icon; buoc?: string[] })[] };
  rieng: { capNhat: string; moTa: string; muc: Muc[] };
  khoan: { capNhat: string; moTa: string; muc: Muc[] };
  loHong: { capNhat: string; moTa: string; muc: Muc[] };
  khieu: {
    moTa: string;
    buoc: Muc[];
    nutEmail: string;
    chuDeEmail: string;
    thanEmail: string;
    luuY: string;
    /** S7c1: form gửi thẳng (Turnstile). */
    form: {
      tieuDe: string;
      ref: string;
      refGoiY: string;
      noiDung: string;
      noiDungGoiY: string;
      lienHe: string;
      lienHeGoiY: string;
      gui: string;
      dangGui: string;
      xong: string;
      canJs: string;
      hoacEmail: string;
      loi: Record<'ref-loi' | 'ref-khong-thay' | 'da-co-khieu-nai' | 'turnstile' | 'qua-nhieu' | 'du-lieu' | 'chung' | 'chua-xac-minh', string>;
    };
  };
  loi404: { tieuDe: string; moTa: string; veTrangChu: string };
  /** Trang link chia sẻ điểm /w/<token>. {m}: số mét đã định dạng. */
  diem: {
    tieuDe: string;
    moTa: string;
    dangDoc: string;
    toaDo: string;
    caoDo: string;
    ghiChu: string;
    hetHan: string;
    khongTinCay: string;
    moApp: string;
    taiApp: string;
    banDo: string;
    loiHong: string;
    loiHetHan: string;
    loiMoiHon: string;
    canJs: string;
  };
};

const vi: NoiDung = {
  boQua: 'Bỏ qua tới nội dung',
  nav: { tinhNang: 'Tính năng', baoMat: 'Bảo mật', huongDan: 'Hướng dẫn', taiVe: 'Tải về', menu: 'Mở menu' },
  chan: { banQuyen: '© 2026 TsuMIND. Bảo lưu mọi quyền.', lienHe: 'Liên hệ', giayPhepFont: 'Phông Be Vietnam Pro (OFL)', trangThai: 'Trạng thái dịch vụ', giaoDien: 'Giao diện', sang: 'Sáng', toi: 'Tối', heThong: 'Hệ thống' },
  trang: {
    chu: { tieuDe: 'La bàn - La bàn thông minh, chính xác, riêng tư', moTa: 'La bàn thông minh cho Android: bắc thực theo mô hình từ trường WMM, hiệu chuẩn hướng dẫn, toạ độ, độ cao, thước thuỷ - không quảng cáo, dữ liệu mã hoá trên máy.' },
    tai: { tieuDe: 'Tải La bàn cho Android - bản thử nghiệm', moTa: 'Tải tệp APK La bàn bản thử nghiệm cho Android, kèm mã SHA-256 để kiểm toàn vẹn và hướng dẫn cài đặt từng bước.' },
    huong: { tieuDe: 'Hướng dẫn sử dụng và hiệu chuẩn - La bàn', moTa: 'Cách hiệu chuẩn la bàn hình số 8, phân biệt bắc từ và bắc thực, tránh nhiễu từ và cấp quyền vị trí đúng cách.' },
    rieng: { tieuDe: 'Chính sách quyền riêng tư - La bàn', moTa: 'La bàn thu thập gì, vì sao, lưu bao lâu và quyền của bạn theo Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15) và Nghị định 356/2025/NĐ-CP.' },
    khoan: { tieuDe: 'Điều khoản sử dụng - La bàn', moTa: 'Điều khoản sử dụng ứng dụng La bàn và bản thử nghiệm.' },
    khieu: { tieuDe: 'Khiếu nại hạn chế tài khoản / thiết bị - La bàn', moTa: 'Gửi khiếu nại khi ứng dụng La bàn báo thiết bị bị hạn chế, kèm mã tham chiếu REF.' },
    loHong: { tieuDe: 'Báo cáo lỗ hổng bảo mật - La bàn', moTa: 'Cách báo cáo lỗ hổng bảo mật của ứng dụng, API và trang web La bàn một cách có trách nhiệm.' },
  },
  chu: {
    nhan: 'Android · bản thử nghiệm',
    tieuDe: 'La bàn chính xác,',
    tieuDeNhan: 'riêng tư tuyệt đối.',
    moTa: 'Bắc thực tính bằng mô hình từ trường thế giới WMM, hợp nhất cảm biến mượt 60 khung hình mỗi giây, hoạt động ngoại tuyến. Dữ liệu của bạn được mã hoá ngay trên máy.',
    nutApk: 'Tải APK cho Android',
    nutPlay: 'Google Play - sắp có',
    ghiChuBeta: 'Bản thử nghiệm đang hoàn thiện từng tính năng. Cảm ơn bạn đã dùng thử và góp ý.',
    soLieuNhan: 'Mặt la bàn và số liệu chính',
    soLieu: [
      { so: '±0,5°', nhan: 'mục tiêu sai số sau hiệu chuẩn' },
      { so: '60 FPS', nhan: 'mặt la bàn mượt, tiết kiệm pin' },
      { so: '0', nhan: 'quảng cáo - không bao giờ' },
      { so: '4', nhan: 'hệ toạ độ: DD, DMS, UTM, MGRS' },
    ],
    tinhNangTieuDe: 'Mọi thứ bạn cần để định hướng',
    tinhNangMoTa: 'Thiết kế cho đi rừng, đi biển, đo hướng nhà và làm việc ngoài trời - rõ ràng dưới nắng, dễ dùng bằng một tay.',
    tinhNang: [
      { icon: 'la-ban-hoa-gio', tieuDe: 'Mặt la bàn trực quan', noiDung: 'Hoa gió, độ, 16 hướng, chế độ sáng / tối và chữ lớn cho người khó nhìn.' },
      { icon: 'bac-thuc', tieuDe: 'Bắc thực và bắc từ', noiDung: 'Tự hiệu chỉnh độ lệch từ theo vị trí bằng mô hình WMM chạy ngoại tuyến.' },
      { icon: 'hieu-chuan-so-8', tieuDe: 'Hiệu chuẩn có hướng dẫn', noiDung: 'Báo độ tin cậy cảm biến và hướng dẫn vẽ hình số 8 khi cần.' },
      { icon: 'ghim-gps', tieuDe: 'Toạ độ và độ cao', noiDung: 'DD, DMS, UTM, MGRS; độ cao GPS kết hợp khí áp; tốc độ và độ chính xác.' },
      { icon: 'thuoc-thuy', tieuDe: 'Thước thuỷ', noiDung: 'Kiểm mặt phẳng ngang hai trục với độ nhạy cao.' },
      { icon: 'diem-moc', tieuDe: 'Điểm mốc và dẫn đường', noiDung: 'Lưu điểm, chỉ hướng và khoảng cách tới đích, nhập / xuất GPX, KML.' },
      { icon: 'ban-do', tieuDe: 'Bản đồ ngoại tuyến', noiDung: 'Bản đồ Việt Nam tải một lần, dùng cả khi ở chế độ máy bay.' },
      { icon: 'camera-ar', tieuDe: 'Camera AR', noiDung: 'Chồng hướng và điểm mốc lên hình camera để tìm đường trực quan.' },
    ],
    sapCo: 'Sắp có',
    chinhXacTieuDe: 'Chính xác từ cảm biến tới con số',
    chinhXacMoTa: 'La bàn điện thoại thường sai vì nhiễu từ và cảm biến chưa hiệu chuẩn. Chúng tôi xử lý từng nguồn sai số.',
    chinhXac: [
      { tieuDe: 'Hợp nhất cảm biến', noiDung: 'Kết hợp từ kế, gia tốc kế và con quay để kim ổn định, không giật khi bạn di chuyển.' },
      { tieuDe: 'Mô hình WMM', noiDung: 'Độ lệch từ tính theo vị trí và ngày, không cần mạng - cho ra bắc thực đúng như bản đồ.' },
      { tieuDe: 'Cảnh báo nhiễu từ', noiDung: 'Theo dõi cường độ từ trường (25-65 µT); báo ngay khi gần nam châm, kim loại hoặc thiết bị điện.' },
    ],
    baoMatTieuDe: 'Riêng tư và an toàn ngay từ thiết kế',
    baoMatMoTa: 'Ứng dụng không cần tài khoản. Dữ liệu nằm trên máy của bạn và được bảo vệ bằng nhiều lớp.',
    baoMat: [
      { icon: 'khien', tieuDe: 'Mã hoá trên máy', noiDung: 'Điểm mốc lưu trong cơ sở dữ liệu SQLCipher, khoá bọc bằng Android Keystore, không đi theo bản sao lưu đám mây.' },
      { icon: 'cai-dat', tieuDe: 'Không định danh phần cứng', noiDung: 'Không đọc IMEI, số sê-ri hay địa chỉ MAC. Không bán dữ liệu, không quảng cáo.' },
      { icon: 'mat-la-ban-3d', tieuDe: 'Chống bản giả', noiDung: 'Ứng dụng tự kiểm chữ ký của chính nó ngay trên máy; bản bị đóng gói lại sẽ không chạy và dẫn về trang tải chính thức.' },
      { icon: 'chia-se-qr', tieuDe: 'Cập nhật an toàn', noiDung: 'Sao lưu trước mỗi lần nâng cấp dữ liệu, tự khôi phục khi lỗi, chế độ an toàn khi ứng dụng gặp sự cố.' },
    ],
    loTrinhTieuDe: 'Lộ trình',
    loTrinh: [
      { moc: 'Tháng 10/2026', tieuDe: 'Nền tảng', noiDung: 'Thương hiệu, khung ứng dụng, lưu trữ mã hoá, máy chủ và hệ thống phát hiện bất thường.', trangThai: 'xong' },
      { moc: 'Cuối 2026', tieuDe: 'Bản thử Android', noiDung: 'Tải APK trực tiếp tại đây; cảm biến, mặt la bàn, toạ độ, điểm mốc.', trangThai: 'dang' },
      { moc: 'Đầu 2027', tieuDe: 'Google Play', noiDung: 'Phát hành chính thức v1.0 trên Google Play sau kiểm thử bảo mật độc lập.', trangThai: 'sau' },
    ],
    trangThaiLoTrinh: { xong: 'Hoàn thành', dang: 'Đang làm', sau: 'Kế hoạch' },
    hoiDapTieuDe: 'Câu hỏi thường gặp',
    hoiDap: [
      { tieuDe: 'Ứng dụng có miễn phí không?', noiDung: 'Có. La bàn miễn phí và không bao giờ có quảng cáo. Không có gói trả tiền.' },
      { tieuDe: 'Vì sao chưa có trên Google Play?', noiDung: 'Ứng dụng đang ở giai đoạn thử nghiệm. Bạn có thể tải APK trực tiếp từ trang này; các bản sau 0.1.0-beta.17 được máy coi là ứng dụng mới, cài cạnh bản cũ. Để chuyển điểm mốc: xuất tệp GPX ở bản cũ, nhập tệp đó ở bản mới, kiểm đủ điểm rồi mới gỡ bản cũ.' },
      { tieuDe: 'Cài APK ngoài Google Play có an toàn không?', noiDung: 'Chỉ tải từ compass.tsumind.com. Mỗi bản có mã SHA-256 và chữ ký số cố định để bạn tự kiểm.' },
      { tieuDe: 'Ứng dụng có cần mạng không?', noiDung: 'Không. La bàn, bắc thực và toạ độ hoạt động ngoại tuyến. Mạng chỉ dùng để tải bản đồ và kiểm bản mới.' },
      { tieuDe: 'Vì sao la bàn đôi khi lệch?', noiDung: 'Do nhiễu từ (ốp lưng có nam châm, xe, dầm thép) hoặc cảm biến chưa hiệu chuẩn. Xem trang Hướng dẫn để hiệu chuẩn hình số 8.' },
    ],
    cuoiTieuDe: 'Sẵn sàng dùng thử?',
    cuoiMoTa: 'Tải bản thử nghiệm mới nhất cho Android và gửi góp ý cho chúng tôi.',
  },
  tai: {
    tieuDe: 'Tải La bàn cho Android',
    moTa: 'Bản thử nghiệm ký bằng khoá phát hành của TsuMIND. Chọn bản phù hợp máy của bạn.',
    phienBan: 'Phiên bản',
    ngay: 'Ngày phát hành',
    yeuCau: 'Yêu cầu',
    dungLuong: 'Dung lượng',
    banArm64: 'Bản khuyên dùng (arm64)',
    banArm64MoTa: 'Cho hầu hết điện thoại Android từ 2017 trở lại đây. Nhẹ hơn.',
    banArmv7: 'Máy 32-bit đời cũ (armv7)',
    banArmv7MoTa: 'Chỉ dùng khi bản khuyên dùng báo không cài được (máy 32-bit). Tính năng như nhau.',
    banUniversal: 'Bản đầy đủ (universal)',
    banUniversalMoTa: 'Chạy trên mọi máy, kể cả máy 32-bit đời cũ. Dung lượng lớn hơn.',
    nutTai: 'Tải xuống',
    sha: 'SHA-256',
    chungChi: 'Chứng chỉ ký (SHA-256)',
    quetQr: 'Quét mã bằng điện thoại để mở trang này',
    chuaCo: 'Bản thử nghiệm đầu tiên đang được chuẩn bị. Vui lòng quay lại sau ít phút.',
    trongAppTieuDe: 'Hãy mở trang này bằng Chrome',
    trongAppMoTa: 'Bạn đang xem trong trình duyệt của Zalo / Facebook / Messenger - trình duyệt này không tải được tệp APK (báo "định dạng không được hỗ trợ"). Bấm nút bên dưới, hoặc bấm ⋮ ở góc trên rồi chọn "Mở bằng trình duyệt".',
    moChrome: 'Mở bằng Chrome',
    caiTieuDe: 'Cài đặt trong 4 bước',
    buocCai: [
      { tieuDe: 'Tải tệp APK', noiDung: 'Mở trang này bằng Chrome (không mở trong Zalo / Facebook), bấm "Tải xuống" ở bản khuyên dùng. Trình duyệt có thể hỏi xác nhận vì đây là tệp cài đặt - chọn Tải xuống.' },
      { tieuDe: 'Cho phép cài từ nguồn này', noiDung: 'Mở tệp vừa tải. Android sẽ yêu cầu cho phép trình duyệt cài ứng dụng không rõ nguồn: Cài đặt -> bật "Cho phép từ nguồn này", rồi quay lại.' },
      { tieuDe: 'Cài đặt', noiDung: 'Bấm Cài đặt. Nếu Google Play Protect hỏi, chọn "Vẫn cài đặt" (ứng dụng chưa có trên Play nên Play Protect chưa nhận diện).' },
      { tieuDe: 'Mở và hiệu chuẩn', noiDung: 'Mở La bàn, làm theo màn giới thiệu. Lần đầu nên hiệu chuẩn hình số 8 để kim chính xác nhất.' },
    ],
    kiemTieuDe: 'Kiểm toàn vẹn (tuỳ chọn)',
    kiemMoTa: 'So mã SHA-256 của tệp đã tải với mã ở trên. Trên máy tính:',
    canhBao: 'Chỉ tải La bàn từ compass.tsumind.com. Bản ở nơi khác có thể đã bị sửa đổi - ứng dụng sẽ phát hiện và hạn chế bản bị sửa.',
    nenTangKhac: [
      { tieuDe: 'Google Play', noiDung: 'Sắp có - phát hành chính thức đầu năm 2027.' },
    ],
  },
  huong: {
    tieuDe: 'Hướng dẫn sử dụng',
    moTa: 'Vài phút để la bàn của bạn chính xác nhất.',
    muc: [
      {
        icon: 'hieu-chuan-so-8',
        tieuDe: 'Hiệu chuẩn hình số 8',
        noiDung: 'Khi ứng dụng báo độ tin cậy thấp hoặc kim lệch:',
        buoc: ['Tránh xa kim loại, nam châm, loa và thiết bị điện khoảng 1 m.', 'Cầm máy, xoay cổ tay vẽ hình số 8 trong không trung 3-5 lần, đổi cả mặt máy.', 'Chờ chỉ báo độ tin cậy chuyển sang xanh.'],
      },
      { icon: 'bac-thuc', tieuDe: 'Bắc thực và bắc từ', noiDung: 'Bắc từ là hướng kim nam châm chỉ; bắc thực là hướng về Bắc Cực địa lý, trùng với bản đồ. Ở Việt Nam hai hướng lệch nhau dưới 1 độ nhưng ở nhiều nơi khác có thể hơn 10 độ. Mặc định ứng dụng hiển thị bắc thực, tính bằng mô hình WMM theo vị trí và ngày.' },
      { icon: 'khien', tieuDe: 'Nhiễu từ', noiDung: 'Từ trường Trái Đất khoảng 25-65 µT. Khi số đo vượt khoảng này, ứng dụng cảnh báo: hãy tháo ốp lưng có nam châm, tránh xa ô tô, dầm thép và thử lại.' },
      {
        icon: 'ghim-gps',
        tieuDe: 'Quyền vị trí',
        noiDung: 'Vị trí chỉ cần để tính bắc thực, toạ độ và dẫn đường. Ứng dụng hỏi khi bạn dùng tính năng đó, ưu tiên vị trí gần đúng và chỉ khi đang mở ứng dụng.',
        buoc: ['Chọn "Chỉ khi dùng ứng dụng".', 'Có thể chọn "Vị trí gần đúng" - bắc thực vẫn chính xác.', 'Từ chối vẫn dùng được la bàn bắc từ.'],
      },
      { icon: 'la-ban-hoa-gio', tieuDe: 'Đọc la bàn', noiDung: 'Cầm máy song song mặt đất, đỉnh máy hướng về phía cần đo. Số độ ở giữa là hướng của đỉnh máy: 0° Bắc, 90° Đông, 180° Nam, 270° Tây.' },
      { icon: 'cai-dat', tieuDe: 'Chế độ an toàn', noiDung: 'Nếu ứng dụng gặp sự cố liên tiếp, nó tự vào chế độ an toàn với tính năng cơ bản để bạn vẫn dùng được la bàn và xuất dữ liệu. Cập nhật lên bản mới sẽ tự thoát chế độ này.' },
    ],
  },
  rieng: {
    capNhat: 'Cập nhật: 26/12/2026 · Bản dành cho giai đoạn thử nghiệm',
    moTa: 'Chính sách này giải thích cách ứng dụng La bàn và website compass.tsumind.com (do TsuMIND vận hành) xử lý dữ liệu cá nhân theo Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15) và Nghị định 356/2025/NĐ-CP.',
    muc: [
      { tieuDe: '1. Dữ liệu trên máy của bạn', noiDung: 'Điểm mốc được lưu trong cơ sở dữ liệu mã hoá trên máy, khoá bảo vệ bởi Android Keystore. Cài đặt và vị trí gần nhất nằm trong vùng riêng của ứng dụng. Dữ liệu này không gửi về máy chủ và không nằm trong bản sao lưu đám mây.' },
      { tieuDe: '2. Vị trí', noiDung: 'Toạ độ chính xác chỉ xử lý trên máy để tính bắc thực, toạ độ và dẫn đường; chỉ rời khỏi máy khi bạn chủ động chia sẻ một điểm mốc. Khi bạn mở bản đồ, ứng dụng tải các ô bản đồ quanh vùng đang xem, có thể là nơi bạn đang đứng, nên máy chủ bản đồ biết vị trí gần đúng của vùng đó (ô nhỏ nhất khoảng 5 km²). Không mở bản đồ thì không có yêu cầu này.' },
      { tieuDe: '3. Dữ liệu bảo mật kỹ thuật', noiDung: 'Các bản phát hành sau 0.1.0-beta.17 không gửi dữ liệu bảo mật kỹ thuật hay báo cáo sự cố. Ứng dụng chỉ dùng mạng để kiểm bản mới tại tsumind.com và tải ô bản đồ của vùng bạn xem từ máy chủ của chúng tôi; máy chủ bản đồ thấy địa chỉ IP, vùng bản đồ được yêu cầu và thông tin kỹ thuật mà thư viện bản đồ gửi kèm (như phiên bản thư viện, hệ điều hành), không nhận toạ độ chính xác hay điểm mốc của bạn, và chúng tôi không lưu nhật ký các yêu cầu này. Cloudflare, nhà cung cấp hạ tầng, chuyển các yêu cầu đó và có thể giữ dữ liệu vận hành, sự kiện bảo mật (gồm địa chỉ IP và ô bản đồ) theo thời hạn của họ. Khi có lỗi, bạn tự xuất tệp báo lỗi và tự gửi nếu muốn. Riêng các bản từ 0.1.0-beta.5 đến 0.1.0-beta.17 có gửi: mã cài đặt ngẫu nhiên (không phải định danh phần cứng), loại máy, phiên bản Android và ứng dụng, ngôn ngữ của máy, kết quả xác thực thiết bị của Google, địa chỉ IP; từ 0.1.0-beta.7 thêm tín hiệu môi trường (ví dụ máy đã root, trình gỡ lỗi, công cụ can thiệp, nguồn cài đặt). Từ 0.1.0-beta.10, ứng dụng chỉ gửi khi bạn bấm "Đồng ý và bắt đầu", và chỉ gửi báo cáo sự cố nếu bạn bật riêng; các bản từ 0.1.0-beta.5 đến 0.1.0-beta.9 chưa có bước hỏi này. Ứng dụng miễn phí, không bán gì và không có giao dịch mua.' },
      { tieuDe: '4. Thời hạn lưu', noiDung: 'Dữ liệu các bản cũ đã gửi: sự kiện bảo mật chi tiết lưu 180 ngày; địa chỉ IP chi tiết được rút gọn sau 90 ngày nếu không liên quan vi phạm; báo cáo sự cố lưu 90 ngày. Nhật ký kiểm toán lưu 24 tháng.' },
      { tieuDe: '5. Không bán, không quảng cáo theo dõi', noiDung: 'Chúng tôi không bán dữ liệu và không dùng dữ liệu để quảng cáo theo dõi. Nhà cung cấp hạ tầng: Cloudflare (máy chủ, lưu trữ, xác minh chống bot Turnstile ở biểu mẫu khiếu nại). Các bản sau 0.1.0-beta.17 không còn thư viện bảo mật của bên thứ ba. Ở các bản cũ nêu tại mục 3, Google xác thực thiết bị (từ 0.1.0-beta.5) và thư viện freeRASP (từ 0.1.0-beta.7) của Talsec (Cộng hoà Séc) gửi về Talsec thông tin kỹ thuật về môi trường (loại máy, phiên bản hệ điều hành và ứng dụng, tên gói, kết quả kiểm tra bảo mật); không gồm vị trí, điểm mốc hay nội dung của bạn.' },
      { tieuDe: '6. Quyền của bạn', noiDung: 'Bạn có quyền được biết, truy cập, chỉnh sửa, xoá, hạn chế xử lý, rút lại đồng ý và khiếu nại. Trong ứng dụng, mục Cài đặt > Quyền riêng tư cho phép xuất dữ liệu của bạn ra tệp JSON và xoá toàn bộ dữ liệu trên máy; xoá ứng dụng cũng xoá toàn bộ dữ liệu trên máy. Dữ liệu bảo mật mà bản cũ đã gửi được xoá theo yêu cầu gửi tới privacy@tsumind.com (kèm mã thiết bị hiển thị ở màn Quyền riêng tư của bản cũ, nên chép mã này trước khi cập nhật) - chúng tôi phản hồi trong 72 giờ làm việc.' },
      { tieuDe: '7. Website', noiDung: 'compass.tsumind.com là trang tĩnh: không cookie theo dõi, không công cụ phân tích bên thứ ba. Cloudflare có thể ghi nhật ký kỹ thuật (IP, thời điểm) để chống tấn công. Trang có lớp chống sao chép nội dung; khi phát hiện công cụ nhà phát triển, trang gửi một tín hiệu bảo mật gồm địa chỉ IP, đường dẫn trang và thời điểm, lưu như sự kiện bảo mật ở mục 4. Biểu mẫu khiếu nại nhận mã REF, mô tả, email (nếu bạn điền) và địa chỉ IP người gửi để xử lý và chống lạm dụng; email và IP được xoá 90 ngày sau khi khiếu nại có kết quả.' },
      { tieuDe: '8. Trẻ em', noiDung: 'Ứng dụng dành cho người từ 13 tuổi trở lên.' },
      { tieuDe: '9. Liên hệ', noiDung: 'TsuMIND - privacy@tsumind.com. Báo lỗ hổng bảo mật: security@tsumind.com.' },
    ],
  },
  khoan: {
    capNhat: 'Cập nhật: 28/10/2026',
    moTa: 'Khi cài đặt hoặc sử dụng La bàn, bạn đồng ý với các điều khoản sau.',
    muc: [
      { tieuDe: '1. Bản thử nghiệm', noiDung: 'Bản thử nghiệm được cung cấp "như hiện có" để đánh giá, có thể còn lỗi hoặc thay đổi mà không báo trước.' },
      { tieuDe: '2. Không thay thế thiết bị chuyên dụng', noiDung: 'La bàn điện thoại có thể sai do nhiễu từ hoặc cảm biến. Không dùng làm công cụ định hướng duy nhất trong tình huống nguy hiểm đến tính mạng, hàng hải hay hàng không.' },
      { tieuDe: '3. Sử dụng hợp lệ', noiDung: 'Không dịch ngược, sửa đổi, đóng gói lại, phân phối lại ứng dụng, hoặc can thiệp vào máy chủ và cơ chế bảo mật.' },
      { tieuDe: '4. Hạn chế và khiếu nại', noiDung: 'Thiết bị vi phạm có thể bị hạn chế tính năng trực tuyến trong thời hạn nhất định. Bạn có thể khiếu nại kèm mã tham chiếu REF.' },
      { tieuDe: '5. Sở hữu trí tuệ', noiDung: 'Tên, logo và mã nguồn La bàn thuộc TsuMIND. Phần mềm nguồn mở bên thứ ba tuân theo giấy phép riêng, liệt kê trong màn Giấy phép của ứng dụng.' },
      { tieuDe: '6. Giới hạn trách nhiệm', noiDung: 'Trong phạm vi pháp luật cho phép, TsuMIND không chịu trách nhiệm cho thiệt hại gián tiếp phát sinh từ việc sử dụng ứng dụng.' },
      { tieuDe: '7. Luật áp dụng', noiDung: 'Điều khoản điều chỉnh bởi pháp luật Việt Nam. Liên hệ: contact@tsumind.com.' },
    ],
  },
  loHong: {
    capNhat: 'Cập nhật: 02/11/2026',
    moTa: 'Chúng tôi hoan nghênh báo cáo lỗ hổng có trách nhiệm. Bạn báo riêng cho chúng tôi trước, chúng tôi xử lý nhanh và ghi nhận đóng góp của bạn.',
    muc: [
      { tieuDe: '1. Cách báo', noiDung: 'Gửi email tới security@tsumind.com (tiếng Việt hoặc tiếng Anh): mô tả lỗ hổng, các bước tái hiện, phiên bản ứng dụng hoặc URL bị ảnh hưởng và tác động bạn đánh giá. Không gửi dữ liệu cá nhân của người khác.' },
      { tieuDe: '2. Phạm vi', noiDung: 'Ứng dụng La bàn cho Android (gói com.tsumind.laban), trang compass.tsumind.com, máy chủ bản đồ compass-map.tsumind.com, máy chủ của các bản thử cũ và nơi tải APK compass-cdn.tsumind.com. Ngoài phạm vi: tấn công từ chối dịch vụ, gửi thư rác, lừa đảo phi kỹ thuật, kiểm thử vật lý và dịch vụ của bên thứ ba.' },
      { tieuDe: '3. Thời hạn phản hồi', noiDung: 'Xác nhận đã nhận trong 3 ngày làm việc, đánh giá mức độ trong 10 ngày làm việc. Lỗi mức Nghiêm trọng / Cao được ưu tiên sửa trong 30 ngày; chúng tôi báo bạn khi bản sửa được phát hành.' },
      { tieuDe: '4. Quy tắc kiểm thử', noiDung: 'Chỉ dùng tài khoản và thiết bị của chính bạn; không truy cập, sửa hay xoá dữ liệu của người khác; dừng lại và báo ngay khi chạm tới dữ liệu không phải của bạn; không công bố trước khi bản sửa được phát hành hoặc sau 90 ngày kể từ khi báo, tuỳ điều nào đến trước.' },
      { tieuDe: '5. Cam kết của chúng tôi', noiDung: 'Nghiên cứu thiện chí tuân theo chính sách này sẽ không bị chúng tôi khiếu nại hay khởi kiện. Thiết bị thử của bạn có thể bị hệ thống bảo mật tự động hạn chế - hãy báo mã tham chiếu REF để được gỡ. Hiện chưa có chương trình thưởng bằng tiền; chúng tôi ghi nhận tên bạn nếu bạn muốn.' },
      { tieuDe: '6. Rò rỉ dữ liệu cá nhân', noiDung: 'Nếu phát hiện dữ liệu cá nhân bị lộ, chúng tôi xử lý và thông báo theo Luật Bảo vệ dữ liệu cá nhân (91/2025/QH15) và Nghị định 356/2025/NĐ-CP. Bạn cũng có thể liên hệ contact@tsumind.com cho câu hỏi về quyền riêng tư.' },
    ],
  },
  khieu: {
    moTa: 'Nếu ứng dụng báo thiết bị của bạn bị hạn chế và hiển thị mã REF, bạn có thể khiếu nại. Chúng tôi xem xét thủ công, không tự động từ chối.',
    buoc: [
      { tieuDe: 'Ghi lại mã REF', noiDung: 'Mã dạng REF-XXXXXX hiển thị trên màn thông báo của ứng dụng.' },
      { tieuDe: 'Gửi khiếu nại', noiDung: 'Kèm mã REF và mô tả ngắn (ví dụ: máy đã root để phát triển, dùng VPN công ty...) qua nút bên dưới.' },
      { tieuDe: 'Nhận phản hồi', noiDung: 'Chúng tôi phản hồi trong 3 ngày làm việc. Nếu hạn chế là nhầm, thiết bị được gỡ hạn chế và khôi phục điểm uy tín.' },
    ],
    nutEmail: 'Gửi khiếu nại qua email',
    chuDeEmail: 'Khieu nai La ban REF-',
    thanEmail: 'Mã REF: REF-\nMô tả:\n',
    luuY: 'Đừng gửi mật khẩu hay thông tin nhạy cảm. Chúng tôi không bao giờ yêu cầu bạn cài thêm ứng dụng khác.',
    form: {
      tieuDe: 'Gửi khiếu nại',
      ref: 'Mã REF',
      refGoiY: 'REF-XXXXX-XXXXX',
      noiDung: 'Mô tả (20 - 2000 ký tự)',
      noiDungGoiY: 'Ví dụ: tôi dùng máy đã mở khoá bootloader để thử ROM, không sửa ứng dụng.',
      lienHe: 'Email nhận trả lời (tuỳ chọn)',
      lienHeGoiY: 'ban@vi-du.vn',
      gui: 'Gửi khiếu nại',
      dangGui: 'Đang gửi…',
      xong: 'Đã nhận khiếu nại. Chúng tôi xem xét trong 3 ngày làm việc; nếu được chấp nhận, mở lại ứng dụng là thiết bị hết hạn chế.',
      canJs: 'Biểu mẫu cần JavaScript để xác minh chống bot. Bạn vẫn có thể gửi qua email.',
      hoacEmail: 'Hoặc gửi qua email',
      loi: {
        'ref-loi': 'Mã REF chưa đúng dạng - kiểm lại 10 ký tự sau "REF-".',
        'ref-khong-thay': 'Không tìm thấy thiết bị đang bị hạn chế với mã REF này. Kiểm lại mã trên màn thông báo của ứng dụng.',
        'da-co-khieu-nai': 'Thiết bị này đã có một khiếu nại đang chờ xử lý.',
        turnstile: 'Xác minh chống bot chưa đạt. Thử lại ô xác minh rồi gửi lần nữa.',
        'qua-nhieu': 'Bạn gửi quá nhiều lần. Vui lòng thử lại sau một giờ.',
        'du-lieu': 'Nội dung chưa hợp lệ - mô tả tối thiểu 20 ký tự, email đúng dạng.',
        chung: 'Không gửi được lúc này. Vui lòng thử lại sau hoặc gửi qua email.',
        'chua-xac-minh': 'Hãy hoàn tất ô xác minh chống bot trước khi gửi.',
      },
    },
  },
  loi404: { tieuDe: 'Không tìm thấy trang', moTa: 'Kim la bàn chưa tìm ra đường tới trang này.', veTrangChu: 'Về trang chủ' },
  diem: {
    tieuDe: 'Điểm được chia sẻ',
    moTa: 'Một điểm được chia sẻ từ ứng dụng La bàn.',
    dangDoc: 'Đang đọc điểm...',
    toaDo: 'Toạ độ',
    caoDo: 'Cao độ {m} m',
    ghiChu: 'Ghi chú',
    hetHan: 'Link hết hạn lúc {gio}',
    khongTinCay: 'Nội dung do người gửi đặt, không được kiểm chứng.',
    moApp: 'Mở trong app La bàn',
    taiApp: 'Tải app La bàn',
    banDo: 'Xem trên OpenStreetMap',
    loiHong: 'Link không hợp lệ hoặc bị cắt mất khi gửi.',
    loiHetHan: 'Link đã hết hạn. Hãy nhờ người gửi chia sẻ lại.',
    loiMoiHon: 'Link được tạo bởi phiên bản app mới hơn. Hãy cập nhật app La bàn.',
    canJs: 'Trang cần JavaScript để đọc điểm trong link. Hoặc mở link bằng app La bàn.',
  },
};

export const NOI_DUNG = vi;
