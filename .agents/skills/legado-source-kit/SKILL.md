---
name: legado-source-kit
description: Bộ quy trình TRỌN GÓI tạo - sửa - test nguồn truyện cho Legado/Novela-MD3, gom từ 18 lượt làm nguồn thật + khảo sát skill bên ngoài. Gom lại ở một chỗ: luật sắt, vòng 5 mốc (Search/Info/Toc/Content/Explore), bảng mã lỗi gắn với từng trường rule, trần của rule engine, bảy lớp chống thu thập + phân loại web khó (403/challenge, TLS chết, captcha, chương khoá VIP), cầu nối điện thoại, ràng buộc ASCII của repo, và kho số liệu 22 file nguồn. Dùng khi: tạo nguồn mới, sửa rule, nguồn trả rỗng, mục lục trống, nội dung bị mã hoá, watermark, site chặn Cloudflare hoặc captcha, debug qua dịch vụ web, đẩy nguồn vào DB máy, đối chiếu DB với file.
---

# Legado source kit — một folder duy nhất cho việc làm nguồn

Folder này là **bản tổng hợp**, gồm cả **nhật ký kinh nghiệm** (`experience.md`, nhận §1–§18 khi chuyển từ
`creation/` sang đây, nay đã tới **§38**) — nghĩa là folder này vừa là quy trình, vừa là **nơi ghi kiến thức mới**.
Những chỗ sâu vẫn giữ nguyên và được dẫn chiếu: `creation/` (viết rule + nguồn mẫu),
`devtools/` (quy trình kết nối máy; script ở `tools/devtools/`), `docs/dev/source-knowledge.md` + `docs/dev/operating-knowledge.md`
(số liệu từng case).

## 0. Ba luật sắt

1. **Không viết selector trước khi ghi giá trị kỳ vọng.** Mỗi mốc phải có bảng "trường → giá trị phải ra" đo từ HTML thật,
   viết ra trước khi đụng vào rule. Không có kỳ vọng thì không có tiêu chí đỗ.
2. **Không sửa selector khi chưa thấy log input/output thật.** Đặt `java.log(...)` (hoặc đọc log cầu nối) ở bước đang hỏng,
   xác nhận chuỗi đi vào và chuỗi đi ra, rồi mới sửa. Sửa mò là nguồn gốc của mọi vòng lặp "đổi selector → vẫn rỗng".
3. **Nguồn chưa chạy đủ 5 mốc trên điện thoại thật thì coi như chưa test.** Harness offline xanh mà máy vẫn hỏng —
   đã xảy ra **3 lần liên tiếp** với cùng một nguồn (watermark sau giải mã, `ruleBookInfo` rỗng, thẻ chết).

## 1. Vòng 5 mốc, theo đúng thứ tự này

```
RED: ghi ky vong  ->  GREEN: viet rule  ->  DO cau noi / harness  ->  SO KHOP  ->  REFACTOR  ->  LUU FIXTURE
```

| # | Mốc | Key cầu nối | Phải ra | Bẫy hay gặp nhất |
|---|---|---|---|---|
| 1 | **Search** | `<từ khoá>` trần | `bookList` > 0, mỗi thẻ có `name` + `bookUrl` | `checkKeyWord` chọn sai (site đẩy tác giả sang khối khác) |
| 2 | **Info** | `URL` tuyệt đối | `name`, `author`, `kind`, `intro`, `coverUrl`, **`tocUrl`** | tin `og:novel:*` (đo Feixingwen: chỉ **3/8** trang có) |
| 3 | **Toc** | `++URL` | `chapterList` > 0, `chapterName` sạch, **`chapterUrl` tuyệt đối** | trả mảng JS thuần → **0** mục lục, im lặng |
| 4 | **Content** | `=URL` | thân chương, **0** ký tự vô hình, **0** entity sót | watermark nằm SAU lớp giải mã; `##` không với tới |
| 5 | **Explore** | `Nhãn::URL` | mỗi tab ra số thẻ = số đo HTML | `exploreUrl` chuỗi `&&` dính 1 tab; `type:"text"` là ô nhập |

Thứ tự có lý do: mốc sau **ăn kết quả** của mốc trước (`bookUrl` → `tocUrl` → `chapterUrl`). Làm ngược thứ tự = đoán.

## 2. Cờ đỏ — thấy là dừng, quay lại bước đo

- Viết xong cả 5 khối rule mới chạy lần đầu.
- Rule Info lấy từ `<meta>` khi mới xem 1–2 trang.
- `chapterList` trả mảng JS hoặc chuỗi nối.
- Hai cặp `##` trong một rule (engine chỉ cắt **một** cặp).
- Lặp lại `@css:` ở nhánh sau `||` (engine đã chấp nhận từ `.112` nên không còn hỏng, nhưng viết thế là thừa — xem 01 §A).
- `chapterUrl` tương đối.
- Pipe stdout của helper cầu nối vào `head`.
- So `dict` DB máy với file JSON mà không trừ 3 khoá app tự bơm.
- Đặt tên nguồn theo thương hiệu trong `<title>` thay vì theo domain.

## 3. Bảng mã lỗi — dùng mã, đừng dùng cảm giác (chi tiết: [references/07-error-codes.md](references/07-error-codes.md))

`SEARCH_EMPTY` · `SEARCH_SELECTOR_EMPTY` · `BOOK_URL_EMPTY` · `BOOK_URL_MALFORMED` · `DETAIL_SELECTOR_EMPTY` ·
`DETAIL_TOC_URL_EMPTY` · `TOC_SELECTOR_EMPTY` · `TOC_EMPTY` · `CHAPTER_URL_EMPTY` · `CHAPTER_URL_MISSING_WEBVIEW` ·
`CONTENT_SELECTOR_EMPTY` · `CONTENT_WATERMARK_DIRTY` · `TOC_JS_WRONG_TYPE` · `HTTP_BLOCKED` · `CAPTCHA_DETECTED` ·
`DEAD_CARD` · `BRIDGE_UNREACHABLE`

Mỗi mã phải kèm **tên trường rule** (`ruleToc.chapterList`) và **biên pháp sửa** — đó là thứ học được từ
`Narylr350/book-source-creator-skill` (22 124 B tài liệu validator) và nó đã cứu đúng ca thẻ chết `108335933136965`.

## 4. Mở file nào khi nào

| Tình huống | Mở |
|---|---|
| Sắp viết rule mà chưa biết engine cắt chuỗi thế nào | [references/01-engine-limits.md](references/01-engine-limits.md) |
| Cần nhớ cú pháp `||` `&&` `##` `<` `$` `{{js}}` `@js:` | [references/02-rule-syntax.md](references/02-rule-syntax.md) |
| Cần danh mục trường JSON của nguồn và 6 khối rule | [references/03-fields.md](references/03-fields.md) |
| Site mã hoá nội dung, chèn watermark, Cloudflare, chặn sandbox | [references/04-anti-scraping.md](references/04-anti-scraping.md) |
| **Gặp web khó: 403/challenge, TLS chết, captcha, chương khoá VIP** | [references/11-hard-sites.md](references/11-hard-sites.md) |
| Viết tab khám phá / searchUrl / phân trang | [references/05-explore-search.md](references/05-explore-search.md) |
| Sandbox bị Cloudflare chắn, không lấy được HTML để khảo sát | [experience.md](experience.md) §29 — ép app in nguyên trang ra log cầu nối |
| Cần bật cầu nối, đẩy nguồn, đọc log, đối chiếu DB | [references/06-device-bridge.md](references/06-device-bridge.md) |
| Debug nguồn sách/RSS trên web, xác nhận đổi URL, kiểm tra nguồn (health API) | [experience.md](experience.md) §51; [creation/SKILL.md](creation/SKILL.md) |
| Báo cáo lỗi / viết `bookSourceComment` | [references/07-error-codes.md](references/07-error-codes.md) |
| Trước khi commit, push, giao file cho user | [references/08-repo-rules.md](references/08-repo-rules.md) |
| Xem kho 30 file nguồn và trạng thái đo | [references/09-source-inventory.md](references/09-source-inventory.md) |
| Xem skill của dự án khác đáng lấy gì | [references/10-external-skills.md](references/10-external-skills.md) |
| Cần mã hoá nội dung nguồn (NVS1) trước khi đưa lên repo công khai | [references/12-source-encryption.md](references/12-source-encryption.md) |
| **Có bài học mới sau một lượt làm nguồn** | **ghi vào [experience.md](experience.md)** — khuôn ở §0 của file đó |
| Cần khuôn `@js:` mục lục xáo trộn / giải AES / tab khám phá | [templates/](../../../templates/) |
| Tạo file nguồn mới từ template, build/validate/verify | `python3 tools/cli/novela.py --help`; [templates/README.md](../../../templates/README.md) |

## 5. Quy trình một lượt làm nguồn (rút gọn còn 8 bước)

1. `curl` trang chủ + 1 trang tìm kiếm + **8** trang sách + 1 trang chương + 2 tab khám phá → lưu vào fixtures.
2. Đếm thẻ thật bằng Python (bs4) **trước** khi chọn selector: `len(soup.select(...))` trên 8 trang, không phải 1.
3. Ghi bảng kỳ vọng (mỗi mốc 3–6 dòng).
4. Viết rule theo khuôn ở [references/02](references/02-rule-syntax.md), dùng templates nếu site khó.
5. Đo offline: bs4 harness mô phỏng `splitRule` + `getResultLast` + `makeUpRule` (xem `01`), Node shim cho `@js:`.
6. Qua máy: `python3 tools/devtools/bridge_debug.py --src ... [--save]` chạy đủ **5** key, log ra file, đọc bằng số.
7. Ghi bài học mới vào [experience.md](experience.md) theo khuôn §0 của file đó, rồi cập nhật
   `docs/dev/source-knowledge.md` + `operating-knowledge.md` + `.qoder/sources/README.md` —
   **mọi khẳng định phải kèm số đo**.
8. Scan `git diff -U0` (0 CJK, 0 emoji, 0 ký tự vô hình), commit ASCII, push **6 nhánh** của repo app
   (`qoder/general-session-kawwbj` + `upgrade/3.26.31/.32/.33/.33-936e786/.34`), `DeliverArtifacts` file nguồn.

## 6. Con số hiện tại (đo 05-12-2026, cập nhật 09-12-2026 sau lượt sync một chiều từ bản gốc, cập nhật 11-12-2026 sau lượt dựng nguồn mới, cập nhật 14-12-2026 sau hai lượt thêm nguồn 13-12 và 14-12)

- **23** tệp JSON trong `.qoder/sources/` của repo gốc = **21** `BookSource` (trong đó 1 bản `*.pristine.json` để
  đối chiếu) + **2** `RssSource` — số của repo gốc, còn lane ở repo này lớn hơn, xem bullet cuối.
- DB máy (đo 09-12 qua cầu nối, APK `3.26.34.113`): **17** nguồn / **764 150 B** — mốc 33 nguồn / 986 141 B hôm
  05-12 không còn đúng. `Feixingwen` order **96**, `Macthu` **97**, `Lcread` **18** (nhãn trên máy là `lcread`),
  `Nmkl` vẫn chưa vào DB.
- Upstream `HapeLee/legado-with-MD3`: `compare/d0ea4ebea...main` = **ahead 0 / behind 0** (số cũ, chưa fetch lại 09-12).
- Folder này (bản sao đã gộp **một** chỗ): **27** file = 1 hub + **11** references + **6** templates + 1 nhật ký
  kinh nghiệm + `creation/` **3** + `devtools/` **4** + 1 `README.md` (đo `os.walk`, 06-12-2026).
- `experience.md`: **226 681 B**, **40** heading (`## 0`, `## 0.1`, `## 1`…`## 40`, không có §20–§21) — mục kế
tiếp là **§41**, ghi theo khuôn §0.
- Tổng byte folder: **450 330 B** / **27** file; riêng phần kit (hub + references + templates + nhật ký)
  **429 334 B** / **23** file; `references/` **11** file = 135 322 B (đo 14-12 bằng tổng `stat -c %s`
  từng tệp; hai số đầu làm tròn vì các số tự tham chiếu đổi mỗi lần sửa tệp).
- Bản gốc `hongtrantiende/novela-md3` (`.qoder/skills/legado-source-kit`): lượt 05-12 đo **20** file / **155 780 B**,
  lượt sync 09-12 đo **19** file / **~174 600 B** — lệch vì repo gốc đã tự sửa giữa hai lượt đo. Phần lệch của bản
  sao ở đây so với bản gốc chủ yếu do đổi link nội bộ khi gộp folder, phần còn lại do bỏ hẳn tài liệu đăng chợ của
  lane đã gỡ.
- Lượt 09-12 copy một chiều từ bản gốc: **9** tệp `references/` (01-08 và 11), `templates/harness_rule.py`, và hai
  mục **§32/§33** của `experience.md` (bản gốc đánh số §24/§25, kèm hai dòng mục lục). **Không** đụng
  `references/09`, `references/10`, `creation/`, `devtools/` — bốn chỗ đó là chữ riêng của repo này, bản gốc không
  có bản tương ứng. Quy trình sync (đã trả giá, xem §22–§23): copy một chiều từ bản gốc rồi `diff -r`, không sửa
  tay từng tệp.
- Fixture cầu nối: `legado/fixtures/<nguon>/2026-12-09-bridge.json` — **4** nguồn `wikicv`, `lcread`, `hentaiz`,
  `damconuong` (**7 830 B**), chép từ `.qoder/sources/fixtures/` của repo gốc. Đây là kết quả đo thật trên điện
  thoại (số sách, số chương, thời gian, độ lệch tệp ↔ DB) để lượt sau đối chiếu **không cần bật cầu nối**.
- Lane nguồn của repo này: `legado/books` **31** JSON / **581 701 B**, `legado/rss` **2** JSON / **18 948 B**;
  chi tiết và bẫy từng nguồn ở `references/09-source-inventory.md`.
- Lượt 11-12-2026 dựng mới `truyendich` (`https://truyendich.me`, tệp thứ **27**): tìm kiếm HTML SSR, Khám phá
  **buộc** chạy API JSON vì trang HTML bỏ qua `?page`, mục lục fan-out `/api/novels/<slug>/chapters?size=200`,
  nội dung là chuỗi rơi JSON AI -> `?edition_type=convert` -> HTML. Năm mốc đo trên máy thật: search **24** sách,
  info **2454 chữ**, toc **2454** chương qua **13** trang API, content **12 392 ký tự**, explore **40** thẻ mỗi tab
  và phân trang thật. Ba lỗi chỉ máy thật mới lộ đã ghi thành `experience.md` **§35** và ba luật mới vào
  `references/01` §B, `references/02` §C, `references/05` §B.
- Lượt 12-12-2026 mở Khám phá + Chi tiết cho `novel-sound` (nguồn vòng trong máy `127.0.0.1:18921`, tệp thứ **28**, **45 398 B**): app
  có `GET /api/v1/category` (**83 708 B**, **194** thể loại, `rule.dim` 4 nhóm) nên Khám phá dựng từ đúng danh mục
  đó: **202** phần tử = **197** tab + **5** hàng nhóm, từ keyword chu Han luu dang percent-code de qua luat chu cam,
  nhan tab tieng Viet co dau va DB giu nguyen. `recommend/homepage` bi loai vi **655 929 / 447 352 / 314 299 B** cho
  **16** sach. Do may: **194/194** tab ra **10** sach, `offset=10`/`20` khong trung trang truoc, chuoi tron ven
  Explore → Info → Toc **963** → Content **2 289 ky tu / 40 dong**. Man chi tiet co khoi **Sach lien quan**:
  `ruleBookInfo.relatedBooks` phai la **mang JSON tinh** (3 module, `718` ky tu), boi app GSON-parse van ban rule nen
  `@js:` bao `Expected BEGIN_ARRAY but was STRING`, va URL module chi thay binding `book` + `page`. Hai ham so moi tu
  vong truoc van dung: khoi `@js:` nhan item JSON dang object chu khong phai chuoi nen URL dong phai noi rule; va
  Legado lay `chapterUrl` truoc khi chay rule nen 500 ngau nhien ~16% phai chong bang URL moi luon 200 + retry trong
  rule. `experience.md` **§36**.
- Lượt 13-12-2026 sửa nguồn **đã cài sẵn** `banshanren` (`https://www.banshanren.org`, tệp thứ **29**, **13 568 B**, kích thước sau lượt sửa escape 14-12):
  thay vì dựng lại rule, kéo object đang chạy bằng `GET /getBookSource?url=` (**6 774 B**, **23** khoá) rồi chỉ đổi
  `bookSourceName` / `bookSourceGroup` / `bookSourceComment` / `exploreUrl`; **5** khối rule giữ nguyên từng ký tự
  (**3** trong đó là `<js>` đọc `script#chapter-data` và nối trang `_2.html`). Khám phá mở **16** tab -> **46** phần
  tử (**41** tab + **5** hàng nhãn), mọi giá trị lọc lấy từ chính thanh lọc của trang và mỗi tab được đo trả sách:
  `/list/` **24** thẻ/trang, `/rank/` **60** sách. Hai bẫy chỉ số đo mới lộ: `order` **thầm lặng rơi về mặc định**
  với mọi giá trị lạ (**13/13** giá trị đoán thêm ra đúng trang `update`, **40 448 B**), nên chỉ có **4** tab sắp
  xếp; `/rank/` **bỏ qua `page`** nên tab bảng xếp hạng phải là URL tĩnh, nếu nối `{{page}}` app sẽ vuốt ra trùng
  mãi. Nhãn tab viết tiếng Việt có dấu, **2** nhóm thể loại liên quan trẻ em bị loại khỏi danh mục. Đo máy đủ năm
  mốc: save **200**, Search **20** sach, Info -> Toc **122** / **2 048** -> Content noi `_2.html`, Explore
  `genre=7` **24** sach, Explore `board=goodnum` **60** sach. `experience.md` **§37**.
- Lượt 14-12-2026 dựng nguồn video mới `languoduanju` (site chữ Hán `sysu.hawtpmjpx.cc`, tệp thứ **30**,
  **18 858 B**, `bookSourceType` **4**, **8** khoi `<js>`): danh sách SSR `div.llb-cell` **17** thẻ/trang trên cả **28** tab; phân trang
  đi theo đường dẫn và `/duanju/1/` trả **404** nên tab dùng biểu thức JS nội tuyến `{{page==1?'':page+'/'}}` — cau
  noi xac nhan app fetch URL **da danh gia** (`/duanju/`, **17** sach), khong phai send nguyen khoi `{ ... }`.
  `?page=2` va `?p=2` tra **cung tap id** voi trang 1. Ba trang `/ranking/*` co **0** the trong than trang (chi
  **18/14/11** muc trong `ld+json ItemList`) nen bo. Anh bia bi CDN ma hoa AES-128-CBC nen `coverUrl` ca ba (kham pha / tim kiem / chi tiet) phai tu tai byte tho bang okhttp3 va tra `data:` URI - xem 04 Lop 8, §39. Video lay tu khoi `<script id="videoInitialData">`: `videoSrc`
  trung `epPlaySrcs[tap dang xem]`, tap o `/video/<id>/ep-<n>/`, tap 1 la duong dan goc, dem tap doc `data-total`.
  Do may du nam moc (Search **17**, Info -> Toc **6** / **3** -> Content m3u8, Explore **17** x3; luu do `customOrder`
  **105**, hang DB **11 432 B**). Khong dat `checkKeyWord`: tu khoa khop chuoi tieu de buoc la chu Han, nen
  de trong de `sources.json` khong nhan them ky tu cam. Cung luot, `banshanren` doi **4** chu Han
  trong `nextContentUrl` sang escape Unicode cua chinh regex JS - luat moi o `references/08-repo-rules.md` muc A.
  `experience.md` **§38**.
- Lượt 14-12-2026 dựng mới `baiduo` (`https://m.baiduo.net`, tệp thứ **31**, **7 998 B**, **25** khoá, **6** khối JS):
  site SSR chữ Hán, không API, không JSON nhúng, không mirror. Một nguồn phải ôm **hai họ markup** cho hai loại danh
  sách nên `bookList` là bộ chọn gộp dấu phẩy `li.rbm-booklist__item, li.rbm-lines__item`; phân trang Khám phá đi theo
  **đường dẫn** `{{page>1?'-p'+page:''}}` vì `?page=` và `?p=` đo ra **cùng 6 id** với trang 1. Ảnh bìa suy theo id —
  `/covers/<id>.jpg` đo **9/9** `200 image/jpeg`, **4/9** dài đúng bằng placeholder **10 457 B**. Đo máy: Explore
  **50** / **31** / **100** sách, Search `Harry` **6** sách, Info -> Toc **119** chương / 2 trang và **279** / 3 trang,
  thêm **85** và **27**, **0** exception. **Trang chương bị Cloudflare khoá theo đường dẫn**: `/story-N-M.html` trả 403
  `cType: managed`, **15** kiểu URL khác đều 404, UA Googlebot và Baiduspider vẫn 403 — `@webJs:` chạy thật trong
  WebView của app (**1,56-2,82 s**, không chạm trần 10 s) nhưng vẫn nhận trang thử thách (**dom=43 895**), nên nguồn
  ship ba tầng đã đo cộng `loginUrl` + `loginUi` **2** nút (mở web, kiểm tra lại) và `ruleContent` trả câu báo tiếng
  Việt khi chưa qua thử thách. Hai phát hiện engine: `<js>` có `return` ở cấp ngoài cùng làm chết cả bước
  (`invalid return #6`), và selector danh sách dùng lại ở trang chi tiết bắt nhầm khối truyện liên quan.
  `experience.md` **§40**.
