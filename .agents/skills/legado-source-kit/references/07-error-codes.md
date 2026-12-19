# 07 — Bảng mã lỗi: mỗi lỗi gắn với TRƯỜNG rule và BIÊN pháp sửa

Lấy cảm hứng từ `Narylr350/book-source-creator-skill` (`validator-integration.md` 22 124 B, mỗi lỗi có
`errorCode` + `failedField` + fix boundary). Quy ước của ta: khi báo cáo (log, `bookSourceComment`, docs)
**phải nêu mã + trường + số đo**, không viết "rule sai".

## Nhóm A — Không phải lỗi rule (đừng sửa rule khi gặp nhóm này)

| Mã | Dấu hiệu đo được | Kết luận & xử lý |
|---|---|---|
| `HTTP_BLOCKED` | 403/503/CF challenge từ sandbox | thử UA thật + cookie; nếu vẫn chặn → đo qua máy (§14) |
| `TLS_HANDSHAKE_FAIL` | điện thoại không bắt tay TLS với domain | **đổi domain**, không đổi rule (ca `docln.net` → `docln.sbs`) |
| `CAPTCHA_DETECTED` | trang kết quả là captcha | app cũng gặp vậy, không phải lỗi rule |
| `DEAD_CARD` | `/book/<id>/` và `/catalog/` đều **404** | thẻ chết của site (đo `108335933136965`); ghi chú, **không** thêm fallback |
| `BRIDGE_UNREACHABLE` | 401 / 530 / WS đóng ngay | xem 06 §C |
| `SITE_DEAD_ON_PHONE` | debug đứng im rồi in `java.io.InterruptedIOException: timeout` sau đúng **60,016 s**, **không** có dòng `Lấy thành công` nào | site chết hoặc chặn từ mạng điện thoại, **không phải lỗi rule** (đo 09-12 với `damconuong.help`: cùng cầu nối, `lcread` 1,179 s và `hentaiz` 0,969 s vẫn ra kết quả). Đổi domain trước, đừng đổi selector |
| `EMPTY_TAB_BY_DESIGN` | tab trả 0 khi thiếu cookie hoặc tab không phân trang | bỏ tab khỏi `exploreUrl` (§15) |

## Nhóm B — Search / Explore

| Mã | Trường | Dấu hiệu | Sửa |
|---|---|---|---|
| `SEARCH_EMPTY` | `searchUrl` | 0 kết quả | kiểm `{{key}}`, bảng mã, path |
| `SEARCH_SELECTOR_EMPTY` | `ruleSearch.bookList` | selector khớp 0 node | đếm lại bằng bs4 trên HTML thật |
| `BOOK_URL_EMPTY` | `ruleSearch.bookUrl` | có thẻ nhưng không ra link | kiểm selector `a[href^=...]` |
| `BOOK_URL_MALFORMED` | `ruleSearch.bookUrl` | link không phải URL chi tiết | siết `^/book/` hoặc nối host trong `@js:` |
| `EXPLORE_TAB_MERGED` | `exploreUrl` | nhiều tab thành 1 tab | dùng mảng JSON, không dùng chuỗi `&&` |

## Nhóm C — Info

| Mã | Trường | Dấu hiệu | Sửa |
|---|---|---|---|
| `DETAIL_SELECTOR_EMPTY` | `ruleBookInfo.*` | rỗng tên/tác giả | đo ≥ **8** trang; nếu site có nhiều template → khối CSS chung làm nhánh đầu |
| `META_NOT_STABLE` | `ruleBookInfo` | chỉ **3/8** trang có `og:novel:*` | **cờ đỏ**: đừng ăn từ meta; để meta sau `||` |
| `DETAIL_TOC_URL_EMPTY` | `ruleBookInfo.tocUrl` | mở được sách nhưng không có mục lục | selector `a[href$="/catalog/"]@href`, hoặc suy URL trong `@js:` |
| `COVER_PLACEHOLDER` | `ruleBookInfo.coverUrl` | mọi sách cùng một ảnh | chặn URL đệm bằng cặp `##` (đo 1 291 B vs 42 809 B) |
| `JUNK_IN_LASTCHAPTER` | `ruleBookInfo.lastChapter` | lẫn nhãn nút | thêm nhánh `^(?:rac)` vào **cùng một cặp** `##` |

## Nhóm D — Toc

| Mã | Trường | Dấu hiệu | Sửa |
|---|---|---|---|
| `TOC_SELECTOR_EMPTY` | `ruleToc.chapterList` | không khớp gì | đổi marker; từ `.112` tiền tố `@CSS:` được cắt **riêng cho từng nhánh** (`normalizeCssBranch:147`, gọi ở `:137` và `:186`) nên nhánh sau `||` vẫn chạy, không cần lặp lại tiền tố |
| `TOC_404_FAKE_URL` | `bookUrl` đưa vào debug | **mọi** trường `ruleBookInfo` rỗng rồi mục lục 404 | không phải rule hỏng: URL lạ bị dùng làm cả trang chi tiết lẫn trang mục lục — lấy link sách từ kết quả Search (06 §B) |
| `TOC_EMPTY` | `ruleToc.chapterList` | khớp container nhưng **0** chương | khác với `DEAD_CARD`: thử truyện khác trước khi kết luận |
| `TOC_JS_WRONG_TYPE` | `ruleToc.chapterList` | **0 mục lục, không exception** | `@js:` phải trả `Packages.java.util.ArrayList` |
| `TOC_ORDER_SHUFFLED` | `ruleToc.chapterName` | chương lộn xộn | đọc attribute số thứ tự, sort trong `@js:` |
| `CHAPTER_URL_EMPTY` | `ruleToc.chapterUrl` | tên có, mở chương trắng | |
| `CHAPTER_URL_RELATIVE` | `ruleToc.chapterUrl` | URL không có host | **phải tuyệt đối** (`model/webBook/BookChapterList.kt:238` không bật `isUrl`) |
| `CHAPTER_URL_MISSING_WEBVIEW` | `ruleToc` | site CSR, HTML trần không có link | bật `webView` / đổi nguồn |

## Nhóm E — Content

| Mã | Trường | Dấu hiệu | Sửa |
|---|---|---|---|
| `CONTENT_SELECTOR_EMPTY` | `ruleContent.content` | HTML khớp nhưng thân rỗng | kiểm marker đoạn |
| `CONTENT_ENCRYPTED` | `ruleContent.content` | vài trăm ký tự + mồi "Loading" | giải AES/DES trong `@js:` (04 §Lớp 2) |
| `CONTENT_WATERMARK_DIRTY` | `ruleContent` | còn ký tự vô hình / entity | hàm `cl()` ở **mọi** nhánh return (04 §Lớp 3) |
| `CONTENT_SPLIT_PAGE` | `ruleContent.nextContentUrl` | chương bị cắt | thêm `nextContentUrl` |
| `CONTENT_JS_TIMEOUT` | `ruleContent.webJs` | treo ~10 s | bỏ WebJs, giải bằng `Packages.*` |
| `CONTENT_UPSTREAM_500_FLAKY` | `ruleContent.content` | cùng một id, 8 lần gọi ra 6 OK 2 lỗi (`HttpStatusException: Status=500`), ~16% chương | Legado fetch `chapterUrl` **trước** khi chạy rule nên retry trong rule vô ích nếu chính URL đó hỏng — cho `chapterUrl` trỏ một **URL mồi luôn 200** (`/health?cid=<id>`), rồi `ruleContent.content` tự gọi endpoint thật tối đa 5 lần (`experience.md` §36) |

## F. Cách ghi vào log/comment cho dễ truy

`"<MA> | <truong> | <so do>"` — ví dụ thật: `DEAD_CARD | ruleToc.chapterList | 108335933136965 -> /book/ và /catalog/ deu 404`,
`CONTENT_WATERMARK_DIRTY | ruleContent.content | 192 luu entity trong blob 3 850 ky tu`.

## G. Định danh bản build qua stack trace (đo 09-12, bản .113)

Trace trả về từ app release có dạng
`at io.legado.app.model.analyzeRule.AnalyzeRule.evalJS(r8-map-id-<64 hex>:287)`. Khối hex đó chính là giá trị ở dòng
chú thích `# pg_map_id: <64 hex>` đầu file `mapping-<ban>.txt` của lần build tương ứng — `.113` có id
`b4ad5c6e...dc49ec6`, và id này **xuất hiện 0 lần** trong mapping `.112`, nên mỗi bản một id.
Cách dùng: khi người dùng gửi log, so hex với mapping đã lưu để chắc chắn họ đang chạy bản nào.
Số dòng sau dấu `:` **không phải** dòng Kotlin — kiểm chứng 09-12: trace báo `AnalyzeRule.evalJS(...:287)` nhưng
`fun evalJS` thật nằm ở `AnalyzeRule.kt:832`, dòng 287 của tệp đó là code khác hẳn. Muốn ra dòng nguồn thật thì
tra cặp dòng trái/phải trong `mapping-<ban>.txt`, đừng mở file Kotlin ở đúng số dòng in ra.

Hai dạng frame cùng xuất hiện trong MỘT trace (đo 09-12): khung giữ tên —
`at io.legado.app.model.analyzeRule.AnalyzeRule.evalJS(r8-map-id-...:287)` — và khung đã đổi tên —
`at za0.o.b(r8-map-id-...:58)`. Khung loại hai bắt buộc tra mapping mới ra lớp thật; mapping của `.113` giữ nguyên
tên nhóm `io.legado.app.help.JsExtensions`, nên các hàm `java.*` trong log nguồn vẫn đọc được ngay không cần tra.
