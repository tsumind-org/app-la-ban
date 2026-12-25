# La bàn (Smart Compass)

App la bàn cho Android (Flutter). Dữ liệu chỉ ở thiết bị (`docs/adr/0004-bo-giam-sat-thiet-bi-du-lieu-chi-o-may.md`).
Một sản phẩm của [TsuMIND](https://tsumind.com).

App không có tài khoản, chỉ dùng mạng để kiểm bản mới và tải ô bản đồ (`network-egress.json`). Máy chủ `compass-api.tsudev.com` và Admin SOC còn chạy cho
bản 0.1.0-beta.17 trở về trước.

Mã nguồn độc quyền - xem `LICENSE`.

| Thành phần | Thư mục | Tên miền |
|---|---|---|
| App | `app/`, `packages/` | Google Play |
| API | `workers/api` | `compass-api.tsudev.com` |
| Bản đồ | `workers/ban-do` | `compass-map.tsumind.com` |
| Landing | `web/landing` | `compass.tsumind.com` |
| Admin SOC | `web/admin` | `compass-admin.tsudev.com` |

## Bắt đầu
```bash
nvm use                                # Node 26 (.nvmrc)
npm install                            # web + worker
export PATH="$HOME/tools/flutter/bin:$PATH"
flutter pub get                        # pub workspace (app + packages)
./tools/kiem-tra/cong.sh nhanh         # cổng nhanh;  day-du trước merge
```

Dev: admin `npm run dev -w web/admin` (:3030) · landing `npm run dev -w web/landing` (:3031) · API `npm run dev -w workers/api` (:8797)
· app `cd app && flutter run --flavor dev -t lib/main_dev.dart`.

Tài liệu: `CLAUDE.md` (luật) · `AGENTS_KICKOFF.md` (quy trình agent) · `docs/ke-hoach/` (kế hoạch phase + bảo mật) ·
`QUYET_DINH.md` · `docs/adr/` · `SECURITY.md` · `CONTRIBUTING.md`.
