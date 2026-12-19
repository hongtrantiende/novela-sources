# Lane Legado — book source / RSS source cho app mã nguồn mở Legado (và fork Novela-MD3)

Thư mục này chứa **toàn bộ** những gì liên quan tới nguồn dạng Legado JSON: kỹ năng làm nguồn, book source, RSS
source. Đây cũng là hai lane dữ liệu duy nhất của repo.

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `../.agents/skills/legado-source-kit/` | Skill chuẩn (hub `SKILL.md`, `experience.md`, `references/01`–`12`, `creation/`, `devtools/`); con trỏ Qoder ở `../.qoder/skills/legado-source-kit/SKILL.md`; khuôn mẫu ở `../templates/` |
| `books/` | mỗi book source một file `<slug>.json` — hiện có **31** nguồn, **581 701 B** JSON; `banshanren.json` (**13 568 B**) mới gương từ DB máy ngày 13-12 và **41** tab Khám phá, `languoduanju.json` (**18 858 B**)
  là nguồn video `bookSourceType` **4** dựng mới ngày 14-12 với **28** tab, `baiduo.json` (**7 998 B**) cũng dựng mới ngày 14-12 cho `https://m.baiduo.net` với **8** tab Khám phá + **2** hàng nhóm — ba tầng danh sách/mục lục/bìa đo thật đủ, riêng trang chương bị Cloudflare khoá theo đường dẫn nên nguồn có `loginUi` **2** nút, còn `novel-sound.json` (**197** tab) là nguồn duy nhất không có domain (HTTP vòng trong máy `127.0.0.1:18921`) |
| `rss/` | mỗi RSS source một file `<slug>.json` (**2**) + aggregate `rss/sources.json` (**19 177 B**) |
| `fixtures/` | **4** file / **7 830 B** — kết quả đo thật trên điện thoại qua cầu nối 09-12 (`wikicv`, `lcread`, `hentaiz`, `damconuong`), khuôn ở `../.agents/skills/legado-source-kit/references/06-device-bridge.md` §F |

Số đo cả lane (tính cả `README.md`, `git ls-files` + `wc -c`, 14-12-2026): **68 file / 1 115 448 B** — `skill/` **27 file /
450 330 B**, `books/` **32 file / 612 495 B**, `rss/` **4 file / 40 282 B**, `fixtures/` **4 file / 7 830 B**,
`README.md` ở đây.
Aggregate của book source sinh ra ở **root repo**: `../sources.json` (**55** phần tử) bằng
`python3 tools/cli/novela.py build`; lệnh `build` cũng sinh lại `rss/sources.json`. Tài liệu chữ viết cho lane này:
`../docs/legado/books.md`, `../docs/legado/rss.md`.

## Vào nghề

1. Đọc `../.agents/skills/legado-source-kit/SKILL.md` — hub, có bảng "tình huống → file cần đọc" và ba luật sắt.
2. Cần viết rule sâu: `creation/SKILL.md`, tra `creation/reference.md`, mẫu ở `creation/examples.md`.
3. Cần cài/test trên máy thật: `devtools/SKILL.md` + `../tools/devtools/`
   (dịch vụ web `1122`, WebSocket debug `1123`, `bridge_debug.py`, `source_roundtrip.mjs`, `ws_debug.ps1`).
4. Tra kho nguồn hiện có: `references/09-source-inventory.md`.
5. Tạo file mới bằng `python3 tools/cli/novela.py create --type ...` (template ở `../templates/`).
6. Bài học mới ghi vào `experience.md` theo khuôn §0.

## Kiểm tra

```bash
python3 tools/cli/novela.py build      # từ root repo
python3 tools/cli/novela.py validate
```

Kết quả hiện tại (19-12-2026): `books: 55 active, 0 skipped`, `rss: 0 active`, `OK: 0 errors, 0 warning(s)`.

`catalog.py` giờ chỉ kiểm hai lane trên: không còn đọc catalog extension, zip hay icon nào.

## Nguồn gốc dữ liệu và đường dẫn chéo

19 book source + 2 RSS được chép nguyên trạng từ repo `hongtrantiende/novela-md3` (`.qoder/sources/`, commit
`eac542e88`), nơi đã đo đủ 5 target trên điện thoại thật. Vì vậy trong `skill/` vẫn còn các chuỗi
`.qoder/skills/...`, `.qoder/sources/...`, `docs/dev/operating-knowledge.md`, `docs/dev/source-knowledge.md` —
**những đường dẫn đó thuộc repo kia**, không tồn tại ở repo này. Ba file `books/` **không** còn là bản sao nguyên
trạng: `alicesw-com.json` là mirror bản **đang chạy trên điện thoại** sau khi Việt hoá (08-12, không có bản gốc trong
`novela-md3`), `sang-tac-viet.json` là gương DB máy (base IP + form đăng nhập + chip; đã bỏ cache từ điển `namesys.php` ngày 15-12), và
`sang-tac-viet-cn.json` là bản tách chữ Hán sinh ngày 08-12.
Số còn lại (`metruyenaudio`, `tutienhoi`, `hongguoduanju`, `twkan`) do repo này tự dựng hoặc thêm Khám phá, xem bảng
ngoại lệ ở `books/README.md`.

Ngày **09-12-2026** `skill/` được đồng bộ lại một chiều từ head `219b8a74e` của repo gốc (9 tệp `references/`,
`templates/harness_rule.py`, hai mục §32–§33 của `experience.md` — bản gốc đánh số §24–§25 — và §6 của hub);
`fixtures/` được thêm cùng lượt, cũng chép từ `.qoder/sources/fixtures/` của repo kia. Bốn chỗ giữ nguyên vì là chữ
riêng của repo này: `references/09`, `references/10`, `creation/`, `devtools/`. Bảng đối chiếu đường dẫn:
`../.agents/skills/legado-source-kit/README.md`.
