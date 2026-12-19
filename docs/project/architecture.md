# Kiến trúc repo

## Mục tiêu

Một repo duy nhất phục vụ hai loại dữ liệu đọc được trong app Legado/Novela, tách **rạch ròi hai lane**:

1. **Book source Legado** — JSON trong `legado/books/`; aggregate ở `sources.json` (root). Kỹ năng làm nguồn đi kèm
   trong `.agents/skills/legado-source-kit/`.
2. **RSS source Legado** — JSON trong `legado/rss/`; aggregate ở `legado/rss/sources.json`.

Ngoài ra repo giữ **dữ liệu ngôn ngữ của app** — `dict.zip`, `VietPhrase.txt`, `Name.txt`, `PhienAm.txt`,
`Pronouns.txt`, `novela-ner-model-d10.zip`, nằm ở root, **không di chuyển, không xoá**.

Root giữ `sources.json` làm entry point duy nhất để app, link và thói quen sử dụng không bị phá.

## Cây hiện tại (19-12-2026, layout kiểu Ext-Vbook)

```text
novela-sources/
  .agents/skills/legado-source-kit/   skill chuan (SKILL.md, experience.md, references/, creation/, devtools/)
  .qoder/skills/legado-source-kit/    con tro SKILL.md cho Qoder
  templates/                          book/{text,audio,comic,video}.json, rss/default.json, snippets/, harness
  tools/                              cli/{novela.py,catalog.py}, devtools/, web/updated.mjs, legacy/, encrypt_source.py
  legado/books/                       55 book source (<slug>.json) + README
  legado/rss/                         0 RSS source + sources.json ([]) + README
  legado/fixtures/                    4 file do that qua cau noi
  sources.json                        aggregate 55 book source o root
  scripts/                            wrapper tuong thich catalog.py + web_updated.mjs
  docs/, memory/, web/, .agents/AGENTS.md
```

Ghi chu: cac muc "Cay hien tai" va so do theo ngay ben duoi la lich su cac dot truoc, giu nguyen de doc
`memory/` va `decisions.md`; so lieu moi vui long do lai bang `python3 tools/cli/novela.py validate` hoac
`git ls-files` + `wc -c`.

## Cây lịch sử (sau bốn đợt 05-12-2026, hai nguồn video/audio 06-12-2026 và đợt tách nguồn 08-12-2026)

```text
Extransion-TTC/
├── sources.json                 # aggregate 25 book source Legado, sinh bằng catalog.py build
├── dict.zip                     # 11 103 284 B — dữ liệu app tải, KHÔNG xoá, KHÔNG dời
├── VietPhrase.txt               # 31 017 369 B
├── Name.txt                     #  7 233 451 B
├── novela-ner-model-d10.zip     #  4 430 000 B
├── PhienAm.txt                  #    165 998 B
├── Pronouns.txt                 #      1 170 B
├── legado/                      # LANE 1 — skill + nguồn Legado
│   ├── skill/                   # MỘT thư mục skill Legado duy nhất (27 file / 308 739 B)
│   │   ├── SKILL.md             # hub
│   │   ├── experience.md        # §1–§31, mục kế tiếp §32
│   │   ├── references/          # 01–11 (09 = kiểm kê 25 nguồn)
│   │   ├── templates/           # 6 khuôn
│   │   ├── creation/            # cú pháp rule chi tiết (3 file)
│   │   ├── devtools/            # cầu nối máy thật (SKILL.md + 3 script)
│   │   └── README.md
│   ├── books/                   # 25 book source <slug>.json = 480 880 B + README
│   ├── rss/                     # 2 RSS source + sources.json (19 177 B) + README
│   └── README.md
├── docs/                        # tri thức dự án: project/, legado/
├── memory/                      # 4 file / 125 643 B (nhật ký, không phải nguồn chuẩn)
├── scripts/                     # 5 file / 19 766 B (catalog.py + 4 script stv_*)
└── .agents/                     # 2 file / 9 753 B (AGENTS.md + behavior-rules.md)
```

Layout trước 05-12-2026 (để đọc `memory/episodic/` không bị hiểu sai): nguồn extension từng nằm trong
`extensions/` (`extensions/{sources,zips,icons,studio}`), book/RSS đã ở `legado/{books,rss}` từ 2026-10-21, và ba skill
Legado tách thành `.agents/skills/legado-source-kit|creation|devtools/`. `memory/episodic/*` là nhật ký theo thời điểm
nên **giữ nguyên đường dẫn cũ**; kiến trúc hiện tại lấy theo file này.

Số đo lại 09-12-2026 (cây ở trên **không** sửa vì ràng buộc ký tự khi commit: glyph khung U+2500–U+257F bị cấm trong
dòng thêm, nên chỉ ghi được thành chữ): `legado/skill` = **27 file / 400 736 B**, `experience.md` đã tới **§35**
(mục kế tiếp **§36**); lane mới `legado/fixtures` = **4 file / 7 830 B** kết quả đo thật qua cầu nối trên điện thoại;
cả lane `legado` = **65 file / 1 021 288 B**; cả repo = **93 file / 55 894 017 B** (đo `git ls-files` + `wc -c`).

Số đo lại 10-12-2026: thêm lane tài liệu `docs/phim` = **2 file / 63 979 B** (`chong-cao-nguon-phim.md` 10 lớp chống
cào nguồn phim, `bang-va-hien-trang.md` bảng vá hiện trạng 16 mục đo thụ động phía client); repo có **4** folder trong
`docs/` (`project/`, `legado/`, `phim/` + `README.md`); `docs/` = **8 file / 181 774 B**; `legado/` không đổi ở
**65 file / 1 021 288 B**; cả repo = **93 file / 55 894 017 B**. Cây ở trên vẫn không sửa vì ràng buộc glyph khung.

Số đo lại 11-12-2026: thêm một book source dựng mới `legado/books/truyendich.json` (**12 188 B**, 27 tab khám phá
theo API JSON, đã đo đủ năm mốc trên máy thật); `legado/books` = **28 file / 544 304 B** JSON, `sources.json` =
**27** phần tử, `legado/` = **65 file**, repo = **93 file**; `experience.md` thêm **§35** về ba lỗi chỉ máy thật
mới lộ. Cây ở trên vẫn không sửa vì ràng buộc glyph khung.

Số đo lại 12-12-2026: bổ sung vòng hai cho book source `legado/books/novel-sound.json` — file lớn từ **9 623 B**
lên **45 398 B**, vẫn **19** khoá nhưng **7** khối `@js:` và Khám phá tăng từ **27** phần tử lên **202** phần tử
(**197** tab + **5** hàng nhóm), dựng từ đúng **194** thể loại mà `GET /api/v1/category` trả về (**83 708 B**, kiểm
bằng máy: **194/194** tab mỗi tab **10** sách). Màn Chi tiết thêm field `ruleBookInfo.relatedBooks` — mảng JSON tĩnh
**3** module (**718 ký tự**) vì cầu nối báo `Expected BEGIN_ARRAY but was STRING` khi để chuỗi động, và `kind` đổi sang
một khối `@js:` đọc thẳng body. Nguồn đầu tiên trong kho không fetch web mà gọi HTTP API vòng trong máy
`127.0.0.1:18921` của app đọc truyện `ch6vip/novel-sound`, đã đo đủ năm mốc trên máy 11-12 và hai chuỗi Khám phá +
Chi tiết hoàn chỉnh 12-12; `experience.md` thêm **§36** (`legado/books` khi đó **28** JSON).
Ngày **13-12** sửa nguồn **đã cài sẵn trong app** `banshanren` (`https://www.banshanren.org`): kéo object đang chạy
bằng `GET /getBookSource?url=` (**6 774 B**), đổi `bookSourceName` / `bookSourceGroup` / `bookSourceComment` /
`exploreUrl`, giữ nguyên **5** khối rule; Khám phá **16** tab -> **46** phần tử (**41** tab + **5** hàng nhãn), mỗi
giá trị lọc đo từ HTML của site (`/list/` **24** thẻ/trang, `/rank/` **60** sách, `order` chỉ **4** giá trị hợp lệ,
`/rank/` bỏ qua `page`), đã đo đủ năm mốc trên máy; `experience.md` thêm **§37**.
Ngày **14-12** dựng mới nguồn video `legado/books/languoduanju.json` (**18 858 B** sau lượt sửa bìa, `bookSourceType` **4**,
**28** tab + **5** hàng nhóm) cho `https://sysu.hawtpmjpx.cc`; đây là lượt tìm ra `exploreUrl` chạy được JS nội
tuyến nên site có `/x/2/` mà `/x/1/` **404** vẫn làm được tab phân trang (`{{page==1?'':page+'/'}}`), và là lượt
thêm file thứ **30** vào lane; `experience.md` thêm **§38**.
Cây ở trên vẫn không sửa vì ràng buộc glyph khung.

## Data flow

### Book source Legado (đang chạy thật)

```text
legado/books/*.json              (55 file, do 19-12-2026)
        │ python3 tools/cli/novela.py build
        ▼
sources.json (root, array 55)
        │ deep link legado://import/importonline?src=<raw URL>/sources.json
        ▼
Legado / Novela
```

- `legado/books/skipped/` không được build vào aggregate.
- `sources.json` root là **array**, không phải object.
- Từ 19-12-2026 `tools/cli/novela.py build` sinh lại **cả** `sources.json` ở root lẫn `legado/rss/sources.json`.

### RSS source Legado

```text
legado/rss/<slug>-rss.json        (hien 0 file, do 19-12-2026)
        │ python3 tools/cli/novela.py build
        ▼
legado/rss/sources.json (array [])
        │ deep link legado://import/rssSource?src=...
        ▼
Legado / Novela
```

- Mỗi RSS source là một object JSON. File export từ app thường là **mảng 1 phần tử** — khi đưa vào repo phải bóc
  ra object, nếu không validator báo "source must be an object" (đo thật 05-12: cả hai file RSS copy sang đều là mảng).
- Hợp đồng field: xem `legado/rss/README.md`.

Số đo lại 16-12-2026: thêm lane phụ `web/` — **4 file / 62 877 B** (`index.html` 6 804 B, `styles.css` 17 135 B,
`app.js` 25 347 B, `icon.svg` 13 591 B) xem kho nguồn bằng trình duyệt, kèm workflow `.github/workflows/web.yml` (**615 B**) đăng đúng
thư mục `web/` lên GitHub Pages. Trang **không** giữ bản sao dữ liệu: nó fetch `sources.json` +
`legado/rss/sources.json` qua raw GitHub theo nhánh chọn ngay trên trang, nên đẩy nguồn lên repo là trang đổi theo.
Cũng ngày 16-12 repo đổi tên từ `Extransion-TTC` sang **`hongtrantiende/novela-sources`** — redirect của GitHub còn
sống nên cả hai URL raw đều trả `200`, nhưng link mới phải ghi tên mới. Giao diện web làm lại theo ngôn ngữ thị giác
trang `novela-app` (Fraunces + Be Vietnam Pro, đỏ `#980824`, sáng/tối theo hệ điều hành) nhưng giữ nguyên mọi hook
chức năng: tìm, lọc loại, chip nhóm, sắp xếp, chọn nhiều, drawer chi tiết, deep-link `?q=`, đổi nhánh. Quyết định và
số đo: `docs/project/decisions.md`, mục 2026-12-16.

## Entry point và hợp đồng dữ liệu

| File | Kiểu | Ai đọc |
|---|---|---|
| `sources.json` | array **27** book source | app Legado/Novela |
| `legado/rss/sources.json` | array **2** RSS source | app Legado/Novela |
| `legado/books/*.json`, `legado/rss/*.json` | object từng nguồn | người + validator |
| `dict.zip`, `*.txt`, `novela-ner-model-d10.zip` | dữ liệu từ điển/NLP | app tải từ root |
| `web/index.html` + `web/app.js` | trang tĩnh, không có dữ liệu | trình duyệt |

Không đổi kiểu của các file entry point nếu chưa kiểm tra lại app.

## URL và cache

```text
https://raw.githubusercontent.com/hongtrantiende/novela-sources/main
https://hongtrantiende.github.io/novela-sources/
```

- `sources.json` và từng file nguồn được app tải qua raw GitHub (deep link `importonline`).
- Raw GitHub có cache CDN; sau khi push, danh mục nguồn có thể cần vài phút hoặc cần refresh cache
  (`web/app.js` gọi fetch với `cache: "no-store"` để lấy bản mới nhất trình duyệt chịu tải).
- Trang `web/` đọc thẳng hai aggregate trên theo nhánh chọn trong ô **Nhánh**, nên không có bước build dữ liệu;
  Pages chỉ cần dựng lại khi sửa chính trang.
- URL kiểu cũ `main/zips/...`, `main/icons/...`, `main/extensions/...` đã chết; không dùng lại.

## Điểm dễ vỡ

- `sources.json` mà lệch số phần tử so với `legado/books/*.json` là validate fail ngay (`catalog.py` so đếm).
- File RSS dạng mảng (export mặc định của app) phải bóc thành object trước khi bỏ vào `legado/rss/`.
- `legado/books/skipped/` nằm trong cây books nhưng không được build.
- `legado/rss/sources.json` không do script sinh ra; thêm hoặc gỡ nguồn RSS phải sửa tay cả file aggregate.
- Rename folder lane (`legado/`) làm hỏng mọi deep link đã công bố và mọi đường dẫn trong docs.
