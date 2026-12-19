# Quyết định kiến trúc

## 2026-10-21 — Tách ba lane dữ liệu

**Quyết định:** giữ entry point ở root, chuyển toàn bộ package/icon/source vào `extensions/`, book source vào `legado/books/`, RSS vào `legado/rss/`.

**Lý do:** root trước đây trộn 248 book source, 194 zip, icon, studio và tool cũ; khó tìm, dễ sửa nhầm và dễ đưa mock vào aggregate.

**Hệ quả:**

- App vẫn đọc `plugin.json`, `sources.json` ở root.
- Deep link cũ vẫn dùng được vì entry point không đổi.
- URL raw trực tiếp tới `zips/`, `icons/` cũ sẽ chết; app dùng catalog nên không ảnh hưởng.
- `dict.zip` và các file từ điển vẫn ở root vì app tải trực tiếp.

## 2026-10-21 — Bốn source extension đang phát triển

**Quyết định:** chỉ giữ bốn source extension đang soạn (`baomoi`, `bilibili`, `bilibili-cn`, `seg18`) trong thư mục nguồn soạn của lane extension.

**Lý do:** đây là các source đang được sửa/test. 188 extension còn lại đã có zip ổn định; giữ source sẽ làm repo phình và tăng nguy cơ lệch với zip.

**Hệ quả:** muốn sửa một extension dạng zip, giải nén vào thư mục nguồn soạn của lane extension rồi dùng studio.

## 2026-10-21 — Xoá mock book source

**Quyết định:** xoá 246 mock source; giữ 5 source thật; đưa 2 source `sangtacviet` vào `legado/books/skipped/`.

**Lý do:** mock làm `sources.json` phình, gây lỗi import và che mất source thật. Hai source `sangtacviet` chưa được dùng/kiểm chứng nên không đưa vào aggregate.

**Hệ quả:** `sources.json` chỉ còn 5 source; muốn bật lại sangtacviet thì chuyển file ra khỏi `skipped/` và rebuild.

## 2026-10-21 — Xoá bộ tool cũ, dùng studio làm tool duy nhất

**Quyết định:** xoá toàn bộ `ext-novela/` (gồm script CLI đóng gói cũ), giữ studio của lane extension.

**Lý do:** hai tool chồng chức năng; script CLI cũ, đường dẫn Windows, không còn được dùng. `studio` đã hỗ trợ test/install/pack/scan/push.

**Hệ quả:** trước khi xoá đã cứu 4 file context sang thư mục tài liệu tham chiếu của lane extension. Các lệnh của script CLI cũ trong tài liệu không còn hiệu lực; dùng `studio`.

## 2026-10-21 — Sửa web catalog theo dữ liệu

**Quyết định:** bỏ `sourcesData` hardcode và UI chọn/bulk cài mock; web fetch `plugin.json` và render 192 extension.

**Lý do:** dữ liệu hardcode lệch catalog, chứa source đã xoá và làm web phình >100 KB. Bulk install mock không còn ý nghĩa sau khi xoá mock.

**Hệ quả:** web cần HTTP server; thêm tab `Trung Quốc`; card không còn checkbox; mỗi card có nút cài và link nguồn.

## 2026-10-21 — RSS Báo Mới dùng `ruleContent` JS

**Quyết định:** tạo `legado/rss/baomoi.json` với 17 tab, `ruleDescription` rỗng, `ruleContent` JS parse `__NEXT_DATA__`, UA desktop.

**Lý do:** HTML server trả về không ổn định; dữ liệu bài nằm trong JSON Next.js. `ruleDescription` không rỗng từng làm app bỏ qua `ruleContent`.

**Hệ quả:** RSS doc nằm ở `docs/legado/rss.md`; source JSON là artifact, không hardcode nội dung bài.

## 2026-10-21 — Thêm RSS Truyện QQ

**Quyết định:** thêm `legado/rss/truyenqq.json` cho `https://truyenqqko.com`, feed chapter mới; content là ảnh chapter.

**Lý do:** extension Truyện QQ đã có trong catalog nhưng chưa có RSS; site có danh sách chapter mới và ảnh chapter tải trực tiếp.

**Hệ quả:** aggregate RSS còn 2 source; `ruleLink` trỏ thẳng chapter mới nhất; `ruleContent` parse ảnh `img.lazy` và chuẩn hoá host CDN cũ. Đã cài lên máy qua `saveRssSources` và debug trên máy: 42 item, 32 ảnh chapter.

## 2026-10-21 — Chuẩn hoá metadata extension

**Quyết định:** chuẩn hoá 137 extension không mã hoá về author `Thiên Thư Các`, description theo type (`Truyện chữ`, `Truyện Trung`, `Truyện tranh`, `Phim`), tăng version thêm 1 và đồng bộ entry root với metadata trong zip. Giữ nguyên toàn bộ metadata gốc của 55 zip có `metadata.encrypt: true`.

**Lý do:** metadata của extension mã hoá là khoá/salt giải mã; đổi author/version/description có thể làm extension crash. Không thể vừa chuẩn hoá các trường này vừa giữ extension hoạt động nếu không có khoá gốc.

**Hệ quả:** 137 extension đồng nhất; 55 extension mã hoá giữ author/version cũ. Root/zip của 137 extension khớp nhau; nội dung zip ngoài `plugin.json` không đổi. Validator pass.

## 2026-10-21 — Quy tắc cập nhật

- Book source: sửa file trong `legado/books/`, chạy `python3 tools/cli/novela.py build`.
- Extension: sửa source, chạy studio `pack`; không sửa zip bằng tay.
- RSS: sửa source, cập nhật aggregate tay, chạy validator.
- Trước commit: `python3 tools/cli/novela.py validate`.

## 2026-10-21 — Sửa icon lỗi định dạng và icon thiếu

**Quyết định:** decode 31 file `.png` thực chất là ICO/JPEG/WebP rồi encode lại PNG; bổ sung icon cho `uukanshu.cc` và `m.xtyxsw.org`; đồng bộ `icon.png` trong 33 zip với root icon. Giữ logo Bilibili Trung Quốc hiện tại (logo xanh chính thức, đã đổi ở commit `2fbf83a`).

**Lý do:** app có thể không decode được favicon ICO/JPEG/WebP khi đuôi là `.png`, dẫn tới icon trống hoặc sai. Hai extension thiếu hẳn icon; một số zip thiếu `icon.png`.

**Hệ quả:** 192/192 extension có icon PNG; root và zip khớp byte; validator pass 0 lỗi. Metadata của 55 zip mã hoá vẫn giữ nguyên.

## 2026-12-05 — Xoá toàn bộ nguồn đã xuất bản, repo chỉ còn cách làm nguồn

**Quyết định:** xoá 194 extension (`extensions/zips` 9 623 998 B + `extensions/icons` 5 459 585 B + 91 file
`extensions/sources` 447 112 B), **10** book source JSON (`legado/books`, 286 789 B; cả folder 11 file / 287 191 B
tính luôn README), **3** file JSON RSS (`legado/rss`, 11 299 B; cả folder 4 file / 12 024 B tính luôn README),
`skill-tao-nguon-legado/` (bản skill cũ, đã được thay bằng kit `.agents/skills/`),
`plugin.json` (91 589 B, 194 entry), `sources.json` (62 909 B), `yckceo_sources.json` (1 315 193 B, 4 809 nguồn của người khác)
và `index.html` (28 698 B). Tổng **502 file / 17 427 611 B**. Trước khi xoá, đẩy branch + tag
`backup/pre-cleanup-20261205` (commit `5efb7b2d2`, **545 file / 71 601 891 B**).

**Lý do:** repo public chứa hàng trăm nguồn của site khác và một file tổng hợp 4 809 nguồn nhặt từ nơi khác; người dùng
muốn repo sạch, chỉ giữ lại quy trình + công cụ + dữ liệu từ điển của app.

**Hệ quả:** app không còn tải được catalog nào từ repo này cho tới khi dựng lại; `plugin.json` và `sources.json` được
tạo lại dưới dạng rỗng; validator chuyển từ "pass 0 lỗi" sang báo lane trống (chỉ đúng cho tới thời điểm viết hai mục
bên dưới). Khôi phục:
`git checkout backup/pre-cleanup-20261205`.

## 2026-12-05 — Tái cấu trúc thành hai lane nguồn sách / lane extension, gộp skill về MỘT folder

**Quyết định:** (1) gộp ba skill Legado thành một folder `legado/skill/` — **28 file / 211 383 B** (kit 20/156 017 +
`creation` 3/31 283 + `devtools` 4/20 996 + `README` 1/3 087, đã trừ phần byte rút gọn khi sửa link nội bộ);
(2) copy nguyên trạng bộ kit extension của tác giả khác @ commit `6538d15` vào thư mục skill của lane extension —
**383 file / 3 721 815 B**, kèm một file ghi nguồn (**3 216 B**) vì repo gốc **không có LICENSE**; (3) đổi tên
`extensions/` → thư mục lane extension (`git mv extensions/studio <lane>/studio`, sửa 3 hằng đường dẫn trong
`studio.js`: `studio.js` 34 642 → 34 664 B) và `catalog.py` (`ZIPS_DIR`, `ICONS_DIR`, làm `index.html` thành tuỳ chọn:
7 781 → 7 964 B); (4) tạo catalog root `{metadata, data: []}` (208 B) + `sources.json` `[]` (3 B) bằng
`catalog.py build`.

**Lý do:** yêu cầu "một thư mục skill Legado, một thư mục skill cho bộ kit extension kia, hai mục chứa hai nguồn riêng".
Để `studio/` ở `extensions/` thì lane extension vẫn bị tách làm hai chỗ; `studio.js` suy mọi đường dẫn từ `__dirname`
nên chỉ cần sửa hằng số là dời được an toàn.

**Hệ quả:** repo còn **458 file / 58 092 362 B** (từ 65 file / 54 341 972 B); `.agents/` chỉ còn 2 file; URL zip/icon
trong catalog phải dùng đường dẫn raw theo thư mục lane mới, entry cũ trong bản backup trỏ `extensions/` nên chết;
folder `extensions/` và `.agents/skills/` biến mất, vì vậy các tham chiếu cũ chỉ còn hợp lý trong `memory/episodic/`.
**Đính chính cho lượt sau:** toàn bộ lane extension này đã bị gỡ hẳn ở mục kế tiếp, nên các hằng số và đường dẫn nói
trên không còn tồn tại.

## 2026-12-05 — Gỡ hoàn toàn lane extension khỏi repo

**Quyết định:** xoá sạch lane extension: thư mục kit + studio **393 file / 3 770 924 B**, tài liệu tương ứng trong
`docs/` **7 file / 27 974 B**, catalog root `{metadata, data[]}` **208 B**, và trang hướng dẫn đăng chợ **7 676 B**
trong `legado/skill/references/`. Bỏ luôn phần kiểm catalog extension (`ZIPS_DIR`, `ICONS_DIR`, `index.html`) khỏi
`tools/cli/novela.py`; script còn lại đúng hai hàm kiểm book source và RSS source. Trước khi xoá, đẩy tag
`backup/pre-...-20261205` (commit `9051fcd`, **480 file / 58 729 554 B**).

**Lý do:** người dùng yêu cầu rõ và xác nhận lần hai — repo chỉ còn là xưởng làm nguồn Legado, không giữ lại kho
kit, studio hay tài liệu của hệ extension nào khác.

**Hệ quả:** repo còn **78 file**; `plugin.json` biến mất nên app chỉ cài được nguồn qua `sources.json` và
`legado/rss/sources.json`. `python3 tools/cli/novela.py validate` vẫn trả `OK: 0 errors, 0 warning(s)` và
`python3 tools/cli/novela.py build` tái tạo đúng `sources.json` **292 433 B / 19 phần tử** — hợp đồng Legado không đổi.
Tên lane extension không còn xuất ở bất kỳ file nào (`git grep -in` trả 0 dòng); ai cần lại nội dung đó thì lấy từ tag
backup nói trên.

## 2026-12-05 — Dựng lại toàn bộ nguồn Legado từ kho nguồn đã kiểm chứng

**Quyết định:** không viết lại rule từ đầu, mà copy nguyên bộ nguồn Legado đã chạy thật trên điện thoại ở repo
`hongtrantiende/novela-md3` (commit `eac542e88`, thư mục `.qoder/sources/`) vào `legado/`: **19** book source JSON
(**284 812 B**, 896 tab khám phá, 642 `{{page}}`, 156 `@js:`) và **2** RSS source (**18 948 B**: `manga18fx-rss`
10 875 B, `sang-tac-viet-rss` 8 073 B) kèm aggregate `legado/rss/sources.json` **19 177 B**; rebuild `sources.json`
root thành **292 433 B / 19 phần tử**. Loại `sang-tac-viet.pristine.json` vì đó là bản đối chiếu, không phải nguồn hợp lệ.

**Lý do:** yêu cầu là "làm lại toàn bộ cho nguồn legado". Rule viết lại theo suy đoán sẽ đánh mất các bẫy đã tốn công
tìm ra (tab flexbox, `&&` nối tab, `ruleContent` rỗng để mở WebView, `@css:` đứng sau `||`). Bản copy là nguồn đã
được test qua cầu nối app, nên thứ cần dựng lại là kho chứa và tài liệu, không phải rule.

**Hệ quả:** `legado/` thành lane đầy đủ (**53 file** gồm 2 README + aggregate), app cài từ repo này có ngay 19 nguồn
sách và 2 nguồn RSS. Hai phát hiện buộc sửa công cụ:

- File RSS xuất từ app là **array một phần tử**; phải bóc ra object trước khi đặt vào `legado/rss/`, nếu không
  validator báo "source must be an object".
- `validate_rss()` bắt `ruleContent` phải là `@js:`, nhưng `manga18fx-rss` để trống `ruleContent` **có chủ đích**:
  khi rỗng, app mở article bằng WebView của chính nguồn RSS — nơi `preloadJs` có biến `java` để gắn nút
  "+ Thêm vào kệ". Luật nới thành "`ruleContent` rỗng HOẶC bắt đầu bằng `@js:`". Sau đó
  `python3 tools/cli/novela.py validate` trả `OK: 0 errors, 0 warning(s)`.

## 2026-12-16 — Web xem kho nguồn đọc thẳng raw theo nhánh, không sao chép dữ liệu

**Quyết định:** thêm lane phụ `web/` gồm **4 file tĩnh** (`index.html` 152 dòng / 6 804 B, `styles.css` 684 dòng / 17 135 B,
`app.js` 727 dòng / 25 347 B, `icon.svg` 49 dòng / 13 591 B; cả thư mục **62 877 B**) và workflow `.github/workflows/web.yml` (33 dòng / 615 B)
chỉ đăng đúng thư mục `web/` lên GitHub Pages.
Trang **không** chứa bản sao dữ liệu nguồn: mỗi lần mở hoặc bấm Làm mới, nó fetch
`sources.json` + `legado/rss/sources.json` từ `raw.githubusercontent.com/<owner>/<repo>/<nhánh>/...`;
nhánh chọn ngay trên trang (mặc định `main`); `owner`/`repo` tự suy từ URL khi trang chạy trên Pages, nên đổi tên repo
không làm hỏng trang.

**Lý do:** yêu cầu là "update nguồn thì web cũng update". Nếu web ăn một bản JSON do script sinh ra thì mỗi lượt sửa
nguồn phải chạy thêm bước build và có thêm một chỗ lệch dữ liệu; đọc thẳng hai aggregate sẵn có (`catalog.py build`
đã lo phần đó) thì web đúng bằng repo, trễ tối đa theo cache CDN của raw. Chọn `raw.githubusercontent.com` vì header
`access-control-allow-origin: *` đã đo trực tiếp (`HTTP/2 200`, `cache-control: max-age=300`), nên fetch từ Pages
hoặc từ file mở cục bộ đều chạy.

**Hệ quả:**

- Đẩy nguồn lên nhánh nào là trang thấy nhánh đó, không cần dựng lại web. Số đo trên nhánh làm việc
  `qoder/general-session-p5340j` @ `539e1de`: **33** thẻ nguồn (**31** sách + **2** RSS), **1374** tab Khám phá
  (**1314** tab tĩnh của sách, khớp README, + **60** tab RSS), **976** chỗ `{{page}}` (**916** của sách, khớp README),
  **305** khối `@js:`, **574 kB** dữ liệu. Đổi ô Nhánh sang `main` ra **21** nguồn — chứng minh trang bám theo nhánh.
- Cách đếm tab phải theo định nghĩa đã chốt ở `legado/skill/experience.md` §31 (`exploreUrl` là `@js:` thì coi là
  tab động; mảng JSON đếm phần tử; chuỗi tĩnh lấy max(số dòng tách theo xuống dòng và `&&`, số `::`)). Đếm theo
  newline thuần chỉ ra **65** tab thay vì **1314** vì `damconuong` nối **207** tab bằng `&&` trên một dòng và
  `novel-sound`/`lcread` dùng mảng JSON.
- Trang chỉ có ích khi Pages được bật. `configure-pages@v5` với `enablement: true` vẫn fail bằng
  `Create Pages site failed - Resource not accessible by integration (403)`, và bot cũng không được
  `workflow_dispatch` hay rerun (cùng 403) — quyền của app cài đặt không đủ cho trang Settings.
  Chủ repo phải tự bật một lần: **Settings → Pages → Source = GitHub Actions**; sau đó mỗi push `main` chạm
  `web/**` là deploy. Đã bật 16-12, API trả `build_type: workflow`, `html_url: https://hongtrantiende.github.io/novela-sources/`.
- Repo đã đổi tên sang `hongtrantiende/novela-sources`; GitHub vẫn redirect cho tên cũ nên cả hai URL raw đều
  trả **200**, nhưng docs và link mới phải ghi tên mới.
- Hai lỗi từng gặp khi test: `hidden` bị `display:flex` của `.drawer`/`.toolbar` đè (phải thêm
  `[hidden] { display: none !important; }`), và `checked: false` qua `setAttribute` vẫn bật tick (phải bỏ hẳn
  thuộc tính khi giá trị `false`). Harness jsdom **24** kiểm tra (thẻ, thống kê, tìm, lọc loại, chip nhóm, sắp xếp,
  chọn nhiều, tải file, drawer + copy khối, link import, đổi nhánh, nhánh sai báo lỗi) đều đạt.
- Giao diện được làm lại theo trang `novela-app`: cùng token màu (`#980824`, giấy ấm, dark mode `#141014`), cùng bộ
  chữ Fraunces + Be Vietnam Pro, bố cục hero giữa + dải số liệu + lưới thẻ + drawer phải. Markup đổi nhưng mọi hook
  chức năng giữ nguyên (`#grid [data-open]`, `[data-copy]`, `[data-save]`, `[data-pick]`, `#filters .chip`,
  `[data-sel]`, `#dBody [data-copytext]`, `[data-copyfull]`), nên harness cũ vẫn chạy đúng sau khi sửa.
- Màu và icon lấy đúng bản gốc `novela-app`: nút chính đỏ đặc `#980824` (dark `#b31233`), chữ nút `#fff6f4`,
  không dùng gradient; icon dùng lại `favicon.svg` của app (13 591 B) làm favicon và mark ở đầu/chân trang,
  thay cho ô chữ "N" tự vẽ.

## 2026-12-19 — Thiết kế lại layout theo mô hình Ext-Vbook

**Quyết định:** đưa skill chuẩn về `.agents/skills/legado-source-kit/` và giữ
`.qoder/skills/legado-source-kit/SKILL.md` làm con trỏ mỏng (bỏ ignore cả `.qoder/`, chỉ ignore
`.qoder/settings.local.json`). Tách `templates/` ra root theo loại nguồn: `book/{text,audio,comic,video}.json`
(bookSourceType 0/1/2/4), `rss/default.json`, `snippets/` (4 khuôn `@js:`/exploreUrl cũ), cùng
`expectation-table.md` (harness đặt ở `tools/devtools/`). Gom tool vào `tools/`: `cli/novela.py` (create/build/validate/verify/
web/encrypt), `cli/catalog.py` (logic dựng + kiểm), `devtools/` (3 script cầu nối), `web/updated.mjs`,
`legacy/` (4 script `stv_*.mjs`), giữ `tools/encrypt_source.py`. `scripts/catalog.py` và `scripts/web_updated.mjs`
còn lại chỉ là wrapper tương thích; workflow web dùng đường dẫn mới.

Giữ nguyên mọi entrypoint dữ liệu: `legado/books/`, `legado/rss/`, `legado/rss/sources.json`, `sources.json` ở root,
deep link và raw URL không đổi. `novela.py build` nay sinh lại cả `sources.json` và `legado/rss/sources.json`.

**Lý do:** người dùng thấy layout của repo `hongtrantiende/Ext-Vbook` gọn và muốn kho này theo cùng khuôn:
skill chuẩn một chỗ có con trỏ Qoder, template theo type, CLI/tool gom một thư mục, docs và README hướng dẫn rõ.

**Hệ quả:** số nguồn/aggregate không đổi (55 book source, 0 RSS); mọi lệnh cũ qua `scripts/catalog.py` vẫn chạy
nhờ wrapper; tài liệu, skill và `references/` đã trỏ đường dẫn mới. Số đo 19-12-2026:
`.agents/skills/legado-source-kit/` **19 file / 470 259 B**, `templates/` **12 file / 18 192 B**,
`tools/` **11 file / 47 433 B** (chưa tính `__pycache__`), `legado/books/` **55 JSON / 1 721 020 B**,
`sources.json` **55 phan tu / 1 735 812 B**.
