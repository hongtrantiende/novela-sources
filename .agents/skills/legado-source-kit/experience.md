# Kinh nghiệm thực chiến khi tạo nguồn Legado (case study: chuyển ext Sáng Tác Việt → nguồn Legado)

Tài liệu này ghi lại **bài học thật** lúc làm nguồn, bổ sung cho `reference.md` (tra trường/cú pháp) và `examples.md` (nguồn mẫu). Đọc khi nguồn "khó": web trả JSON lạ, chặn UA, phân trang, thể loại, hay **nội dung bị mã hoá bằng JS**.

## 0. Cách ghi file này — đọc trước khi thêm mục mới

Đây là **nhật ký kinh nghiệm** của folder `legado-source-kit`. Mỗi lần làm nguồn mà lộ ra điều chưa biết thì
**thêm một mục ở cuối file**, đánh số tiếp theo (mục kế tiếp là **§41**), tên mục nêu thẳng bài học, kèm ngày đo.
Khác biệt với phần còn lại của folder: `references/` chứa **luật tái sử dụng được**, còn file này chứa **vì sao có
luật đó** — triệu chứng, số đo, và cả đường vòng đã lãng phí để lần sau không thử lại.

Khuôn một mục (thiếu dòng "Số đo" thì chưa được coi là đã chứng minh):

    ## N. Bai hoc rut ra trong mot cau (case `ten-site`, dd-mm-YYYY)
    - **Triệu chứng:** cái gì hỏng, app báo gì — gọi tên bằng mã lỗi ở `references/07-error-codes.md`.
    - **Số đo:** byte / ký tự / số thẻ / số mục / md5 / thời gian phản hồi. Không có số thì ghi "chưa đo".
    - **Nguyên nhân thật:** chỉ ra đúng file + dòng nguồn (`AnalyzeByJSoup.kt:514`, `BookChapterList.kt:238`, ...).
    - **Đường vòng đã mất:** những gì đã thử mà không ăn.
    - **Cách sửa:** rule hoặc `@js:` đã chốt, dẫn file nguồn tương ứng trong `.qoder/sources/`.
    - **Chắt sang đâu:** bài học dùng lại được thì thêm luật vào `references/` (hoặc cờ đỏ vào `SKILL.md`)
      rồi ghi lại một dòng trỏ tới đó; chỉ riêng một site thì giữ nguyên ở đây.

Quy ước cứng:
- **Không xoá** mục cũ. Mục nào bị thực tế sau bác bỏ thì sửa ngay trong mục và ghi rõ "đã bác bỏ ngày … vì …".
- Không dán cả trang HTML vào file này — HTML đã có fixture, file chỉ giữ số đo và kết luận.
- Không chữ Hán/Nhật/Hàn, không emoji, không ký tự vô hình trong dòng thêm mới (quét `git diff -U0`, xem `references/08`).

## 0.1. Mục lục nhanh (§1–§40)

| Mục | Bài học | Đã chắt vào |
|---|---|---|
| 1 | Vòng lặp đo–viết–sửa–đo lại | `SKILL.md` §0, §5 |
| 2 | Cài/test nguồn qua dịch vụ web, không cần chạm máy | `references/06` |
| 3 | Cú pháp rule hay vấp (rút từ Sáng Tác Việt) | `references/02` |
| 4 | Web khoá nội dung bằng JS obfuscate | `references/04` |
| 5 | Checklist nguồn khó + lỗi thường gặp | `SKILL.md` §2 |
| 6 | Bài học công cụ (Windows/PowerShell/sandbox/adb) | `references/06` |
| 7 | "Thanh ngang" phân nhóm trong khám phá + dò tham số lọc | `references/05` |
| 8 | Site Hoa sau Cloudflare — 4 cú vấp chỉ máy thật mới lộ (`sto9`) | `references/04` |
| 9 | Bốn lỗi rule dùng chung cho MỌI nguồn | `references/01`, `02` |
| 10 | Đặt tên nguồn theo domain, viết hoa chữ đầu (quy tắc người dùng chốt) | `references/03`, `08` |
| 11 | Ảnh bìa danh sách mờ: fan-out có kiểm soát + memo theo URL (`truyenfull`) | `references/04` |
| 12 | Site Next.js/Tailwind: API JSON đằng sau SSR (`webtruyenchu`) | `references/01` |
| 13 | Header nguồn rò rỉ vào request ảnh/media; mẹo debug cầu nối | `references/06` |
| 14 | Site chặn sandbox tuyệt đối: lấy điện thoại làm proxy fetch (`docln`) | `references/04`, `06` |
| 15 | Moi danh sách nhãn từ API nội bộ + tab không phân trang (`talebed`) | `references/05` |
| 16 | Hai trần cú pháp: `||` không lặp tiền tố engine, `##` chỉ MỘT cặp | `references/01`, `02` |
| 17 | Site tự mã hoá nội dung: trả đúng kiểu, đừng WebView, đừng tin `og:` (`feixingwen`) | `references/01`, `04` |
| 18 | Ba thứ đáng lấy từ skill tạo nguồn của dự án khác | `references/10` |
| 19 | Web khó: gọi đúng tên lớp chặn trước khi đụng rule, captcha thì dừng | `references/11` |
| 22 | Chép skill sang repo khác: `.agents/skills/` + README ghi rõ bản sao, đừng sửa 27 file | `references/10` mục E |
| 23 | Tái cấu trúc repo nguồn thành 2 lane + đường dẫn suy từ `__dirname` là thứ phải sửa khi dời folder | `references/10` mục E |
| 24 | Nguồn audio đầu tiên: 3 lỗi chỉ máy thật mới lộ (`metruyenaudio`) | `references/09` |
| 25 | Nguồn video đầu tiên tự dựng: payload RSC, segment giả dạng ảnh, bẫy `//` trong rule (`tutienhoi`) | `references/09` |
| 26 | Blob SSR không đóng ở `</script>`; play-info ra DASH thì tìm cửa `fallback-play-info` MP4 (`hongguoduanju`) | `references/09` |
| 27 | Tab sắp xếp trong màn Tìm kiếm là cơ chế có sẵn của `searchUrl` nhiều nhãn (`sangtacviet`) | `references/09`, `docs/legado/books.md` |
| 28 | Trên fork này, chế độ tìm kiếm phải nhét vào **chính từ khoá**, không phải nhãn hay biến nguồn (`sangtacviet`) | `references/09`, `docs/legado/books.md` |
| 29 | Sandbox bị Cloudflare chắn thì cầu nối máy thật + `@js:` dump `String(result)` là con mắt duy nhất (`twkan`) | `references/09`, `references/11` |
| 30 | Nhãn ô nhập trong màn đăng nhập là **khoá chính** nối `loginUi` – `loginUrl` – `ruleBookInfo.init`; tên có dấu thì cầu nối giữ nguyên (`alicesw`) | `references/09`, `docs/legado/books.md` |
| 31 | Sửa nguồn người dùng đang chạy thì lấy base từ DB máy (15/25 trường lệch); captcha là cửa thật nên form phải lùi về WebView; header `java.post` cần `HashMap`; binding phải `typeof` trước khi tin; "đăng xuất" phải gọi `ajax=logout` của site; tuỳ chọn của người dùng phải lưu `loginInfoMap` chứ không phải `java.put` (`sangtacviet`) | `references/03`, `references/09`, `docs/legado/books.md` |
| 32 | Dựng lại kho nguồn = chép bản đã kiểm chứng + sửa công cụ theo thực hành; fetch trước push; số tự tham chiếu phải thay đẳng byte | `references/09`, `references/10` mục E |
| 33 | Nguồn từ ứng dụng có HTTP vòng trong máy: phân biệt "cổng chặn im lặng" với "không có dịch vụ", và ba cái bẫy khi dựng probe | `references/06`, `references/11` |
| 34 | `java.get` đổi kiểu trả theo số tham số: bản một tham số là ô nhớ trả chuỗi rỗng, bản hai và ba mới là HTTP và trả Response Jsoup; non-2xx ném exception | `references/03`, `references/06` |
| 35 | Ba chỗ chỉ máy thật mới thấy trên nguồn Next.js: giá trị JSON vào `@js:` là List, ConsString trong header làm nhánh rơi chết im, SSR bỏ qua `?page` (`truyendich`) | `references/01`, `references/02`, `references/05` |
| 36 | Nguồn HTTP vòng trong máy: chữ ký refused/timeout/200 phân biệt app chưa bật - đóng băng nền - tiền canh; read route không cần mã năng lực; directory một request cho 1 086 chương; 500 ngẫu nhiên ~16% phải retry trong rule; `@js:` không nhận item JSON thành chuỗi ; Khám phá dựng từ 194 thể loại thật của `api v1 category` (202 phan tu) sau khi bo 24 tu keyword tu nghi; `relatedBooks` phai la mang JSON tinh vi GSON khong chay `@js:` (`novel-sound`) | `references/01`, `references/07`, `references/11` |
| 37 | Nguồn đã cài sẵn trong app thì sửa từ bản `GET /getBookSource?url=`, không dựng lại rule; từ khoá lọc phải lấy từ HTML của chính trang và phải đo từng tab: `order` lạ âm thầm rơi về mặc định (13/13), `/rank/` bỏ qua `page` nên tab xếp hạng để URL tĩnh, `genre=23` chỉ 10 sách vẫn là tab thật (`banshanren.org`) | `references/05`, `references/06`, `references/09` |
| 38 | `exploreUrl` chạy được JS nội tuyến: trang có `/2/` mà `/1/` bị 404 thì dùng `{{page==1?'':page+'/'}}`, cầu nối xác nhận app fetch URL ĐÃ đánh giá; `?page=` có thể bị bỏ qua hoàn toàn (2/2 phép thử trả cùng tập id); trang chỉ có `ld+json ItemList` mà không có thẻ nào trong thân (`/ranking/` 0 the) thì không ăn chung bộ rule; blob `videoInitialData` có `videoSrc` trùng `epPlaySrcs[tap hien hanh]` (`sysu.hawtpmjpx.cc`) | `references/02`, `references/05`, `references/09` |
| 39 | Ảnh bìa bị CDN mã hoá AES bằng khoá tĩnh — `data:` URI sinh trong rule, và okhttp3 là cửa duy nhất
| 40 | Cloudflare khoá **theo đường dẫn**: `m.baiduo.net` mở toàn bộ danh sách + mục lục + bìa nhưng mọi `/story-N-M.html` trả 403 `cType: managed`; `@webJs:` chạy thật trong WebView của app (1,56-2,82 s, không chạm trần 10 s) mà vẫn nhận trang thử thách ⇒ ship ba tầng đã đo + hai nút mở web/kiểm tra; kèm `return` ngoài cùng trong `<js>` làm chết cả bước (`invalid return #6`) | `references/01`, `references/03`, `references/05`, `references/09`, `references/11` |
     lấy byte thô trên máy (`sysu.hawtpmjpx.cc`) | `references/03` §H mục 12, `references/04` Lớp 8, `references/05` mục E |

## 1. Quy trình làm việc hiệu quả (vòng lặp test–sửa)
1. **Đảo ngược endpoint trước, viết rule sau.** Mở DevTools (F12 → Network) trên trang thật, tìm API mà chính web gọi: tìm kiếm, danh mục, chi tiết, danh sách chương, nội dung. Ghi lại URL + tham số + header cần thiết.
2. **Thử endpoint ngoài app trước** (Node/`curl`/trình duyệt) để chắc nó trả đúng dữ liệu, rồi mới bỏ vào rule. Node rất handy để kiểm nhanh nhiều tham số (vd thử `?find=` vs `?findinname=`, `&p=1` vs `&p=2`).
3. **Sửa → test qua debug app → lặp.** Đừng đoán; mỗi rule chạy qua debug cho thấy đúng phần tử nào trả rỗng.
4. **Chú ý chặn tần suất (rate limit):** gọi web quá nhiều từ PC sẽ bị chặn. Khi đó **dùng debug trên chính điện thoại** (máy có IP/UA thật) thay vì spam từ PC.

## 2. Cài & test nguồn qua Dịch vụ web (không cần thao tác trên máy)
- App chạy **HTTP ở cổng `webPort` (mặc định 1122)** và **WebSocket ở `port+1` (1123)**.
- Endpoints hữu ích:
  - `POST /saveBookSource` — body là **MỘT** BookSource JSON (upsert theo `bookSourceUrl`). `POST /saveBookSources` — mảng.
  - `GET /getBookSource?url=<bookSourceUrl>` — đọc lại 1 nguồn (để sửa vòng tròn: get → đổi field → save).
  - `GET /getBookSources` — danh sách.
- **Debug qua WebSocket** `ws://<IP>:1123/bookSourceDebug`, gửi `{"tag":"<bookSourceUrl>","key":"<...>"}`. `key` quyết định chế độ:
  - URL tuyệt đối → **Info** (kèm Toc).
  - có `::` → **Explore**.
  - `++<URL>` → **Toc**. `--<URL>` → **Content**.
  - còn lại → **Search** (theo từ khoá).
- Log debug **tiếng Việt** → ghi ra file **UTF-8** rồi đọc (console Windows hay hiện `???`).
- **Lưu ý cache:** web-service ghi thẳng DB nhưng app đang chạy **cache danh sách nguồn trong bộ nhớ** → **force-close app** để UI thấy thay đổi; còn **debug WS đọc DB trực tiếp** nên thấy ngay.
- Gỡ lỗi nhanh bằng PowerShell: giữ 1 script `ws_debug.ps1` (gửi key, nhận message tới khi CLOSE). Chạy script `.ps1` và `adb` thường cần **chạy ngoài sandbox** (Access denied trong sandbox).

## 3. Những cú pháp rule hay vấp (rút ra từ STV)
- **CSS tin hơn XPath ở đây:** `@CSS:.booksearch` ăn; XPath `contains(@class,...)` trả 0 → ưu tiên CSS theo class.
- **Từ khoá tìm kiếm phải đúng tham số web dùng.** STV: web "Tìm từ khóa" gửi `findinname=` (tìm theo TÊN); dùng `find=` (tìm rộng: tên+tác giả+tóm tắt) cho kết quả **khác web**. → `searchUrl=.../searchBooks?findinname={{key}}&p={{page}}`.
- **Phân trang:** tham số là `&p=<page>` (1-based); `&skip=` **không** đổi kết quả. Cứ bỏ `&p={{page}}` vào `searchUrl`/`exploreUrl`. Fork này **không** có field `canLoadMore` trong rule — UI tự nạp trang kế tới khi `isEnd`.
- **`exploreUrl` PHẢI dùng mảng JSON** `[{"title":"..","url":".."},...]`: app **chuẩn hoá `&&` và xuống dòng thành khoảng trắng** → nếu dùng chuỗi `Tên::URL&&Tên2::URL2` thì **dính thành 1 tab**. Mảng JSON là an toàn (code có nhánh `isJsonArray`).
- **Nhãn tab dùng ASCII (không dấu):** đẩy nhãn có dấu qua **PowerShell 5.1** (`ConvertTo-Json` + `GetBytes`) gây **mã hoá kép** (`Mới` → `MÃ¡Â»Âi`). Muốn có dấu thì sửa trực tiếp trong app.
- **`baseUrl` chứ không phải `bookUrl`** trong `ruleBookInfo` (dùng `bookUrl` → `ReferenceError`).
- **Ép `String(...)`** mọi chuỗi nối truyền vào hàm `java.*` (Rhino sinh `ConsString` → `ClassCastException` khi Java cần `String`).
- **Header `Referer` bắt buộc** với API danh sách chương của STV (thiếu → HTTP 200 nhưng body rỗng).
- **Tách chuỗi tự định nghĩa:** STV trả 1 blob; separator **trường là `-/-`, separator chương là `-//-`** (dễ nhầm `/-/`). Lọc phần tử có `split('-/-').length>=3`.
- **Tóm tắt đầy đủ** nằm ở `#book-sumary`; `og:description` chỉ là bản ngắn (dòng tag). → `intro=@CSS:#book-sumary@text`.

## 4. Khi web khoá nội dung bằng JS obfuscate (nội dung chương)
- **Bản chất:** để đọc chương phải tính `chapterkey` bằng cách **chạy đoạn JS ~250KB của web** cần API trình duyệt (`btoa/atob`, `document`, `window`, `navigator`, `localStorage`). **Rhino của `@js:` treo** khi eval đoạn đó.
- **Đọc plugin ext để hiểu thuật toán:** file `.zip` ext có `plugin.json`; nếu `"encrypt": false` thì **mã nguồn JS đọc được** → xem `chap.js`/`gen_*.js`/`crypto.js` để biết đúng luồng (đây là cách nhanh nhất để "dịch ngược" logic). Nếu obfuscate thật sự thì **đảo ngược JS của chính website** thay vì giải mã plugin.
- **Giải pháp trong app:** dùng cầu nối **`java.evalWebView(url, js)`** (thêm trong `JsExtensions.kt`) để chạy phần `eval` nặng trong **WebView thật (Chromium)** — nhanh như Node. Đây là năng lực **chung, opt-in**: `@js:` mặc định vẫn Rhino, nguồn khác không đổi; chỉ nguồn gọi `evalWebView` mới dùng.
- **Luồng STV đã kiểm chứng (ra `code:0`):**
  1. `java.get` `.../io/grantcontext/context?hostid=<host>&bookid=<bookid>` (header `x-stv-transport:app`, `x-requested-with:com.sangtacviet.mobilereader`, `Referer`, `Cookie: mac_tt=true`) → lấy **script** + cookie **`readcontextid`** (qua `g.cookies()`).
  2. `java.evalWebView(ref, runScript)` với `runScript`: đặt `document.createElement=undefined`, polyfill `btoa/atob`, dựng `window.app.reader`, `eval(<script>)`, trả `'__KEY__:'+window.app.reader.chapterkey`.
  3. **Ký request:** `sign = java.md5Encode('bookid='+bookid+'&c='+cid+'&h='+host+'&key='+key+'&sajax=readchapter&<salt>')`. **Bẫy chí mạng:** chuỗi ký phải **có dấu `&` trước salt** (vì `sortQuery` sinh `...readchapter&` rồi mới nối salt). Thiếu `&` → `readchapter` báo `{"code":"1","err":"Không thể xác thực kết nối"}` dù `chapterkey` hợp lệ.
  4. `java.get` `/?sajax=readchapter&h=&bookid=&c=&key=` với header `x-stv-sign=<sign>` + `Cookie: readcontextid=<rc>;...` → `{"code":"0","data":"<html>"}` → bỏ tag + **giải mã glyph** (bảng `0xE0xx→ký tự`, tức `giaiMaChuoi`).
- **HTTP ở Rhino, eval ở WebView:** `java.get` dùng OkHttp (**không CORS**), nên gọi được cả app-host khác origin. Chỉ phần `eval` script mới cần WebView.
- **Bật/tắt Việt ↔ Trung (nguồn liên tự / interlinear):** nhiều web dịch trả mỗi từ dạng `<i ... t='chữ Hán gốc' v='hán việt' ...>tiếng Việt</i>` — **chứa CẢ hai** (text trong = Việt, `t=` = Hán). Không cần gọi lại server: chỉ cần **chọn lấy phần nào**.
- **QUAN TRỌNG — biến trong fork Novela-MD3 là MỘT ô text tự do** (màn **Đặt biến nguồn** → trường `variable`), KHÔNG phải biến có tên kiểu radio. Trong `@js:` **đọc bằng `source.getVariable()`** (nguồn được bind sẵn: `bindings["source"]`), trả chuỗi thô người dùng nhập. `variableComment` chỉ là **mô tả** hiện cạnh ô đó. Nhánh trong `ruleContent` (TRƯỚC khi strip tag):
```js
var __v = (typeof source!=='undefined' && source.getVariable) ? String(source.getVariable()).toLowerCase() : '';
if (__v.indexOf('zh')>=0) data = data.replace(/<i\b[^>]*?\bt\s*=\s*['"]([^'"]*)['"][^>]*>[\s\S]*?<\/i>/gi, '$1'); // zh: giữ t= (Hán); mặc định: giữ text trong (Việt)
```
  Người dùng chỉ cần gõ `zh` vào ô biến để xem chữ Hán gốc; để trống = tiếng Việt. Đây là **thay đổi rule thuần** (không code app, không build lại); chỉ ảnh hưởng chương có nền Hán.

## 5. Checklist "nguồn khó" & lỗi thường gặp
- [ ] Đã F12 tìm đúng API + tham số (đừng đoán tên tham số).
- [ ] Test API bằng Node/PC **trước**; nếu bị chặn tần suất → test bằng debug trên máy.
- [ ] `exploreUrl` dạng **mảng JSON**, nhãn **ASCII**.
- [ ] Từ khoá đúng tham số web (`findinname` vs `find`), phân trang `&p={{page}}`.
- [ ] `String(...)` cho mọi args `java.*`; `baseUrl` (không `bookUrl`) trong Info.
- [ ] Thêm `Referer`/`X-Requested-With` nếu API đòi.
- [ ] Nội dung kẹt JS → `java.evalWebView`; **kiểm tra chuỗi ký có `&` trước salt**.
- [ ] Sau khi đẩy nguồn: **force-close app** để UI reload (debug WS thì thấy ngay).

## 6. Bài học công cụ (Windows/PowerShell/sandbox/adb)
- **PowerShell 5.1:** `SearchReplace`/editor toàn file có thể **nở `\n`** trong `strings.xml` (Android) → dùng thay thế literal. File `.ps1` **không BOM** sẽ **hiểu sai ký tự ngoài ASCII** → tạo chuỗi bằng `[char]0xNNNN` hoặc đọc từ file UTF-8.
- **Kiểm tra CJK/UTF-8:** `Get-Content` cho **kết quả âm tính giả** với tiếng Việt/trung → dùng `[IO.File]::ReadAllText(path, UTF8)`.
- **`git`/`gh`/`adb`** hay bị "Access is denied" trong sandbox → chạy với **quyền ngoài sandbox**.
- **Cài APK debug:** `adb install -r -t <apk>`; bản debug là **app riêng** (`applicationId` có hậu tố `.debug`, DB trống) → phải **đẩy trọn nguồn** vào nó, không chỉ `ruleContent`.
- **Bật Dịch vụ web không cần chạm máy:** mở app bằng `monkey -p <pkg> -c android.intent.category.LAUNCHER 1`; service tự bật khi app chạy (không `start-foreground-service` trực tiếp được vì không exported).

## 7. Khám phá nâng cao: "thanh ngang" phân nhóm + dò tham số lọc
- **Thanh ngang (group header) = 1 kind `url` CHIẾM TRỌN HÀNG**, không phải `type:"text"` (kiểu `text` ở fork này là **ô nhập liệu**, không phải tiêu đề). Cách làm (học từ nguồn sudugu): đặt `style` cho kind tiêu đề: `{"layout_wrapBefore":true,"layout_flexBasisPercent":1}`. Trong `ExploreKindLayout`, `wrapBefore` hoặc `flexBasisPercent>=1.0f` → `span = maxSpan` → mục đó sang hàng mới và trải hết chiều ngang = **thanh ngang**. Vẫn clickable (mở `url` của nó).
- **Bố cục đẹp cho tab Khám phá:** mô phỏng đúng bộ lọc của web bằng các nhóm, mỗi nhóm = 1 thanh ngang + các chip bên dưới. Ví dụ STV: `☆·.☆ Trang chủ ☆·.☆` + 8 nút sắp xếp; `☆·.☆ Trạng thái ☆·.☆` + 5 nút trạng thái; `☆·.☆ Thể loại ☆·.☆` + 50 nhãn. Trang trí tiêu đề bằng ký tự (`☆·.☆ … ☆·.☆`) cho giống banner.
- **Dò tham số lọc của web (đừng đoán):** đọc JS của trang (`/search/`…). Xem `changeQuery(e)`: mỗi nhóm có `id` (minc/category/sort/type/bookstatus/tag…) và gán vào BIẾN toàn cục; rồi xem `createquery` nối biến đó vào query bằng tham số nào. STV: `sort`→`&sort=`, `category`→`&category=`, `type`→`&type=`, `tag`→`&tag=`, và **`bookstatus` gán `bstep` → `&step=`** (Tất cả="", Còn tiếp=1, Tạm ngưng=2, Hoàn thành=3, Không tạm ngưng=5). Nút nào có `data-t="<giá trị>"` chính là giá trị truyền.
- **Lấy DANH SÁCH tag/thể loại lớn:** web thường nạp động qua 1 file JSON (STV: `GET /searchfaceted.json` → `{host:{category:{tên:số_lượng}}}`). Gom `category` mọi host, **giữ tên có dấu cách** (đúng bộ "Nhãn dán"), sắp theo số lượng giảm dần, lấy top N. **Slug** = `slugVietnamese(tên)`: thường là lowercase + bỏ dấu + **xoá mọi ký tự không phải chữ/số** (kể cả khoảng trắng → "Đô Thị"→`dothi`). Đọc `slugVietnamese` trong JS của web để tái tạo CHÍNH XÁC, đừng tự đoán kiểu nối `-`.
- **Tạo/push bằng Node (không phải PowerShell):** toàn bộ bước nạp JSON có tiếng Việt, tính slug, dựng `exploreUrl` mảng, và `POST /saveBookSource` nên làm trong **Node** (`fetch` + `JSON.stringify` UTF-8 chuẩn). PowerShell 5.1 sẽ làm **nhập nhằng mã hoá** nhãn có dấu.
- **Chung để "hoàn mỹ":** một nguồn tốt = (1) đảo đúng API + tham số bằng cách đọc JS web; (2) Khám phá phản ánh bộ lọc web theo nhóm + thanh ngang; (3) nhãn tiếng Việt display-name qua Node; (4) phân trang `&p={{page}}`; (5) nếu chặn bằng JS nặng → `java.evalWebView` (đã merge `main`); (6) **test từng nhóm qua debug WS** trước khi chốt.

## 8. Site Hoa sau Cloudflare (case study `sto9.com`, 26-11-2026) — 4 cú vấp chỉ máy thật mới lộ
1. **`@js:` ở CẤP TRANG nhận `result`/`src` là CHUỖI HTML thô**, không phải Element jsoup. Viết
   `result.select('a')...` trong `ruleBookInfo.kind`/`wordCount` → `EcmaError: Cannot find function select in
   object <!doctype html>`. Ở CẤP ITEM (rule con của `bookList`/`chapterList`) thì `result` **là** Element, gọi
   `.select()`, `.parent()`, `.nextElementSibling()` thoải mái. Muốn parse DOM ở cấp trang: dùng `@css:` thuần,
   hoặc `java.getElement("<rule>")` / `java.getElements("<rule>")` (`AnalyzeRule.kt:380,419`), hoặc regex trên
   `src`. **Mặc định: rule cấp trang thì né JS-DOM.**
2. **`||` trong rule TEXT không nhất thiết dừng ở nhánh đầu** — có site ra cả hai nhánh nối lại (thể loại bị
   lặp đôi). Rule LIST (`bookList`, `chapterList`) thì `||` cắt đúng. An toàn: **một nhánh duy nhất** cho rule text,
   hoặc thêm bộ lọc đủ hẹp (`div.booknav2 a[href*=...]`).
3. **HTML kiểu Jieqi rách có chủ đích**: `<li>`/`<a>` không đóng, body chương là text thô + `<br>`. Đánh regex
   `<a...>...</a>` lên AJAX mục lục → **0 kết quả**; cứ để jsoup tự parse là xong:
   `chapterList: "@css:a[href*=\"/txt/\"]"`, `chapterName: "text"`, `chapterUrl: "href"`.
   Body truyện: `content: "@css:div.txtnav@textNodes"` — `textNodes` chỉ lấy text node **trực tiếp** nên
   `<script>`/`<div>` quảng cáo con tự biến mất, mỗi paragraph một dòng.
   **Đừng viết `nextContentUrl: "@css:div.page1 a:last-child@href"`** — xem mục 9 dưới đây.
4. **Helper đếm chữ của app chỉ nhận nhãn giản thể**: `wordCountFormat` dùng regex ký tự giản thể
   (`AppPattern.kt:34`), nên trang ghi nhãn phồn thể trả rỗng. Tự cắt ngay trong rule — ví dụ
   `@css:.booknav2 p:containsOwn(<nhan-so-chu>)@text##^.*<nhan-so-chu>[:\uFF1A]\s*##`
   (`\uFF1A` = dấu hai chấm toàn góc, Java regex chấp nhận).
- **Bìa nằm ngoài khối dữ liệu**: item là `div.newnav` nhưng `<img data-src>` nằm ở anchor **cha**. Dùng
  `@js:` đi ngược `parent()` tối đa 4 cấp (cấp item → được phép đụng DOM). Công thức dự phòng của Jieqi:
  `/files/article/image/<id div 1000>/<id>/<id>s.jpg`.
- **Thanh ngang nên có `url:""`** (không phải `javascript:...`): `ExploreMainViewModel.kt:208` chỉ nạp kind
  `type=="url"` && url không trống, `ExploreKindMultiTypeItem.kt:115-121` bỏ qua click khi url trống → tiêu đề
  nhóm không mở ra trang rỗng.
- **URL danh sách: ĐO chứ đừng đoán theo footer.** Với sto9, `/novels/last`, `/novels/all.html`,
  `/novels/full_2.html`, `/novels/full/2.html` đều **0 item**, trong khi họ
  `/novels/<newhot|weekvisit|allvote|lastupdate>_<class>_<status>_<page>.html` và
  `/novels/class/<0..10>_<page>.html` phân trang đàng hoàng.

## 9. Bốn lỗi rule dùng chung cho MỌI nguồn (đo trên máy thật, lượt 26-11-2026)

1. **`||` phải viết LIỀN, không khoảng trắng, nếu nhánh đó kết thúc bằng động từ.**
   `RuleAnalyzer.splitRule("&&","||","%%")` không trim, còn `AnalyzeByJSoup.kt:95-99` cắt bằng
   `lastIndexOf('@')` → nhánh `"… p@textNodes "` mang động từ `"textNodes "` → không khớp `when` ở
   `AnalyzeByJSoup.kt:231-269` → rơi vào `else` = `attr("textNodes ")` → **rỗng im lặng**.
   Biểu hiện khi đo: `@css:div.desc-text p@textNodes || div.desc-text@textNodes` trả **rỗng hoặc nhánh sau**,
   còn bản bỏ khoảng trắng `…p@textNodes||div.desc-text@textNodes` trả đúng. Liên quan: sau `@css:` đầu tiên,
   các nhánh sau **không** lặp lại `@css:` (nó sẽ trở thành một phần selector và jsoup báo
   `Could not parse query`). Dạng đúng: `@css:A@text||B@text`.
2. **`nextContentUrl` là "trang 2 của cùng chương", không phải "chương kế".** `BookContent.kt:90-118` nối
   chuỗi nội dung cho tới khi trùng URL đã đọc; điểm chặn duy nhất là `mNextChapterUrl` (URL chương kế trong
   mục lục) — mà debug thì không có. Nếu nav của site là `chương trước / chương sau` (rất phổ biến: Jieqi
   `div.page1`, truyenfull `a#next_chap`) thì khai `nextContentUrl` = **dán nhầm nguyên chương sau**;
   đo thực tế trên truyenfull: `Chương nay tong so trang: 425`. KHÔNG khai gì cả khi mỗi chương một trang.
3. **Mục lục phân trang: cho `nextTocUrl` trả về CẢ DANH SÁCH trang còn lại**, cách nhau bằng xuống dòng.
   `AnalyzeRule.kt:268-270` biến chuỗi `@js:` thành `List` bằng `split("\n")`, `:271-281` tuyệt đối hoá +
   khử trùng khi `isUrl=true`. `BookChapterList.kt:97-121`: danh sách >1 phần tử → fan-out song song với
   `getNextUrl=false` (không đệ quy, không vòng lặp dài); đúng 1 phần tử → vòng `while` (`:72-95`) chạy tới
   khi URL lặp. Vì vậy công thức an toàn là "sinh các trang có số > trang hiện tại" — trang cuối tự trả rỗng.
   Mẫu `@js:` (page-level, `result` là chuỗi HTML thô): đọc `<input id="total-page" value="N">` bằng regex,
   suy trang hiện tại từ `baseUrl`, rồi `out.join("\n")`.

4. **Một item có thể có NHIỀU bản ảnh (rendition) — phải chọn bản có tỉ lệ khớp khung của app.**
   Site hiện đại bọc ảnh trong `<picture>`: `<source srcset>` là bản cho điện thoại, `<img src>` là bản cho
   desktop, và hai thứ này **không cùng tỉ lệ**. Ở `truyenfull.live`, `img.cover` khai `width="180"
   height="80"` — tải về đo thật vẫn đúng 180×80, tức ảnh **đã bị site cắt sẵn** thành một dải ngang giữa bìa;
   còn `<source srcset>` là 60×85 (bìa dọc nguyên vẹn). App vẽ ô bìa danh sách theo 5:7 (0.714) với
   `ContentScale.Crop` (`ui/widget/components/image/cover/CoilBookCover.kt:131`) → ảnh ngang 2.25 bị phóng
   ~3.2 lần, user thấy "bìa to đùng, chỉ còn vài chữ". Rule đúng:
   `@css:picture source[srcset]@srcset||img.cover@src||img.item-img@src` (nhánh đầu thắng, theo mục 1).
   Cách kiểm tra trước khi đổ lỗi layout: `curl` chính URL trong log debug rồi đọc kích thước thật
   (PIL/`identify`), so tỉ lệ với ô UI; đừng tin `width`/`height` trong HTML.

5. **KHÔNG viết `##match##replace##` (ba cặp `#`) ở cuối một rule chuỗi — nó lật sang chế độ `replaceFirst` và trả RỠNG khi không khớp.** `SourceRule` tách `rule.split("##")` (`AnalyzeRule.kt:769-779`): segment 0 = rule (bị `trim()`), 1 = `replaceRegex`, 2 = `replacement`, và **đúng khi `size > 3` thì `replaceFirst = true`**. Nhánh `replaceFirst` (`AnalyzeRule.kt:496-506`) làm `regex.find(result)`; **không tìm thấy là `return ""`** — tức mọi item không khớp mẫu mất luôn giá trị. Hệ quả thực tế vừa gặp khi viết rule đổi bìa `macthu.fun`: `@css:img@src##^/v3/img/covers/nho/(.+)\.webp$##/v3/img/covers/real/$1.jpg##` (4 segment) sẽ làm **rỗng bìa của toàn bộ card đã lớn sẵn** (nhóm không khớp mẫu), im lặng y như lỗi `||` ở mục 1. **Đúng**: bỏ cặp `##` cuối → 3 segment → `result.replace(regex, replacement)` (`:507-512`, Kotlin `Regex.replace`, hỗ trợ `$1`) và chuỗi không khớp thì **giữ nguyên**. Ngược lại, trường `replaceRegex` RIÊNG (kiểu `"##(... )##"` của sto9) vẫn tách ra đúng 3 segment (rỗng, mẫu, rỗng) nên an toàn — đừng suy từ trường đó sang rule nội dòng. Cách tự kiểm nhanh: `python3 -c "print(len(open('nguồn.json').read().split('##')))"` trên TỪNG giá trị rule, hoặc đếm `##` trong từng chuỗi — gặp số lẻ vị trí 3 là phải có lý do.`

Bonus (case study `truyenfull.live`, mục tiêu Việt hoá): cùng một field của site có thể có **hai kiểu markup**
(`div.desc-text` đầy `<p>` với truyện mới, text thô + `<br>` với truyện cũ) → dùng `||` liền để ăn cả hai;
và **đừng nhét số chương vào `wordCount`** vì UI in nhãn "Số từ" (`values-vi/strings.xml:687`) —
đưa nó vào `lastChapter` ("Chương 178").

## 10. Đặt tên nguồn: lấy từ domain, viết hoa chữ cái đầu (quy tắc cứng, người dùng chốt 04-12-2026)

**`bookSourceName` = nhãn chính của domain trong `bookSourceUrl`, viết hoa chữ cái đầu, giữ nguyên phần còn lại.**
Công thức: bỏ scheme, bỏ `www.`, lấy **khối đầu tiên trước dấu chấm**, giữ dấu gạch ngang, không đụng tới path.

    name = host.replace(/^www\./,'').split('.')[0]  ->  viết hoa chữ cái đầu

| `bookSourceUrl` | `bookSourceName` |
|---|---|
| `https://docln.net` | `Docln` |
| `https://macthu.fun/v3` | `Macthu` (path không liên quan) |
| `https://www.talebed.org` | `Talebed` (bỏ `www.`) |
| `https://ocua-vu.pages.dev/…` | `Ocua-vu` (giữ gạch ngang) |
| `https://truyenfull.live` | `Truyenfull` |
| `https://api.example.com` | `Api` |

**Không** dùng tên thương hiệu lấy từ `<title>`/`og:site_name`/footer, **không** dịch tên site, **không** latin hoá
bất kỳ chữ nào, **không** thêm "Truyện/Đọc/Sách/Convert" vào tên. Quy tắc này **thay thế** cách cũ ("phải là tên THẬT
của site, có dấu tiếng Việt đầy đủ") mà mục này từng ghi — lý do: tên thương hiệu thì mỗi người đọc một kiểu, hay bị
latin hoá sai (điển hình `sto9` từng bị viết thành "Tu Thu Doc"), còn domain thì đã hiển thị ngay dưới tên nên trùng
thông tin là vô ích; tên theo domain cũng giúp hai nguồn cùng site (`.net` / `.sbs`) không bị hai nhãn khác nhau.

Các chỗ **vẫn** giữ tiếng Việt có dấu đầy đủ (quy tắc này chỉ áp cho `bookSourceName`):
- `bookSourceGroup` — nhóm/tag, vd `Light Novel;Nước ngoài;docln`.
- `bookSourceComment` — **ghi tên thương hiệu thật ở đây** (vd với `sto9.com` thì ghi rõ thương hiệu thật là "Tư Thố Đọc"), vì đây là vùng được miễn quét ký tự và là chỗ tra lại về sau.
- `name` của từng truyện/chương là dữ liệu từ site trả về, không liên quan quy tắc đặt tên nguồn.

**Ba góc cần nhớ.** (1) Site host trên nền subdomain thì nhãn **là** subdomain, dù dài: `https://nhanhocuaduongvu.pages.dev` → `Nhanhocuaduongvu` — tên **file** trong `.qoder/sources/` vẫn được giữ ngắn (`ocua-vu.json`), quy tắc chỉ ràng buộc `bookSourceName`. (2) Hai nguồn trùng nhãn (khác TLD hoặc mirror) thì mới thêm hậu tố trong ngoặc: `Docln (sbs)`. (3) Nguồn dự phòng/`pristine` dùng **cùng nhãn** với bản chính để khỏi thành hai dòng khác nhau khi đối chiếu.

**Đổi tên cho nguồn đã cài**: `saveBookSource` ghi theo `bookSourceUrl` (khoá chính) nên POST lại bản đã sửa là **đè**
dòng cũ, không sinh nguồn trùng. Bắt buộc đủ ba bước: sửa file trong `.qoder/sources/` → `bridge_debug.py --save` đẩy
vào DB máy (app cache danh sách nguồn trong RAM, phải tắt hẳn app mở lại mới thấy tên mới) → cập nhật
`.qoder/sources/README.md` + `docs/dev/source-knowledge.md` cho khớp.

**Hai ngoại lệ đã chốt (đợt đổi tên 04-12-2026: 18/21 tệp sửa, 1 tệp đã đúng, 2 tệp RSS giữ nhãn mô tả).** (1) `sourceUrl` là **địa chỉ IP** (`http://14.225.254.182`) — công thức cho ra `14`, vô nghĩa. (2) `sourceUrl` là **host CDN/hình ảnh** của nguồn RSS (`img01.manga18fx.com` → `Img01`). Cả hai giữ tên mô tả và ghi rõ domain thật ở `bookSourceComment`. Ngoài hai trường hợp đó, **mọi** `bookSourceName` phải kiểm lại bằng chính công thức trước khi commit (script quét: `host.replace(/^www\./,'').split('.')[0]` viết hoa chữ đầu).

**Kiểm tra nhanh trước khi commit**: `bookSourceName` phải khớp `host.split('.')[0]` viết hoa chữ đầu; nếu thấy tên
chứa khoảng trắng thừa, dấu tiếng Việt, hoặc chữ "Truyện" thì đó là tên kiểu cũ — đổi lại.

## 11. Ảnh bìa danh sách mờ: fan-out có kiểm soát + memo theo URL (case `truyenfull.live`, 26-11-2026)

Khi bìa đúng khung mà user vẫn chê **mờ**, nghĩa là bản ảnh nhỏ hơn nhiều so với kích thước vẽ thật
(60 px ngang bị vẽ ở 72dp ≈ 216 px máy 3x). Trước khi trả giá request, **loại hết đường tắt**:
thử các tham số resize của CDN (`?w=`, `?width=`, `?x-oss-process=`…) — nếu header trả về `etag` dạng
nginx `mtime-size` + `cache-control: immutable` thì đó là **file tĩnh**, không có service transform nào;
gọi thử các endpoint ajax của site (đọc từ bundle JS) xem có trả ảnh không. Nếu mọi đường tắt chết thì
chỉ còn cách tải trang chi tiết cho từng item để lấy bản lớn.

Công thức an toàn cho fan-out trong rule `coverUrl` dạng `@js:` (chạy TỪNG item, tuần tự):

1. Đầu tiên tính "giá trị dự phòng" từ item hiện tại (bản nhỏ cũ) — mọi nhánh lỗi đều trả về nó,
   không bao giờ trả rỗng.
2. Lấy href từ chính item qua `result.select(...)` (jsoup Element, có sẵn trong binding `result`),
   cộng sẵn origin cho href tương đối — `Jsoup.parse` cho chuỗi mới **không có baseUri** nên
   `abs:href` với chuỗi tự fetch không đáng tin.
3. `java.ajax(url, callTimeout)` (overload 2 tham số, `AnalyzeRule.kt:886`) — luôn kẹp timeout để
   mạng xấu không treo cả trang.
4. **Memo hoá bằng binding `cache`** (= `CacheManager`, `AnalyzeRule.evalJS`): `cache.put(key, cov, 604800)`
   — saveTime tính bằng GIÂY, ghi LRU + Room; lần sau mở lại tab là ăn cache, 0 request. Đo thật:
   lạnh 2.8 s / 26 item, ấm 0.085 s (nhanh ~33 lần).
5. Tách biệt mục đích: fan-out chỉ áp cho nơi user chịu được chậm (tab Khám phá/Thể loại); với
   **Tìm kiếm** (chạy dây chuyền nhiều nguồn) giữ bản nhỏ để không kéo chậm cả cụm.

Regex lồng trong rule JS chứa `{0,400}` vẫn an toàn vì Legado chỉ coi `{{…}}` (kép) là biến — nhưng
đừng dùng `{{` trong JS. Bonus: nếu URL bìa list trùng URL bìa detail (cùng rule), Coil tái dùng
bitmap khi user mở chi tiết, tiết kiệm thêm một lần tải.

## 12. Site hiện đại (Next.js/Tailwind): API JSON đằng sau SSR, badge theo class cấu trúc (case `webtruyenchu.com`, 26-11-2026)

Trước khi viết rule HTML cho site render SSR hiện đại, hãy soi bundle JS tìm `baseURL:"/api"` —
webtruyenchu lộ nguyên một API JSON công khai (`/api/truyen/<slug>/chuong?page&size` với `meta.totalPages`)
chỉ bằng grep các chunk JS. Có API thì mục lục trở nên chính xác và rẻ hơn nhiều, nhưng nhớ: `size` có thể
bị chặn cứng (xin 4000 vẫn trả 200) → fan-out theo `meta.totalPages` chứ không tin tham số mình gửi.

Ba bài học dùng được cho mọi site Tailwind/Next.js:

1. **Badge bắt theo class cấu trúc, đừng bắt theo màu** — nhãn trạng thái là `bg-emerald-600` ở trang này
   nhưng `bg-sky-100`/`bg-emerald-100` ở trang khác (dark-mode variant, outline variant). Class **hình dạng**
   (`rounded-full`) thì bất biến; thể loại dùng `rounded-lg` nên không đụng.
2. **Rule item phải chịu được field thiếu** — BXH không in tác giả (`p.truncate` vắng), trang thể loại không
   in badge; rule trên element thiếu chỉ trả rỗng, không lỗi → một bộ ruleSearch/ruleExplore dùng chung cho
   mọi loại trang danh sách.
3. **Site phân trang 0-based thì viết `{{page - 1}}` ngay trong searchUrl/exploreUrl** — `{{…}}` được
   JS-eval với binding `page`, kết quả Double nguyên in `%.0f` (`AnalyzeUrl.kt:200-240`); đối chứng bằng
   curl `?page=0` == không tham số trước khi tin.

Hai bẫy nhỏ: (a) trong `ruleBookInfo`, `result` của `@js:` là **chuỗi HTML thô** chứ không phải Element
(khác với rule item) — muốn dùng selector thì viết rule CSS thuần hoặc regex trên chuỗi; (b) nút "Đọc từ
đầu" là link chương 1 nên không được lấy link đầu trang làm chương mới nhất — dùng list "Chương mới nhất"
(ol đầu tiên) rồi chọn span theo `:containsOwn(...)`.

## 13. Header nguồn rò rỉ vào request ảnh/media; nguồn video và mẹo debug cầu nối (lượt 26-11-2026)

1. **Header của nguồn đi vào MỌI request của nguồn.** `BaseSource.getHeaderMap()` không lọc — ảnh bìa,
   ảnh nội dung, media đều mang nguyên bộ header nguồn. Site nhiều domain (HTML ở A, ảnh ở B) sẽ 403
   ảnh vì Host/Referer lệch zone (case manga18fx: ảnh `img01.…` 403 khi `Host: manga18fx.com`). Sửa bằng
   quy ước suffix của fork: mỗi URL ảnh/media tự mang `,{"headers":{"Host":"…"}}` (hay Referer) —
   `AppPattern.imgPattern` bắt được đuôi này trong `src`, `AnalyzeUrl` cho header option ghi đè header nguồn
   ở mọi đường (reader, download, export, ExoPlayer). Đừng xoá header nguồn vì trang HTML cần nó.

2. **Nguồn video = BookSource `bookSourceType: 4`.** Mỗi phim = 1 "sách", 1 tập = 1 "chương" (`ruleToc`
   cho 1 phần tử, `chapterUrl` = trang chi tiết), `ruleContent` trả chuỗi URL media trực tiếp. HLS cần
   Referer thì trả `…master.m3u8,{"headers":{"Referer":"https://…/"}}` — ExoPlayer của fork áp headerMap
   cho cả playlist lẫn segment (`ExoPlayerHelper.resolvingDataSource` → `setDefaultRequestProperties`).
   Kết quả `<` đầu chuỗi là manifest DASH (app ghi file .mpd tạm). Nếu URL media suy ra được từ id trong
   trang chi tiết (vd m3u8 = `/videos/{id}/master.m3u8`), đừng fetch trang play — bỏ bớt một hop.

3. **WAF Cloudflare block IP-reputation chỉ chặn datacenter.** Sandbox curl 403 mọi biến thể (UA, TLS giả
   Chrome, proxy reader, CommonCrawl) nhưng client HTTP của app chạy trên IP nhà mạng qua ngon lành →
   không suy đoán rule: POST nguồn **probe** (rule `@js:` dump `outerHtml` item đầu / regex gom
   `script|iframe|m3u8|videos` trên `result` chuỗi), chạy debug qua cầu nối và chốt selector từ HTML thật.

4. **Log debug WS cắt giá trị ~1024 byte giữa chừng** (không báo lỗi). Dump dài: chia chunk qua nhiều
   field (name/intro/kind) hoặc in gọn (chỉ N dòng đầu). Muốn enumerate cả danh sách element (68 category),
   đặt key Info = chính trang danh sách + rule `name = @js:` regex gom `slug | Tên` từ chuỗi HTML.

5. **Test JS rule offline bằng `eval`, đừng dùng `new Function`**: Rhino trả completion value của biểu thức
   cuối (IIFE không `return` vẫn ra giá trị), `new Function` không. Vẫn ép `String(...)` mọi giá trị nối
   vào `java.*` như cũ.

6. **Upsert và xoá nguồn theo `bookSourceUrl`**: nguồn probe và nguồn cuối **cùng URL** thì
   `POST /deleteBookSources` xoá luôn nguồn cuối. Sau khi xoá, luôn `GET /getBookSources` đối chiếu lại
   danh sách trước khi tin là xong.

7. **`coverUrl @css:img@src` trong container nhiều ảnh = bìa hỏng im lặng** (case hentaiz/hvs,
   "tab khám phá không hiện bìa"): `.item-box` có 2 img (poster + badge `episodes/N.webp`), rule
   match cả hai → `AnalyzeByJSoup.getString` nối mọi giá trị bằng `\n` → chuỗi bìa chứa xuống dòng,
   Coil fail ngay → placeholder (nhà chẩn đoán sai hướng: nghi WAF/burst, thật ra log cầu nối đã in
   giá trị cover **2 dòng**). Chốt: selector phải tới đúng ảnh (class cụ thể, vd
   `img.image-box__poster__poster`), hoặc cắt giữ URL đầu bằng `##\n[\s\S]*##`. Đặt probe cùng rule
   ở 2 field (coverUrl = phương án A, author = phương án B) để một lần debug so được cả hai;
   probe dùng `bookSourceUrl` riêng (`?probe=cvN`) thì thoải mái xoá mà không đụng nguồn cuối.

## 14. Site chặn sandbox tuyệt đối: biến điện thoại thành proxy fetch và moi HTML bằng ngoại lệ Rhino (case `docln.net`, 04-12-2026)

Khi `curl` trả **403 ở mọi path HTML** (chỉ file tĩnh như `robots.txt`, `/scripts/*.js` lọt) mà app trên máy
vẫn fetch được (log debug in `≡Lấy thành công:<URL>`), **đừng bỏ nguồn**: máy thật là proxy duy nhất, và
nó đủ để làm trọn bộ rule. Bốn điều rút ra:

1. **Moi nguyên trang HTML thô về offline.** Trong một field rule, viết `@js:` cố tình gọi method **không tồn tại**
   trên `result` (vd `result.find('x')` hoặc `result.length` khi `result` là Element). Rhino ném `EcmaError` và
   **message chứa toàn bộ markup** của node đang parse → chạy debug với key = URL cần soi, ghép log lại là có
   HTML thật trong sandbox. Ràng buộc: log WS **cắt mỗi dòng ở ~1116 ký tự**, phải nối từ dòng marker lỗi tới
   dòng `\tat` đầu tiên rồi cắt ở `</html>`. Có HTML thô rồi thì mọi hàm xử lý (giải mã, cắt quảng cáo) viết và
   test bằng Node **trước**, chỉ đẩy lên máy khi đã xanh — giảm số vòng debug từ hàng chục xuống vài.

2. **Biết `result` là gì ở từng cấp** (khác nhau, và đây là chỗ vấp nhiều nhất): cấp **item** (Search/Explore)
   `result` là **Jsoup Element** → `.select() .attr() .text()`, **không** có `.find()`; cấp **trang**
   (`ruleBookInfo.*`, `ruleContent.*`) `result` là **chuỗi HTML thô** → `.length` chạy, Jsoup phải parse lại.
   Binding **`java` chính là instance `AnalyzeRule`** → trong `@js:` cấp trang gọi được
   `java.getElements('@css:…')` để lấy node thật, cùng `src`, `book`, `base64DecodeToByteArray`.

3. **Cú pháp `@js:`**: `JS_PATTERN = <js>([\w\W]*?)</js>|@js:([\w\W]*)` — `@js:` **nuốt toàn bộ phần còn lại**
   nên **không** được nối `##` hay `||` sau nó; **bên trong** một đoạn `@js:` thì `||` / `&&` vẫn dùng được
   (talebed, lcread, docln đã device-verify). Tránh `{{…}}` (AnalyzeUrl thay trước khi JS chạy) và `$<chữ số>`.

4. **Đổi rule bắt buộc kèm `--save`.** Không POST `/saveBookSource` thì máy vẫn chạy **bản rule cũ trong DB** và
   báo lỗi của bản cũ — cực dễ kết luận sai. Sau khi sources xong, nhớ app **cache danh sách nguồn trong RAM**:
   phải tắt hẳn app mở lại mới thấy tên mới.

**Về nội dung bị JS chắn (case docln = `xor_shuffle`)**: khối `#chapter-c-protected` mang `data-s` (chế độ),
`data-k` (khoá XOR), `data-c` (mảng chunk, mỗi chunk prefix 4 chữ số thứ tự). Quy trình đúng: moi HTML thô (§14.1)
→ dựng lại thuật toán bằng Python/Node ngoài sandbox cho khớp **hai** truyện khác nhau → mới viết thành decoder
Rhino **ES5 thuần** nhúng vào rule. Ba chỗ self-made bắt buộc vì Rhino của app không có TextDecoder:
`(b[i]+256)&255` cho mảng byte signed của `base64DecodeToByteArray`; `utf8()` tự tay 1/2/3/4 byte + surrogate
pair; strip U+3000 trong `clean()` nhưng **đừng hoảng** khi log vẫn thấy U+3000 — app tự thụt lề đầu đoạn bằng
`HtmlFormatter.kt:50 PARAGRAPH_INDENT`. Kiểm tra khử trùng tiêu đề phải chạy **qua chuỗi thật** (Info→TOC→Content),
vì debug bằng key `=URL` có binding `title` = **null** → chuỗi `'null'` làm dedup im lặng không nổ.

**Ảnh chương: `clean()` ăn mòn cả ảnh, và cách STV đã cứu (bài học đáng tái dùng nhất của lượt này).**
Một `clean()` chuẩn (cắt mọi thẻ) **giết luôn ảnh minh hoạ**: chương chỉ có ảnh còn lại vài ký tự, không qua được
guard độ dài, rơi xuống nhánh dự phòng và trả về rác. Khuôn an toàn, lấy từ `sang-tac-viet.json` và đã áp cho
`docln.json`:

1. Trước khi làm sạch, `data.replace(/<img\b[^>]*?>/gi, cb)` đổi mỗi thẻ ảnh thành `[[IMGn]]` và **nhét thẻ chuẩn
   `<img src="…">` (ngoặc kép) vào một mảng phụ**. Trong callback ưu tiên `data-src` / `data-original` /
   `data-lazy-src` rồi mới `src`; URL tương đối phải tự nối domain.
2. Sau khi làm sạch, `text.replace(/\[\[IMG(\d+)\]\]/g, …)` trả ảnh về vị trí cũ, bọc hai dòng trống.
3. Guard phải tính cả ảnh: `if (txt.length > 60 || imgs.length > 0)`. Quên bước này là chương ảnh vẫn trống.

Lý do khuôn này chạy được trong app: `AppPattern.imgPattern` chỉ khớp `<img … src="…" …>` (ngoặc kép),
`ReaderBodyOnlyFilter.kt:13` render đúng đoạn chứa thẻ đó thành ảnh, và `BookHelp.flowImages` tải ảnh theo
`NetworkUtils.getAbsoluteURL(chapter.url, src)` (`BookHelp.kt:534`). Ảnh nằm trên host thứ ba (imgur, CDN truyện)
thì app trên máy tải được hay không là việc của host — sandbox bị **429** khi gọi thử, đừng vội kết luận rule sai.

**Ảnh trong chương không phải ảnh ở màn Nhân vật.** Hồ sơ nhân vật (`BookCharacterProfile.avatarUri`) **không** lấy
từ rule nguồn: nguồn avatar chỉ có chọn ảnh máy, dán link, hoặc App AI (`CharacterAvatarSourceSheet.kt`,
`AiToolRepository.saveBookCharacterProfile`). Nếu người dùng nói "thiếu ảnh", soi ngay xem họ đứng ở màn nào.

**Giữ được thẻ `<img>` mới là nửa đầu; nửa sau là chứng minh URL ảnh tải được trên máy.** App **không tải ảnh ở bước
vẽ**: phân trang mới gọi `ImageProvider.getImageSize` → `cacheImage`, còn khi vẽ chỉ đọc file cache — thiếu file là
`errorBitmap` (`ImageProvider.kt:301`) và nó **bị pin trong hai tầng LRU** (`:318`, `ReadBookController.kt:402`),
nên nguồn "trông như đúng" vẫn hiện icon ảnh vỡ tới khi tải lại chương. Dụng cụ đo:

    GET /image?url=<bookUrl>&path=<src>&width=640        # BookController.kt:117

endpoint này chạy **đúng đường của trình đọc** (`cacheImage` + `loadReaderBitmap`) và trả PNG. Hai chữ ký phải thuộc:
ảnh lỗi = **197353 byte, md5 đầu `de179238b6`** (như nhau cho MỌI URL thất bại); ảnh thật của bộ docln that =
1457119 byte, md5 `d921b004f3`. Dựng **ma trận một-yếu-tố** như vụ `_i_tplv`→`~tplv` của STV: mỗi phép thử phải là
một **key cache mới** (gắn `?n=1`, `?r=1` vào URL) vì key cache là `md5Encode16(src)` — dùng lại URL đã tải thành
công thì phép thử sau luôn "OK" giả. Và phải **xen kẽ** các phép thử, nếu không sẽ đọc nhầm trôi theo thời điểm.

Kết quả thật của vụ docln (3 vòng xen kẽ, trên máy): URL imgur trần **6/6 lỗi**, `http://` lỗi, `imgur.com` (bỏ `i.`)
lỗi, `Referer` rỗng lỗi, proxy `images.weserv.nl` lỗi, còn `{"headers":{"Referer":"https://imgur.com/"}}` **3/3 OK**
(desktop UA cũng OK) ⇒ imgur chặn request không Referer cùng site, **không phải** rate limit.

**Khuôn sửa: gắn header ngay trong thẻ ảnh của nội dung.** `<img src="URL,{"headers":{"Referer":"…"}}">` — fork hỗ trợ
trọn đường: `AppPattern.imgPattern` (`AppPattern.kt:12`) có nhánh cho phép nháy kép + `}` trong src, `paramPattern`
(`AnalyzeUrl.kt:805`) tách `,{…}` thành header, `CoverInterceptor`/`AnalyzeUrl` áp như với URL thường; manga18fx đã
dùng khuôn này (§4.35) để chữa 403 qua header `Host`. **Chỉ gắn cho host cần gắn**: áp Referer lạ cho host đang tải
ngon (`i2.hako.vip`, `docln.net/img/…`) là tự gây hỏng.

**Thoát trạng thái lỗi trên máy:** menu chương → **Tải lại chương** (xoá content cache để chạy lại rule, src mới
mang header). Bấm giữ ảnh → **Tải lại** (`ReadBookController.kt:2092-2116`) **không đủ**, vì src nó dùng vẫn là src
trong nội dung cache bản cũ. Ảnh chương không dính setting chỉ-tải-qua-WiFi (`BookHelp.kt:658` chỉ chạy khi
`onlineOnly`).

## 15. Bộ lọc ẩn sau tab: moi danh sách nhãn từ API nội bộ, và viết tab *không phân trang* cho đúng (case `talebed.com`, 04-12-2026)

Bối cảnh: người dùng xin "thêm vài tab thể loại 18+" cho một nguồn đang chạy tốt. Site **không** có chip thể loại
nào dành cho người lớn, nhưng có cả khối nội dung 18+. Bảy điều rút ra, dùng lại được cho mọi site:

1. **Đừng đoán URL bộ lọc — hãy lấy danh sách thật từ API của chính site.** Mở HTML trang `/tags` hoặc `/search`,
   grep `/api/` trong script: `talebed.com` gọi `GET /api/tags` với `credentials:'omit'`, trả
   `{tags:[{name,count}]}` gồm **1000** nhãn **kèm số sách**. Một phát gọi cho biết nhãn nào tồn tại, nhãn nào
   quá mỏng, không phải thử sai từng URL. `count` cũng là thang chọn tab: `nhãn` có 203 sách thì tab cụt, còn
   45883 thì đầy.

2. **Phải chứng minh "site không có đường này" chứ không suy luận.** Đo chip thể loại ở **hai** trang độc lập
   (`/` và `/rank`): cùng đúng **10** mục, không mục adult. Đo thêm một thể loại giả (`?category=<percent-encode>`)
   → 11696 B, **0** card → xác nhận là **không tồn tại**, chứ không phải mình sai tên. Nơi chứa 18+ hoá ra là
   **nhãn** (`/search?tags=`) và một **theme** biên tập tay (`/themes/...`, 9 card) — cả hai đều không link từ
   trang chủ theo cách dễ thấy.

3. **Trước khi viết tab, đo xem endpoint có phân trang thật không.** Xin 14 biến thể tham số trên cùng một URL
   (`page|p|num|offset|skip|start|limit|sort|order|status`, cộng `page=2&limit=50`): ở talebed **mọi** biến thể trả
   **cùng một khối byte** 84967 B / 50 card ⇒ endpoint chỉ có một trang. Biết sớm điều này **tiết kiệm cả buổi**: nếu cứ tưởng endpoint có trang sau mà debug mãi thì không bao giờ ra.

4. **Một trang cụt ⇒ mở nhiều tab hẹp.** Quy tắc: tổng số sách hiển thị ≈ (số tab × kích thước trang), nên thay vì
   một tab "18+" duy nhất chỉ lấy được 50, dùng **17 tab** (1 theme + 16 nhãn, ≈ 800 sách). Kiểm tra độ ích: với mọi cặp
   tab, so tập `bookUrl` giữa 18 trang đã tải — ở talebed **không cặp nào trùng quá 30/50**, tức các tab thực sự khác nội dung. Ghép nhiều
   nhãn trong một tab là **AND** (`tags=A,B` → 42 < 50), chỉ dùng khi muốn tab con chuyên đề.

5. **Đừng sửa rule nếu trang mới dùng cùng khuôn card.** So HTML trang search với trang chủ: khác class ngoài
   (`bg-white rounded-xl ...` so với `group block`) nhưng **giống hệt** cấu trúc `<a href="/detail?id=N">` bọc
   `<canvas data-title data-author data-category>` — nên script parse cũ chạy nguyên. Bằng chứng: harness Node chạy
   **chính script rule** trên 18 HTML đã tải → **50** sách mỗi trang theo nhãn, theme × **9**,trường nào cũng đầy đủ. Luôn chứng minh
   offline rồi mới đụng tới app.

6. **Tab không phân trang thì cứ để `&page={{page}}`, app tự dừng.** `ExploreShowViewModel.kt:468-479` lọc kết quả
   trùng `bookUrl` + `distinctBy`; trang 2 trả 50 sách cũ → còn **0** sách mới → `fetchNextAutoPageOrFinish`
   (`:495-508`) đếm tới `MAX_AUTO_PAGES` rồi đặt `isEnd = true`. Không lặp vô hạn, không trùng item. Ngược lại,
   **đừng** bỏ `{{page}}` để trông cậy fallback tự chèn tham số: URL có `{{` thì `supportsParamPagination()`
   (`:547-553`) trả `false`, mọi thứ rõ ràng hơn.

7. **Nhãn CJK chỉ sống trong URL, và ở dạng percent-encode.** `urllib.parse.quote(tag, safe='')` →
   `%E9%AB%98H`; tên tab hiển thị viết **Hán-Việt có dấu** (*cao H*, *cốt cứu*, *nhục văn*). Nhờ vậy file nguồn và
   tài liệu vẫn **thuần ASCII + tiếng Việt**, quét diff `0x3000–0x9FFF` sạch, đúng chính sách repo. Quét lại diff
   **sau khi** viết docs, không quét trước — đây là lần thứ ba chữ Hán rò vào tài liệu trong dự án này.

**Ghi chú hạ tầng:** talebed mở hoàn toàn cho sandbox (`/` 200, 21739 B / 0.83 s; `/search` 116493 B;
`/api/tags` 32271 B) nên toàn bộ khảo sát làm bằng `curl`; điện thoại chỉ cần cho bước cuối (WS explore: 50 / 9 / 50).
Trái ngược hoàn toàn với `docln.net` ở §14 — luôn thử `curl` trước khi vác cầu nối ra dùng.

## 16. Hai trần cú pháp rule phải nhớ: `||` không lặp tiền tố engine, `##` chỉ có MỘT cặp (đo 05-12-2026)

**`||` chỉ được mang tiền tố engine ở nhánh ĐẦU.** `AnalyzeByJSoup.kt:88-107` tách rule theo `&&` / `||` / `%%`, rồi khi toàn bộ
rule là CSS (`sourceRule.isCss`) nó cắt ở ký tự `@` cuối và đưa **nguyên cụm còn lại** cho `element.select(...)`. Nghĩa là
`@css:div.a@text||@css:span.b@text` khiến nhánh hai biến thành selector literally `@css:span.b a` → app ném
`org.jsoup.select.Selector$SelectorParseException: Could not parse query '@css:span...'`. Đã gặp thật trên `docln`
(`ruleBookInfo.author`, chỉ nổ khi sách **không có** `div.fantrans-value`, nên offline lẫn debug nhanh đều lướt qua im lặng),
và `hentaiz.json` + `hentaivietsub.json` (`@css:...||@css:h3@text`) vẫn còn mắc. Viết đúng:
`@css:div.a@text||span.b@text` — tiền tố chỉ cần một lần, các nhánh sau **thừa** thì phải bỏ.

**`##` chỉ nhận đúng một phép thay.** `AnalyzeRule.kt:769-778` làm `rule.split("##")` rồi lấy `[1]` là `replaceRegex`,
`[2]` là `replacement`, còn `[3]` (bất kể nội dung) chỉ bật `replaceFirst` ⇒ **không có chuyện chuỗi hai cặp `##`** để
"sửa họ ảnh A rồi đến họ ảnh B"; phần thừa bị bỏ qua im lặng. Nếu trang có nhiều họ URL ảnh khác nhau (real-world:
`macthu.fun` trộn `/v3/img/covers/nho/x.webp` và `/covers-nho/240/fanqie-<id>.jpg.webp`), chỉ có hai đường đúng:
một regex **có nhóm bắt chung** đủ xử cả hai, hoặc chuyển sang `@js:` tự map. Chọn `@js:` khi hai họ cần hậu tố khác nhau.

**Hệ quả quy trình.** Cú pháp kiểu này **không nổ offline** — jsoup chỉ báo khi nhánh dự phòng *thật sự được dùng*, nên một nguồn
"đã tự viết theo rule mẫu" vẫn có thể mang bug chết người nằm ở nhánh fallback. Bắt buộc chạy đủ **5 target trên máy thật**
(§3 của `SKILL.md`) rồi mới được ghi là hoàn tất: nguồn `macthu.json` viết 02-12 nhưng mãi 05-12 mới có số đo thật, và chính
lượt đo đó mới lôi ra hai bug trên. Xem `docs/dev/operating-knowledge.md` §4.58 và §4.59.


## 17. Site tự mã hoá nội dung: hai chỗ `@js:` phải trả đúng kiểu, đừng dại WebView, và đừng tin meta og: (case `feixingwen.com`, 05-12-2026)

**`chapterList` phải là `java.util.List` THẬT.** `AnalyzeRule.getElements` chốt bằng `it as List<Any>`, nên `@js:` mà trả mảng JS thuần
hoặc chuỗi là **0 mục lục, im lặng, không exception**. Viết đúng:
`var out = new Packages.java.util.ArrayList(); out.add('<a href="URL">ten</a>'); return out;` — mỗi phần tử là HTML để app chạy tiếp
`chapterName`/`chapterUrl` CSS. Đây là lỗi làm 3 lượt debug offline hỏng trước khi đọc tới dòng đó.

**`nextTocUrl` thì NGƯỢC LẠI: trả CHUỖI nối `\n`.** `AnalyzeRule.getStringList` có `if (result is String) result = result.split("\n")`,
còn `List` thì đi đường khác. Trả ArrayList cho `nextTocUrl` cũng chạy nhưng mất khuôn chung của các nguồn trong repo (`macthu`, `talebed`).

**`chapterUrl` phải tuyệt đối.** `BookChapterList.kt:238` gọi `getString(urlRule)` **không** bật `isUrl`, khác hẳn `bookUrl`/`tocUrl`.
Vì vậy script `chapterList` luôn tự nối `host` lấy từ `baseUrl` (`b.match(/https?:\/\/[^\/]+/)`).

**`@js:` ở segment ĐẦU nhận toàn văn HTML.** `AnalyzeRule.getString` mồi `result` = cả trang và binding `src` cũng = nội dung đó, nên muốn
cày HTML thô (tìm attribute, blob script, regex) thì viết `"content": "@js:(function(){var h=String(src||''); ...})()"` một bước, không cần
`@html`/`@all`. Đo thật: rule này là đường duy nhất đọc được blob AES mà trang chương nhúng trong JS nội tuyến.

**Không có md5/AES sẵn, và `evalWebView` KHÔNG chạy script của site.** `JsExtensions` không exposing tiêu ngữ mã hoá;
`java.evalWebView(url, js)` dùng `BackstageWebView` với `loadDataWithBaseURL(url, html = <empty>)` — **doc trắng** ⇒ thư viện CryptoJS của site
không tồn tại trong đó, mọi ý định "gọi lại hàm d() của site qua WebView" đều trả rỗng. `Mode.WebJs` (`@webJs:`) có nạp body thật và chạy script
site nhưng timeout 10 s, tốn JS ngoài và không tái dụng được cho từng chương. Đường đúng là JDK:
`Packages.java.security.MessageDigest.getInstance('MD5')` → hex → `Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding')` +
`SecretKeySpec` + `IvParameterSpec` + `Packages.android.util.Base64.decode(ct, 0)`. Hai cái bẫy nhỏ: **static factory thì KHÔNG `new`**,
và Rhino **không có `TextDecoder`** — muốn ra chuỗi UTF-8 thì `new Packages.java.lang.String(bytes, 'UTF-8')`.

**Bẫy watermark hai dạng, và cặp `##` duy nhất.** feixingwen chèn ký tự chiều rộng 0 vừa dạng entity (`&#8204;`, `&zwnj;`, `&zwj;`, `&lrm;`)
vừa dạng ký tự thật, mà §16 đã chứng minh `##` chỉ nhận **một** cặp ⇒ phải nhét cả hai dạng vào **một** regex. Vì `replaceRegex` dùng
`toRegex()` của java.util.regex, pattern chứa `\u200b-\u200f` vô tư — **file nguồn không cần chứa ký tự vô hình nào**, vòng quét diff sạch.
`##` — hãy chặn bằng `^…$` và để watermark cho rule `name`/`chapterName` lo. MUỐN GỠ CẢ HAI trong một rule thì dùng đúng **một cặp `##`**
chứa phép tuyển `^(?:chan-rac)|(?:watermark)`: nhánh `^…` chỉ chạy khi chuỗi bắt đầu đúng chắn rác, nhánh còn lại chạy mọi nơi.
Ví dụ `lastChapter` của feixingwen có truyện bị chính template nhét nhãn nút bấm vào trước tên chương.

**Quy trình bắt buộc khi site có lớp mã hoá.** (1) Đọc kỹ script nội tuyến để lấy đúng chế độ + cách dựng khoá (đo: `iv = md5hex[0:16]`,
`key = md5hex[16:32]`, `AES/CBC/PKCS5`). (2) Giải thử bằng Python (`cryptography`) trên CHÍNH blob tải về để chốt công thức. (3) Viết rule, rồi
**chạy lại chuỗi JS trích nguyên văn từ file JSON** bằng Node với shim `Packages.*` — harness đọc script tay viết là tự kiểm tra giả định của mình,
không phải của file. (4) Chỉ khi đó mới coi là "đã test offline"; số đo trên máy thật vẫn bắt buộc (§3 của `SKILL.md`).
**Watermark có thể nằm SAU lớp giải mã.** feixingwen cài ký tự chiều rộng 0 vào **cả** tên truyện (trước giải mã, nằm trong HTML)
**lẫn** đoạn văn bản (sau giải mã, nằm trong plaintext của blob) — và dạng sau giải mã là **dạng entity** (`&#8204;`) chứ không phải
ký tự thật, nên đếm theo Unicode thì không thấy gì. Lúc này `##` của rule không với tới (nó chỉ chạy trên kết quả rule chuỗi,
còn `content` thì trả về HTML đã qua `@js:`), bắt buộc lọc bằng một hàm JS viết ngay trong `@js:` và quét **mọi** nhánh `return`.
Đo lần lượt trên 2 chương cùng truyện ra 192 và 0 lượt — watermark gắn theo chương, nên báo cáo phải ghi rõ truyện nào chương nào.
**Đừng chốt rule Info từ meta khi mới xem 1–2 trang.** feixingwen có **hai** template trang sách: 3/8 truyện có bộ
`og:novel:*` (8 thẻ), 5/8 **không có thẻ nào** — chỉ còn `og:type`/`og:title`/`og:description`/`og:image` chung chung, trong đó
`og:description` là chuỗi tĩnh và `og:image` là ảnh đệm. Rule ăn từ meta sinh ra **5/8 truyện rỗng tên** khi mở trên máy.
Cả hai template đều có khối CSS chung (`div.BGsectionOne-top-right` với `p.title` / `p.author span a` / `p.category a[href^=...]` /
`p.newestChapter span a`, giới thiệu ở `p.BGsectionTwo-bottom`, bìa ở `div.BGsectionOne-top-left img@_src`) nên chọn khối CSS làm
nhánh đầu, meta `og:*` để sau dấu `||` làm nhánh phụ — `AnalyzeByJSoup` cắt ở nhánh đầu tiên không rỗng, và `@css:` chỉ cần viết một
lần ở đầu rule. Cách đo: `curl` 8 trang sách bất kỳ (lấy từ 2 tab khám phá khác nhau), đếm `meta[property^="og:novel:"]` từng trang;
nếu có trang 0 thẻ và trang khác 8 thẻ thì **bắt buộc** lấy selector từ phần chung.

**Khi so DB máy với file JSON, phải trừ ba khoá app tự thêm.** App lưu nguồn theo đối tượng dữ liệu của nó nên luôn bơm thêm `ruleContent.themeAware = false` và hai khoá top-level `customButton`, `eventListener` (đo trên DB 33 nguồn: **24** khoá so với **22** trong file). So nguyên `dict` sẽ luôn báo khác dù rule giống hệt nhau; đúng là so `ruleContent.content` + `ruleBookInfo` + `ruleToc` + `ruleSearch` + `ruleExplore` và độ dài `bookSourceComment`, hoặc tính md5 từng chuỗi rule rồi so. Đã vấp thật: một lượt báo "KHAC ruleContent" chỉ vì quên ba khoá đó, trong khi hai chuỗi **1 453 ký tự, md5 giống hệt**.

**Thẻ chết của site cũng có thật.** `TocEmptyException` trên máy không chắc do rule: đối chiếu `curl /book/<id>/` và
`curl /book/<id>/catalog/` — cả hai **404** tức là thẻ chết của chính site, ghi rõ vào `bookSourceComment` của nguồn thay vì thêm fallback.


## 18. Ba thứ đáng lấy từ skill tạo nguồn của dự án khác (đo 05-12-2026)

Khảo sát bên ngoài — số đo đầy đủ ở `docs/dev/operating-knowledge.md` §4.62. Bốn dự án đáng nhìn:
`z1131392774/legado-book-source-skill` (75 sao, push 11-11, gọn **17** file / 194 KB),
`Narylr350/book-source-creator-skill` (227 sao, push 02-12, **109** file trong thư mục skill, kèm
`legado-source-validator.jar` **9 073 613 B** và `tests/bsg-state.test.mjs` **147 885 B** — họ viết test cho
chính quy trình của skill), `cloudmantou/xiangseSkill` (114 sao, push 29-11, `xbs_tool.py` 55 943 B),
`DandanLLab/legadoSkill` (281 sao nhưng dừng từ 21-03, bản chất là **kho nguồn** `SKILLV0.6.md` 159 410 B chứ không
phải quy trình. Một chi tiết đáng ghi: `Narylr350` dùng lại nguyên văn `SKILL.md` của `pjdkj/bookSource-generation` — cùng
**15 774 B**, cùng **md5 `dfc45ce272d49e46c8143cf6466e077d`** — nên phần đáng xem của họ là validator + probe,
không phải phần chữ.

**Nghiêng về quy trình: skill của họ trùng quy ước cầu nối của ta.** `z1131392774` dùng từ khoá trần = tìm kiếm,
`URL` = chi tiết, `++URL` = mục lục, `Nhãn::URL` = khám phá; chỉ khác một mốc nội dung (họ `--URL`, ta `=URL`).
Script của họ cũng bắt buộc truyền file nguồn mỗi lần debug và có mã thoát `0`/`1` rõ — giống `--src` + mã thoát
của `bridge_debug.py`. Không dự án nào trong bốn có chuỗi đo trên **điện thoại thật** như ta, nên đừng hạ giá
`experience.md` của mình: **56 299 B** lúc đo (đo lại 05-12: **63 787 B**), dài hơn mọi tài liệu lẻ của họ
(lớn nhất là `js-api.md` 24 353 B).

**Ba điều nên nâng lên thành luật:**

1. **Đặt tên lỗi theo TRƯỜNG rule, không theo cảm giác.** Bảng mã của `Narylr350` (`validator-integration.md`
   22 124 B) gắn mỗi lỗi với `failedField` và biên pháp sửa: `SEARCH_EMPTY`, `SEARCH_SELECTOR_EMPTY`,
   `BOOK_URL_MALFORMED`, `DETAIL_SELECTOR_EMPTY`, `DETAIL_TOC_URL_EMPTY`, `TOC_EMPTY` (khớp container nhưng **0**
   chương) khác `TOC_SELECTOR_EMPTY` (không khớp gì), `CHAPTER_URL_MISSING_WEBVIEW`, `CONTENT_SELECTOR_EMPTY`,
   `HTTP_BLOCKED`, `CAPTCHA_DETECTED`, `ANDROID_PROBE_UNAVAILABLE`. Ích thật thấy ngay ở ca Feixingwen (§4.60):
   thẻ chết `108335933136965` phải gắn mã **nguồn chết**, không phải `TOC_SELECTOR_EMPTY` — phân được "site chặn /
   thẻ chết" khỏi "rule sai" thì không sửa oan rule.
2. **`java.log(result)` là bước bắt buộc TRƯỚC khi sửa selector.** `z1131392774` cấm hẳn việc đổi selector mò
   (một trong 7 điều cấm của "luật sắt"). Đây chính là cách ta đã phải làm bằng tay khi `chapterList` trả mảng JS
   thuần và mục lục ra **0** mục (§4.60) — phải viết thành luật, không phải mẹo.
3. **Lưu fixture của mỗi lượt đo vào repo.** `cloudmantou` giữ `tools/verification/<nguon>.simulate.json`
   (**212 368 B**) và bản `live.simulate.json` (**119 872 B**): output đã đo được lưu thành file để lần sau đối
   chiếu **không cần bật lại cầu nối**. Ta đang để `/tmp/bk_*.html`, `/tmp/fc2.html`, `/tmp/fx-e*.log` ngoài
   thiết bị tạm, sẽ mất khi sandbox bị thu hồi. Ngược lại **không** copy JAR/JRE (9 MB / 24 MB) hay kho nguồn
   tiếng Trung của `DandanLLab` vào repo — vừa phình vừa phạm ràng buộc cấm chữ Hán.

## 19. Web khó: phân loại theo dấu hiệu đo được, còn captcha thì dừng (đo 05-12-2026)

- **Triệu chứng:** người dùng hỏi "có skill cào web nào vượt web khó có captcha không". Trong folder lúc đó chỉ có
  **1** mã `CAPTCHA_DETECTED` và **1** hàng bảng ở `references/04` Lớp 4 — nghĩa là có số liệu nhưng không có quy trình
  phân loại, nên dễ chữa lỗi nhầm lớp (ca `docln` thật ra là TLS chết, không phải rule).
- **Số đo:** quét `captcha|cf_clearance|challenge` trên `.qoder` + `docs/dev` = **12** dòng. GitHub API cùng ngày:
  `Scrapling` **108 085** sao (push 04-12), `crawl4ai` **88 504** (30-11), `FlareSolverr` **16 396** (24-10),
  `cloudscraper` **6 839** (10-06-2025, im ~18 tháng); `search/repositories?q="web scraping" skill` = **1 057**.
  Tìm file skill + captcha **không đo được**: API trả `Requires authentication`.
- **Nguyên nhân thật:** công cụ cào web đều là thư viện chạy trên máy tính, mà nguồn Legado chỉ có OkHttp + Jsoup +
  Rhino trên thiết bị (`references/01`) — nên chúng **không bao giờ** trở thành rule, chỉ giúp khảo sát offline.
  Với captcha, thứ chặn không phải selector mà là chính sách của site.
- **Đường vòng đã mất:** định copy mẹo đổi TLS fingerprint/UA thật và gọi dịch vụ giải captcha vào tài liệu. Đã không
  làm: hai cái đó biến nguồn thành bom nổ chậm — lần site đổi nhà bảo vệ là chết, và `lastUpdateTime` không cứu được.
- **Cách sửa:** viết `references/11-hard-sites.md` (**5 781 B / 66 dòng**): bảng "dấu hiệu đo được → lớp → việc hợp lệ",
  ba đường ưu tiên (endpoint chính thức, phiên người dùng qua `loginUrl`/`loginUi`/`loginCheckJs` ở `BookSource.kt:65,67,69`
  + `enabledCookieJar` `:59`, rồi `java.evalWebView` ở `JsExtensions.kt:111` với timeout 10 s), và §D nêu rõ vùng dừng.
- **Chắt sang đâu:** đã thành `references/11` + một hàng mới trong bảng "mở file nào khi nào" của `SKILL.md` + một dòng
  trỏ từ Lớp 4 của `references/04`. Bài học chung rút ra: **gọi đúng tên lớp chặn trước khi đụng rule** — ba ca
  `docln.net` (TLS), `docln` DNS về `127.0.0.1`, và `sto9` (Cloudflare) đều bị đọc nhầm là lỗi rule lúc đầu.

## 22. Chép skill sang repo khác: đặt ở `.agents/skills/`, đừng sửa file, hãy ghi chú nguồn gốc (case `Extransion-TTC`, 05-12)

- **Triệu chứng:** người dùng bảo "dọn repo kia, xoá hết nguồn extension lẫn nguồn legado, rồi thêm đống skill tạo
  nguồn legado của mình vô". Copy xong thì mở rộng kỹ năng này ra ngoài repo cha: mọi dẫn chứng trong skill (`docs/dev/...`,
  `.qoder/sources/...`) bỗng thành dead link, và `.qoder/` bị chính `.gitignore` của repo đích chặn nên commit không vào.
- **Số đo:** repo đích `hongtrantiende/Extransion-TTC` public, main `5efb7b2d2`, clone `--depth 1` = **108 MB**,
  **545** file tracked / **71 601 891 B**, trong đó `plugin.json` **91 589 B** catalog **194** entry,
  `extensions/` **484** file / **15 571 798 B**, `legado/` **15** file / **299 215 B**, `yckceo_sources.json`
  **1 315 193 B** chứa **4 809** nguồn của người khác. Quét 3 folder skill trước khi copy: **9** chuỗi `.qoder/sources/`,
  **5** `docs/dev/operating-knowledge.md`, **4** `docs/dev/source-knowledge.md`, **2** `.qoder/sources/fixtures/`,
  **2** `.qoder/skills/legado-source-devtools/scripts/bridge_debug.py`. Sau dọn: **65** file / **54 336 975 B**;
  xoá **502** file / **17 427 611 B**; thêm **28** file / **199 945 B** (27 file skill + 1 README).
  `python3 scripts/catalog.py validate` in ra đúng **3** dòng ERROR (`missing plugin.json`, `missing sources.json`,
  `missing index.html`) rồi `FAILED: 3 error(s), 0 warning(s)` — hợp lệ với repo đã dọn.
- **Nguyên nhân thật:** skill viết trong repo cha nên dẫn chứng là file của repo cha; đó là **nợ thiết kế** chứ không phải
  lỗi copy. Repo kia còn gitignore `.qoder/` (dòng `.qoder/` trong `.gitignore`).
- **Đường vòng đã mất:** suýt sửa nội dung **27** file để đổi đường dẫn, và suýt `git checkout` hai script cũ
  (`scripts/stv_ship_v4.mjs`, `stv_drop_blocked_domain.mjs`) rồi sửa đường dẫn của chúng — cả hai hardcode
  `/root/Extransion-TTC/...` trên máy người dùng, sửa là thành sai. Đã **revert** hai file đó, giữ nguyên.
- **Cách sửa:** (1) copy vào `.agents/skills/<ten>/SKILL.md` — chuẩn Agent Skills, cùng chỗ mà kho kit extension
  của `kychitoge` đặt bộ skill extension của họ, Codex/Cursor/Gemini tự nhận; (2) loại `scripts/__pycache__/`
  (**11 366 B**) và thêm `__pycache__/`, `*.pyc` vào `.gitignore`; (3) viết `.agents/skills/README.md` ghi rõ
  "bản sao ngày 05-12-2026 từ `hongtrantiende/novela-md3` commit `056254597`" + bảng 3 skill + mục "đường dẫn chéo thuộc
  repo nào"; (4) cập nhật `README.md`, `.agents/AGENTS.md`, `docs/README.md` của repo đích chứ không để chúng nói dối;
  (5) **luôn** đẩy branch + tag `backup/pre-cleanup-20261205` trước khi xoá ở repo public.
- **Chắt sang đâu:** thêm mục **E** vào `references/10-external-skills.md` (4 334 → **5 828 B**) — file nói về skill của
  dự án khác, giờ có thêm chiều ngược lại là phát hành skill của mình. Luật rút ra: **một skill chỉ đáng gọi là tái sử
  dụng khi nó sống được ngoài repo đã sinh ra nó.**

## 23. Tái cấu trúc `Extransion-TTC` thành hai lane: gộp skill một chỗ, vendor kit người khác, và cái giá của `__dirname` (05-12)

- **Triệu chứng:** sau lượt chép skill sang `hongtrantiende/Extransion-TTC`, repo đó có **ba** folder skill
  (`.agents/skills/legado-source-kit|creation|devtools/`) nhưng nguồn extension lại nằm ở `extensions/` — tức hai "lane" bị
  trộn. Người dùng yêu cầu một folder skill Legado, một folder skill cho bộ kit extension của `kychitoge`, hai mục
  nguồn riêng, dọn rác, và **không** xoá `dict.zip` (app dùng tải file qt).
- **Số đo:** trước **65 file / 54 341 972 B** → sau **458 file / 58 092 362 B** (main `33f1f97`). Copy nguyên trạng
  bộ kit extension của `kychitoge` @ `6538d15` = **383 file / 3 721 815 B** vào thư mục skill của lane extension
  (`rsync -a --exclude .git`, copy xong
  đếm file được git theo dõi vẫn **383** ⇒ `.gitignore` của họ không chặn file nào). Gộp skill: 3 folder (20 + 3 + 4
  file) → `legado/skill/` **28 file / 211 383 B**, sửa đúng **9** chỗ link nội bộ. Quét rác thật: **0** `.DS_Store`,
  **0** `.pyc`, **0** `.log`, **0** `node_modules` tracked, **0** thư mục rỗng — nên "dọn rác" chỉ nghĩa là dọn layout.
- **Bài học 1 — đừng tin folder trống, hãy đọc cách nó sinh đường dẫn:** `studio.js` (**34 664 B** sau sửa) đặt
  `REPO_DIR = STUDIO_DIR/../..` và mọi thư mục con suy từ đó. Dời `extensions/studio` sang thư mục lane extension mà
  không sửa hằng số thì `pack` ghi zip sai chỗ. Kiểm chứng không cần điện thoại: `node --check`, chạy `studio.js help` (in đủ 5
  lệnh) và `scan` (chỉ chết ở bước `adb: not found`, tức phần đường dẫn đã sống), cộng in `path.resolve` của 6 hằng.
- **Bài học 2 — catalog là URL tuyệt đối, không phải đường dẫn repo:** 194 entry cũ trỏ
  `.../main/extensions/zips/<id>.zip`; đổi tên folder làm mọi entry mất tác dụng. Phải ghi thẳng vào README/decisions.
- **Bài học 3 — verify có thể làm bẩn repo:** để chạy studio phải `npm i jszip`, npm lập tức nâng `package.json`
  `^3.10.1` → `^3.10.2` và viết lại `package-lock.json`. Chỉ thấy khi đọc `git diff` trước commit; khôi phục 2 file từ
  commit trước, xoá `node_modules`. Luật mới: **mọi lần cài dependency để verify đều phải soi diff file khoá trước khi commit**.
- **Bài học 4 — hai chỗ dễ nhầm khi "làm cho sạch":** (a) suýt gitignore hai thư mục zips + icons của lane extension
  — sai, đó là sản phẩm app tải qua raw URL; (b) `sed --include="*.md"` bỏ qua file không đuôi nên `.gitignore` không
  được đổi — chỉ ra
  bằng `git check-ignore -v` trả rỗng. Kết luận: luôn verify rule ignore bằng `git check-ignore -v`.
- **Bài học 5 — copy kit người khác thì chép nguyên trạng + một file ghi nguồn:** file ghi nguồn của lane extension
  (**3 216 B**) ghi commit,
  số đo từng nhánh, quy ước `extensions-src/` vs `extensions/`, và việc repo gốc **không có LICENSE**. Trong 20 788 dòng
  vendor có CJK và một emoji U+1F44D (file `extension-api.md`) — giữ nguyên, vì sửa là mất khả năng đối chiếu; ràng buộc
  "0 CJK/emoji" chỉ áp cho **598** dòng mình viết.
- **Bài học 6 — script quét số tự tham chiếu phải khoanh vùng theo mục:** ở lượt này vòng fixpoint cập nhật các con
  số byte của folder skill đã **sửa cả dòng lịch sử** trong `docs/dev/operating-knowledge.md` (đổi `## 1`…`## 18` thành
  `## 23`, đổi "66 344 B / 21 heading" thành số hiện tại). Ba chỗ đó được khôi phục nguyên văn HEAD; số mới chỉ ghi ở
  mục mới. Luật: mỗi mục nhật ký là ảnh chụp tại thời điểm viết, script thay số phải chạy trong phạm vi một `###`.
- **Chắt sang đâu:** `references/10` mục E (thêm bullet đính chính "đừng sửa file" + case vendor); số liệu đầy đủ ở
  `docs/dev/operating-knowledge.md` §4.70 và `docs/dev/source-knowledge.md` §4.48. Hai bản sao skill giờ **cố ý lệch về
  cấu trúc** (bản này 20 file, bản kia 28 file), nội dung §1–§23 vẫn một nguồn.

## 24. Nguồn audio đầu tiên (`metruyenaudio.online`, 06-12): ba lỗi chỉ máy thật mới lộ

Bối cảnh: người dùng yêu cầu làm nguồn **loại audio** (`bookSourceType: 1`) cho `https://metruyenaudio.online/`.
Site là Next.js App Router, không có `__NEXT_DATA__`, toàn bộ dữ liệu nằm trong khối flight
`self.__next_f.push([1,"…"])` với dấu nháy bị escape thành `\"`. Đo offline (fixture + harness Node) xong mới đẩy
vào máy; cả **ba** lỗi dưới đây offline đều im lặng.

- **Bài học 1 — `@js:` phải bọc IIFE, `return` trần chết ngay lần parse:** viết `@js:var x=…; return x;` thì offline
  (`new Function('src','result', body)`) chạy trơn, nhưng Rhino của app nạp rule như **script**, không phải **thân
  hàm**, nên biên dịch fail: `com.script.ScriptException: org.mozilla.javascript.EvaluatorException: invalid
  return (<Unknown Source>#1)` — sập cả 5 target cùng lúc, và harness Node của mình thì vẫn chạy tốt nên lỗi lọt.
  Khuôn đúng: `@js:(function(){ … return x; })()`. Kiểm lại 19 nguồn trong repo: **14** file dùng `(function`, các
  file còn lại (`sto9`, `alicesw`, `manga18fx`, `damconuong`, `wikicv`) kết thúc bằng **biểu thức** chứ không phải
  `return` trần (`sang-tac-viet` dùng cả khối 36 dòng, dòng cuối là `res`). Tức Rhino chấp nhận hai dạng — giá trị
  biểu thức cuối, hoặc `return` **bên trong** một hàm. Luật mới: **mọi** mảnh `@js:` sinh ra phải đi qua một hàm
  `js()` duy nhất để bọc `(function(){` … `})()`; harness offline phải soi BOTH khuôn (trả `return ` + body, và
  trả expression cuối) thì mới phát hiện lệch với app.
- **Bài học 2 — `bookList`/`chapterList` phải là `ArrayList` thật, mảng JS trả 0 mục không báo lỗi:** khớp
  `experience.md` §17 nhưng lần này lộ ở cả **Search** lẫn **Explore** (`return out;` với `out` là mảng JS).
  Thêm helper `toList(a)` (`new Packages.java.util.ArrayList()` + `.add`) rồi `return toList(out)`; riêng `chapterList`
  build thẳng `ArrayList` và dùng `.add`, không `.push`.
- **Bài học 3 — payload flight thay chuỗi dài bằng tham chiếu `$NN`:** `story.description` của quyển
  `xuyen-khong-lam-shipper…` là `"$38"` (Next.js tách text sang chunk khác), nguồn trả nguyên `$38` vào ô giới
  thiệu. Offline không thấy vì fixture parse ra chuỗi thường. Cách sửa rẻ nhất: nếu `description` rỗng hoặc khớp
  `/^\$\d+$/` thì lấy `meta[name=description]` qua `java.getElements(...)` + `.attr('content')`, và **chặn** nội
  dung rơi về khuôn SEO (`Đọc và nghe … online miễn phí.`) — quyển `so-huu-he-thong…` mô tả rỗng thật, thà để trống
  còn hơn nhét câu quảng cáo vào kệ sách.
- **Bài học 4 — cùng một site, hai layout card khác nhau:** `/kham-pha` render `<article>` +
  `a.story-card-surface` + `h3.story-card-title`, còn `/bang-xep-hang` chỉ có `<a class="flex …">` trần. Rule chọn
  theo lớp bao (article) chạy được tab này nhưng trả **0 mục** ở tab kia. Quét theo **neo chung** rồi đọc nhãn con
  theo `tagName()` (`h2,h3,h4,p,span,img`) thì cả hai layout ra 20 mục, và tự khỏi cho trang chủ (31 mục).
- **Bài học 5 — audio khác chữ ở đúng một trường:** fork phát bằng `AudioPlay.kt:190-197`, dùng **kết quả
  `ruleContent.content` làm URL file nghe**; `ContentRule` không có khoá audio riêng. Vậy `content` phải trả URL
  media tuyệt đối, ở đây là `https://metruyenaudio.online/api/audio/<id>` (302 → `media.…/audio-stream/<token>`,
  `audio/mpeg`, `accept-ranges: bytes`, token sống ~6 giờ, không cần cookie). Trả văn bản hoặc để rỗng thì app báo
  "chưa lấy được liên kết tài nguyên".
- **Bài học 6 — khoá VIP chỉ là badge:** chapter `coinPrice > 0` đánh `isVip` để người dùng thấy chương nào phải
  trả xu; đừng đặt `isPay` vì app sẽ chặn cả việc thử phát. Chương khoá thật (lần anonymous) trả trang không có
  `offlineChapterIds` → `content` rỗng → `ContentEmptyException`, đúng hành vi mong muốn. Muốn nghe đầy đủ thì
  đăng nhập (`loginUrl` + `enabledCookieJar: true` đã ghi sẵn trong comment của nguồn).
- **Bài học 7 — Search phải dùng `/api/search` và nhận nợ robots.txt:** HTML `/tim-kiem` nhân đôi mọi thẻ (kết quả
  trùng khi parse DOM), API trả sạch 50 mục nhưng nằm sau `Disallow: /api/`. Đánh dấu rõ trong
  `bookSourceComment`; các tab Khám phá/Info/Toc/Content vẫn đi HTML thuần (`Allow: /`).
- **Bài học 8 — đừng tin `isFree`/`coinPrice`, hãy so `freeAt` với now:** đo lại mới thấy các chương 2–5 của quyển
  `ca-gioi…` vẫn `isFree: false`, `coinPrice: 10` **nhưng** mang `freeAt` đã quá hạn (16→19/10) và `/api/audio/<id>`
  trả **200** + mp3 thật; chương 6+ có `freeAt: null` thì **403** "Khong co quyen truy cap". Site mở dần **1 chương
  mỗi ngày** (10:00 Z) và bán phần còn lại bằng coin (`/nap-coin`). Nên `isVip` phải tính theo `freeAt <= now`, không
  theo `coinPrice` — nếu không thì 4 chương nghe được vẫn dính badge VIP. Vì `freeAt` đổi liên tục nên giá trị này
  **phải tính lúc parse mục lục**, không được đông cứng vào file nguồn. Rhino cũ có thể không parse nổi ISO có `T`/`Z`
  → tự dựng chuỗi UTC bằng `getUTC*` rồi so sánh **chuỗi**, không dùng `Date.parse`.
- **Bài học 9 — cổng trả phí nằm ở server, không có đường vòng cho khách:** thử `/api/chapter/<id>`,
  `/api/story/<id>`, `?preview=1`, `/api/books`, `/api/truyen/audio`, `/api/progress/<id>` → toàn 403 hoặc 404. ID
  chương có sẵn trong payload của trang sách nhưng token media sinh phía server nên không tự suy ra được.
- **Số đo chốt (06-12):** Search 50 mục; Khám phá 20/20/31 mục trên 3 layout; Info 7/7 trường; Toc 42/42 và 9/9 và
  22/22 mục (HTML chỉ render 40 link cho 42 chapter); Content trả URL `/api/audio/…` cho chương mở, rỗng cho chương
  khoá. File **27 815 B**, 39 tab, 27 khối `@js:`, `customOrder: 100`, `loginUrl` = `/login`.
- **Chắt sang đâu:** `references/09-source-inventory.md` (dòng `metruyenaudio` + mục nguồn audio),
  `docs/legado/books.md` (mục "Nguồn audio (`bookSourceType: 1`)"), `memory/episodic/*`.

## 25. Nguồn video đầu tiên tự dựng (`tutienhoi.com`, 06-12): payload RSC, segment giả dạng ảnh, và cái bẫy `//`

Bối cảnh: người dùng đưa `https://tutienhoi.com/…` và chốt **phương án A** cho mục lục — một chương = một
phần phim (`series_parts.items[]`), nhãn chương mang luôn số tập và thời lượng. Site Next.js App Router, **không có
API**: dò 8 endpoint (`/api/movies`, `/api/search`, `/api/detail`, `/api/player`, `/api/series-parts`,
`/api/auth/me`, `/api/recommend`, `/api/v1/movies`) toàn `404`; chỉ `/api/player-log` tồn tại nhưng `405` với GET —
đó là cổng telemetry. Robots `Disallow: /api/`. Vậy mọi field phải mổ từ payload RSC nằm trong HTML, đi theo đúng
8 bước của skill: đo offline → bảng expectation → rule → harness → test 5 mốc trên máy → cập nhật tài liệu.

- **Bài học 1 — rule `@js:` là một dòng, nên `//` bên trong thân là tự sát:** Rhino nạp rule như **script** (đã ghi
  ở §24), và app nối rule thành **một dòng**. Ai viết `// ghi chú` ở giữa thân rule là toàn bộ phần còn lại của
  rule bị comment mất — offline chạy đúng, trên máy ra rỗng. Lần này phòng bệnh ngay ở chỗ sinh rule: hàm `js()`
  duy nhất bọc `(function(){ … })()` rồi **dựng sẵn máy quét** — gặp `//` không nằm trong `https://`, `'//'`, `](`,
  `)//` là raise, không cho file đi qua. Sửa rule thủ công thì phải xoá sạch `//` khỏi thân.
- **Bài học 2 — decode payload RSC chỉ bằng MỘT vòng `t.replace(/\\(.)/g, '$1')`:** chuỗi trong payload sống bên
  trong string literal của JS, nên `"` hiện ra là `\"` và nháy lồng là `\\\"`. Ai non tay chạy `.replace(/\\"/g,'"')`
  trước rồi mới tới `\\\\` sẽ làm hỏng mô tả có nháy lồng (dấu `\` bị ăn sai thứ tự). Một vòng trái→phải, mỗi lần ăn
  đúng một ký tự được escape, là cách duy nhất đúng. Hệ quả tiếp theo: **marker tìm object phải không chứa nháy** —
  từng viết `indexOf('\\"movie\\":{')` (double-escape) rồi `JSON.stringify` co `\"` về `"`, marker lệch mà không báo
  lỗi; chuyển sang marker sạch nháy (`preamble(name)`) rồi tìm trên chuỗi đã giải mã. Cũng đừng tìm lỏng kiểu
  `indexOf('movie')` — ăn trúng `"movieId"`. Dùng `new RegExp('"NAME"\\s*:\\s*OP')` rồi cắt theo ngoặc cân bằng.
- **Bài học 3 — một neo DOM chung ăn được mọi tab:** mọi card của site mang `data-tp-tip` (JSON thô của phim), nên
  pass 1 chỉ cần `java.getElements('[data-tp-tip]')`. Nhưng hai tab bảng (`/bang-xep-hang`, `/lich-phat-song`)
  không có thuộc tính đó, phải lùi về DOM. Bìa ở đây nằm **bên ngoài** thẻ `<a>` (element anh em trong cùng `li` /
  `article` / `div`), nên quét theo `a` sẽ ra 13 mục **không ảnh**; phải quét theo **hộp chứa** rồi `box.select('img')`.
  Thứ tự ba pass là bắt buộc: tip → hộp chứa → link trần (kèm bản đồ bìa nối theo id). Để pass link trần chạy trước
  thì mục đã đánh dấu "seen" mất, `lich-phat-song` tụt còn 0/13 bìa. Cùng tab còn một lỗi tế nhị: `aria-label`
  ="Xem …" trùng tên, nhét thẳng vào `kind` thành lặp tựa — chặn bằng `alt !== nm`.
- **Bài học 4 — `ruleBookInfo.status` không tồn tại, `wordCount` là Int:** đặt `status` vào `ruleBookInfo` thì app
  im lặng bỏ qua (`references/03-fields.md`), phải gộp trạng thái "Hoàn thành / Đang ra" vào `kind`. `wordCount`
  khai là chuỗi `"143 tập · 2g00p"` thì máy hiển thị rác; trường này là Int nên chỉ trả `String(o.total_episodes)`
  — máy đọc "143 chữ", thời lượng đã có trong nhãn chương.
- **Bài học 5 — hai đường link khác nhau cho một phim:** `bookUrl` trỏ `/chi-tiet-phim/<slug>` (nơi có
  `series_parts`, mô tả, số tập), còn `chapterUrl` trỏ `/xem-phim/<slug>/<part>` (nơi có object `playback`).
  Nguồn chữ quen gộp một trang; video thì không thể, vì trang chi tiết không có URL phát và trang xem không có danh
  sách phần. Phim lẻ không có `series_parts` → dựng **một chương tổng** từ `movie.watch_url` để mục lục không rỗng.
- **Bài học 6 (nặng nhất) — segment giả dạng ảnh PNG:** cùng một luồng, site phát bốn khoá. Ba khoá
  `hls_url` / `wrapped_hls_url` / `direct_hls_url` có playlist gọi segment là `0.css 1.js 2.ttf 3.woff2 4.svg
  5.webp 6.png 7.jpg`, thân mỗi file mở đầu bằng `89 50 4E 47` (PNG header, 95 byte) rồi mới tới MPEG-TS. ExoPlayer
  khớp segment theo **nội dung**, không theo phần mở rộng, nhưng không ai đảm bảo bộ đệm 95 byte thừa. Khoá
  `native_hls_url` mới là TS nguyên chất: byte đầu `0x47`, độ dài chia hết `188`, tên `.ts`. Kiểm chứng đã cắt thật
  ở byte 95: đọc ra PAT (tid 0, chương trình 1 → PMT PID 4096), PMT khai luồng video `0x1b` (H.264) PID 256 và audio
  `0x0f` (AAC ADTS); quét PES/NAL ra histogram 6 SPS / 6 PPS / 6 IDR / 534 non-IDR. Kết luận: **luôn ưu tiên
  `native_hls_url`**, các khoá kia chỉ là đường lùi. HHTQ (`references/09`) gặp y hệt nhưng offset 271 — con số này
  là của từng site, phải đo.
- **Bài học 7 — cổng chắn chỉ là User-Agent, còn token thì chết nhanh:** thiếu UA thì master, media playlist lẫn
  segment đều `403 text/plain`; đặt `okhttp/4.12.0` hoặc UA Chrome Android là `200`, **không cần Referer, không cần
  cookie**. Nhưng URL luồng mang token hết hạn sau ít phút, nên mọi phép đo phải fetch lại trang xem trước khi cắt
  segment — dùng fixture cũ thì receiving 404 và tưởng rule sai.
- **Bài học 8 — harness offline phải đo cả chuỗi HLS, không chỉ parse:** ca `content` trong harness ngoài việc chạy
  rule còn fetch master → media playlist → segment đầu tiên và in byte đầu, offset TS, `mod188`. Đó là cách trả lời
  câu "máy có phát được không" khi chưa có ai bấm nút play trên điện thoại. Master của site là `EXT-X-VERSION:6`,
  2 bitrate (854x480 ~1.38 Mbps, 1920x1080 ~7.75 Mbps), 3 rendition `TYPE=AUDIO` trong group `audio` (Original
  `zh` DEFAULT=NO, Huyền Kiếm `vi` DEFAULT=YES, Vân Mộng `vi` DEFAULT=NO), không `EXT-X-MAP`, không `CODECS`.
- **Bài học 9 — số đo tab phải có định nghĩa, không có định nghĩa thì hai người đếm ra hai số:** đợt này cộng dồn
  bị lệch (764/768 so với 935 đã ghi) vì `damconuong.exploreUrl` là **một dòng** nối bằng `&&` chứa 207 mục `::`.
  Định nghĩa chốt: số phần tử mảng `exploreUrl`; nếu là chuỗi thì lấy `max(số dòng tách theo `\n` và `&&`, số `::`)`.
  Theo đó: 21 nguồn = **974** tab, **714** chỗ `{{page}}`, **209** khối `@js:`; trừ `tutienhoi` ra lại đúng bộ số cũ
  (**935 / 678 / 183**, `{{page}}` đếm cả file). Ghi định nghĩa ngay trong bảng để lần sau khỏi cãi.
- **Số đo chốt (06-12):** offline harness đủ 5 mốc (Search/Explore/Info/Toc/Content). Trên máy qua bridge: Search
  **23**, Khám phá **30**, Xếp hạng **50**, Lịch phát sóng **13** (đủ bìa), thể loại **30**, phim lẻ **30**, Info
  **7/8** trường trên cả hai hình thái phim, Toc **3 / 5 / 6 / 1 / 7 / 11** mục, Content trả đúng URL
  `native_hls_url` và chuỗi phát `200 → 200 → 200` (segment `0.ts`, 318 096 B, offset 0). File **33 818 B**, 21
  khoá, 39 tab, 26 khối `@js:`, `customOrder: 101`, nhóm `Tiếng Việt;Video`, `respondTime: 180000`,
  `enabledCookieJar: false`. Chưa xác nhận: người dùng bấm play thật.
- **Chắt sang đâu:** `references/09-source-inventory.md` (dòng `tutienhoi` + mục nguồn video),
  `docs/legado/books.md` (mục "Nguồn video (`bookSourceType: 4`)"), `memory/episodic/decisions-log.md` +
  `lessons-learned.md`.

## 26. Nguồn video Hoa thứ hai (`hongguoduanju.com`, 06-12): blob SSR không đóng ở `</script>`, play-info ra DASH, và cửa `fallback-play-info`

Bối cảnh: sau khi dịch ngược `VnttsDownload-Setup-1.2.6.exe` và xác nhận nó cào đúng trang này, người dùng hỏi
"làm nguồn được ko". Site Next.js/RD-loader, nội dung nằm trong blob `_ROUTER_DATA`, tìm kiếm có API JSON riêng,
**không Cloudflare, không cần cookie** — dễ hơn cả `sto9` lẫn `tutienhoi`. Nhưng ca này suýt trả lời "không": 18
item đầu tiên soi qua `play-info` đều là DASH. Phải đi hết 8 bước của skill (đo → expectation → rule → harness →
E2E → tài liệu) mới kết luận được.

- **Bài học 1 — blob SSR không kết thúc ở `</script>`, và marker phải đọc từ HTML thật chứ không từ trí nhớ:**
  không tồn tại `window._ROUTER_DATA`; anchor đúng là `>_ROUTER_DATA = {`, ngay sau đó vẫn còn JS chạy
  `Object.assign(_ROUTER_DATA.loaderData[e],r)` trong **cùng** thẻ script. Cắt tới `</script>` thì `JSON.parse` chết.
  Cách đúng: đếm ngoặc `{`/`}` có theo dõi chuỗi — gặp `"` thì bật trạng thái trong-string, trong-string chỉ `\` mới
  escape được nháy, ngoặc trong chuỗi không được tính. Off-by-one hay vấp: `m[0].length` của regex
  `/>_ROUTER_DATA\s*=\s*\{/` **đã gồm** dấu `{`, nên điểm khởi đầu là `m.index + m[0].length - 1`.
- **Bài học 2 — rule thiếu `return` thì im lặng trả `undefined`, harness phải bắt được:** Rhino nạp rule như script,
  nhưng khi bọc vào `(function(){ … })()` thì completion value của biểu thức cuối **không** còn là giá trị hàm. Toàn
  bộ rule sinh ra chạy không exception mà ra rỗng. Sửa ở gốc: `js()` dựng rule phải `assert "return " in body`.
  Lần này phải chuyển 10 rule từ "biểu thức cuối" sang `return`; thay cả loạt bằng `return a.join(' / ')` thì sinh
  `return return` — phải collapse. Bài học chung: harness chỉ đếm exception thì vô dụng, phải so **kiểu và số mục**
  theo bảng expectation.
- **Bài học 3 — `POST /api/video/protected/play-info` trả DASH, mà DASH thì Legado bó tay:** body
  `{series_id,item_id,definition:'720p'`; khi là DASH thì có `play_info` với `media-video-avc1` +
  `media-audio-und-mp4a`, mỗi luồng kèm `init_range`/`index_range` và **`kid` + `player_access_key`**. Hai luồng
  tách rời không về một file được, mà đã có `kid` thì không đụng vào (quy tắc của repo: bỏ qua DRM). `ruleContent.content`
  chỉ có một chân: trả về **một URL media tuyệt đối**. Dừng ở đây sẽ kết luận "không làm được".
- **Bài học 4 — cửa sống là `POST /api/video/protected/fallback-play-info`:** body chỉ `{item_id}`, trả
  `main_url` là **MP4 progressive trọn tập** (360x640). Chứng minh bằng cách mổ hộp MP4 chứ không tin phần mở rộng:
  fetch `Range: bytes=0-262143` rồi đi tree `ftyp/moov/mvhd/trak/tkhd/stsd` → `avc1` + `mp4a` mux trong một file,
  `moov` trước `mdat` (faststart), `mvhd` duration **178.86 s**, toàn file **11.7 MB**, mỗi lần range-check trả
  `206 video/mp4`. Cùng khoá `legacy_play_info.main_url` bên `play-info` cũng là MP4, nên thứ tự ưu tiên chốt:
  `legacy_play_info.main_url` → `fallback-play-info.main_url` → thông báo lỗi bằng tiếng Việt (`[KHO CHAY]` khi chỉ
  còn DASH có `kid`, `[LOI]` khi rỗng). Phải loại fallback nếu URL chứa `/video/public/` — đó là trailer/đoạn quảng
  cáo, không phải tập phim.
- **Bài học 5 — TTL của URL ngắn hơn một buổi xem:** đo 8 lần trong ngày ra **2979–3716 s** (~50 phút). Vậy
  `ruleContent` phải **resolve khi mở**, nhét URL vào `chapterBody` hoặc cache vào toc là hỏng chắc. Khác hẳn kiểu
  `tocUrl`: ở đây không có API danh sách tập (dò 6 endpoint, toàn `404`), danh sách lấy từ
  `seriesDetail.vid_list` ngay trong blob chi tiết — quy tắc giống hệt `webtruyenchu` (§12): có dữ liệu trong
  loader thì đừng đi mò API.
- **Bài học 6 — số tập mở được do server chọn và trôi trong ngày:** `accessible_episode_cnt` của cùng một title đo
  sáng ra **3**, chiều ra **5**; `episode_cnt` thì đứng yên. Tập bị khoá **không xuất hiện ở bất kỳ field nào**
  (không có placeholder, không có "mở app để xem"), nên nguồn chỉ có 3–5 tập đầu mỗi phim. Đây là giới hạn sản
  phẩm, phải ghi thẳng vào comment của file nguồn và vào tài liệu — đừng để người dùng tưởng rule sai.
- **Bài học 7 — ma trận `definition` và các mã lỗi thật đo được:** `720p` OK; `540p`/`270p`/`1080p`/`raw` trả
  **400**; `480p`/`360p` trả DASH hoặc **502**; `series_id` không khớp `item_id` trả **403**. `/api/search/result/`
  thỉnh thoảng **502** — vòng retry có sleep, và đo bằng `curl -L --compressed` chứ đừng gửi tay
  `accept-encoding: gzip` qua `urllib` (nhận nguyên bytes nén rồi tưởng API hỏng).
- **Bài học 8 — gọi đúng tên lớp chặn trước khi tin "có SDK là có chữ ký":** `hi.76e388bfaa.js` khai danh sách
  đường dẫn đi qua bdms signing, phủ `/api/video/protected/` và `v\d+-(reading|hgweb).qznovelvod.com`. Nhưng mọi
  endpoint đã thử đều trả lời **ẩn danh**: không Cloudflare, không bắt UA, không cần Referer, không cookie, không
  signature. Tương phản với `downloads.vntts.site` (phải giả TLS của Chrome) và `tutienhoi.com` (`403` khi thiếu
  UA). Kết luận: giữ header lịch sự, **không** ký request, không giả mobile SDK.
- **Bài học 9 — khi cầu nối trình duyệt tắt thì HTML là người chỉ đường:** personal browser trả
  `PERSONAL_BROWSER_DISABLED`; không đoán mò `/api/search`, mà đọc script khởi tạo bdms nằm trong chính trang
  `/search` — nó liệt kê `/api/search/result/` (10 kết quả/trang, `totalPages` ~22) và `/api/search/suggestion/`.
- **Bài học 10 — tìm kiếm tiếng Việt vô dụng trên site tiếng Trung:** explore là đường chính. Nhét **tên tiếng Việt
  làm nhãn tab** chứ không phải chuỗi truy vấn (`romance` → "Tinh cam", `costume` → "Co trang", `fantasy` →
  "Huyen huyen"), và dùng đường dẫn canonical: `/category/comic` chạy, `/category/comic/romance` → `404` (`curl`
  vào `/category?tab=2` chỉ ra trang "Moved Permanently" 17 byte). Tab được sinh từ chính danh sách category moi
  ra trong blob, không bịa.
- **Bài học 11 — `java.post` nhận chuỗi thật, không nhận `ConsString` của Rhino (lỗi chỉ máy thật mới lộ):**
  offline harness bọc `java.post` bằng curl nên không bao giờ chạm vấn đề. Trên máy, rule gọi
  `java.post(SS(u), String(bo), HD)` chết ngay: `java.lang.ClassCastException:
  org.mozilla.javascript.ConsString cannot be cast to java.lang.String`. Rhino giữ phép nối chuỗi dạng
  **lazy node**, còn `String(x)` **không flatten** — nó trả lại đúng ConsString đó. Phải gọi
  `String(x).toString()` thì mới ra `java.lang.String` thật. URL và body đều nối bằng `+` nên cả hai đều dính.
  Phòng bệnh: mọi tham số chuỗi đưa vào `java.get`/`java.post` phải đi qua helper flatten.
- **Bài học 12 — `java.post` bắn exception khi server trả 403, chứ không trả body lỗi:** đo qua cầu nối, tập phim
  truyện tranh (`7111943588446997534`) khiến cả hai endpoint trả mã `0` trong bản đồ mã hoá — nghĩa là lời gọi
  **ném**, thân rỗng. Cùng item đó gọi từ sandbox thì nhận `403 {"error":…}`. Vậy `catch` nuốt mất tín hiệu
  "bị khoá"; phải ghi nhận cả mã lỗi (`[Number(r.statusCode()), body]`, `0` = ném) để rule phân biệt
  "không có mạng" với "server từ chối khách", và in thông báo tiếng Việt tương ứng (`[KHO CHAY]`).
- **Bài học 13 — muốn vượt trần tập miễn phí thì phải đăng nhập, và fork này cho đi đường tắt: cookie jar dùng
  chung:** người dùng báo "phim free mà vẫn 5 tập" — đo lại đúng: 14/14 series có `pay_type: 0` (không thu tiền)
  vẫn `accessible_episode_cnt = 5`, vậy trần này là **cửa tài khoản**, không phải paywall, và rule không sửa được.
  Cách duy nhất hợp lệ: làm cho request của rule **mang cookie đăng nhập**. Trên máy, `java.get('.../cookies')`
  sau khi app gọi `httpbin.org/cookies/set?hgtest=1` trả `{"cookies":{"hgtest":"1"}}` → `java.get`/`java.post` của
  rule và các fetch của app **chung một cookie jar**, chỉ cần `enabledCookieJar: true` + `loginUrl` để người dùng
  đăng nhập ngay trong app. Đường đã thử và chết: biến nguồn `{{hgcookie}}` — scope `@js:` đo được chỉ có
  `java`, `Packages`, `javax`, `net`, `getClass`, `JavaAdapter`, `JavaImporter` (không có `app`, `api`, `getVar`,
  `getCookie`), mà `{{var}}` chưa khai báo thì Rhino bắn `ReferenceError` ngay trong `@js:`; `POST /saveBookSource`
  còn **âm thầm bỏ** `bookSourceVariable`/`variables`/`loginCheckUrl` nên có muốn nhét cũng không xuống DB. Bài học
  chung: đừng thiết kế rule phụ thuộc biến nguồn trước khi đo xem fork có nạp chúng không; và luôn đọc lại source
  vừa save để biết field nào sống.
- **Số đo chốt (06-12):** harness offline đủ 5 mốc — **65/65 đỗ**; E2E live trên series `7710503618658454553` —
  INFO đủ trường, TOC **5** mục, mọi content URL range-check `206 video/mp4`. **Cầu nối điện thoại (06-12,
  `bridge_debug.py` qua tunnel):** Search `drama` → **10** sách; Khám phá `real-drama` **24**, `comic` **24**,
  `ai-drama` **24**; Info + Toc tự động **5** tập; Content phim người thật và phim AI ra URL
  `https://v*-hgweb.qznovelvod.com/...` (`mime_type=video_mp4`); Content tập của series truyện tranh →
  `[KHO CHAY]` đúng như thiết kế. Đã `POST /saveBookSource` bản cuối vào DB máy. **Lần cài thứ hai (06-12, sau khi
  bật đăng nhập):** save 200, đọc lại thấy `enabledCookieJar: true`, `loginUrl` nguyên vẹn, `loginCheckUrl` bị bỏ;
  chạy lại đủ mốc không hồi quy — Search **10**, `real-drama` **24**, Info + Toc **5**, Content
  `v11/v3-hgweb.qznovelvod.com/...mime_type=video_mp4`. Fixture: `search.json` 16 249 B,
  `detail.html` 208 111 B, `detail2.html` 313 533 B, 4 trang category 149–261 KB. File **27 885 B**, 23 khoá,
  **44** tab, **30** khối `@js:`, `customOrder: 102`, nhóm `Video`, `respondTime: 180000`,
  `enabledCookieJar: true`, `loginUrl = https://hongguoduanju.com/`; ký tự ngoài ASCII duy nhất là `☆` (không Hán,
  không emoji, không ký tự vô hình).
  Chưa xác nhận: người dùng bấm play thật trong app (debug chỉ chứng minh rule trả đúng URL), và số tập mở ra **sau
  khi đăng nhập**.
- **Cập nhật 08-12 — chính cái endpoint tưởng chết lại là endpoint đúng, và đường "công khai" chỉ là 10 giây:**
  khi thử dựng nguồn từ registry vBook, `POST /api/video/protected/play-info` và `.../fallback-play-info` gọi từ
  sandbox trả `400` với body `{"error":"protected_playback_unavailable"}` / `{"error":"public_fallback_unavailable"}`
  (42 và 39 byte) — nhìn như site đã khoá khách. Hai cú POST **y hệt** chạy trong app (qua `java.post` của rule,
  chung cookie jar với app) lại trả `200`. Bài học: endpoint gắn phiên/IP thì sandbox **không được quyền kết luận**
  thay thiết bị; phải đo lại bằng cầu nối trước khi ghi "chết".
  Cùng lượt đó phát hiện `/video/public/<item_id>/360p.mp4` xuất hiện **3 lần** trong HTML trang player
  (`contentUrl` JSON-LD, `<video src>`, `<noscript><a>`) và tải được thật (`206 video/mp4`, `moov` ở byte **36**).
  Nhưng box `mvhd`: `timescale 1000`, `duration 10000` = **đúng 10.0 giây**, còn `publicVideoSeo.durationSeconds` của
  cùng tập là **248.756** → **bản xem thử**. Đo thêm: `540p`/`720p`/`1080p`/`480p`/`270p`/`source` → `404`;
  `publicVideoSeo.available` chỉ `true` ở **tập đầu** nên không được dựa vào cờ đó. Bản cả tập (nhánh
  `fallback-play-info`) đo `content-length` **18 536 692 B**, `content-type video/mp4`, `accept-ranges bytes` — và vì
  `java.get` của app **cắt body ở ~2 001 150 byte**, muốn biết độ dài thật phải đọc **header**, đừng đếm độ dài chuỗi.
  Thứ tự giai URL chốt: `fallback-play-info` → `legacy_play_info.main_url` → `play_info.main_url` (trừ URL chứa
  `media-video-avc1`) → ladder `/video/public/` **cuối cùng** + toast "chỉ bản xem thử ~10 giây". Probe riêng cho từng
  kiểu gọi: `java.get(url, object-literal)` **206**, `java.get(url, HashMap)` **206**, `java.get(url)` một tham số →
  **`Cannot find function statusCode in object`** (nó trả chuỗi), `java.ajax(url)` tải **1 306 240 byte** (đừng dùng
  để thăm URL), `java.post` cả hai kiểu header đều **200**. Bản chạy lại trên máy: Search **10**, Info 103 tập / mở
  miễn phí 5, Toc **5**, **5/5** tập trả `v3-/v11-/v26-hgweb.qznovelvod.com/…&mime_type=video_mp4`, vid giả →
  `[KHO CHAY]`. File **27 885 → 29 864 B**, `ruleContent` 2 111 → **2 621**, `bookSourceComment` 2 177 → **3 635**,
  `exploreUrl` **4 559** không đổi; đã `--save` lại và đọc `GET /getBookSource?url=https://hongguoduanju.com/` xác
  nhận DB máy khớp file từng trường.
- **Chắt sang đâu:** `references/09-source-inventory.md` (dòng `hongguoduanju` + mục "Nguồn video nước ngoài"),
  `docs/legado/books.md` (mục cùng tên), `legado/books/README.md` (nợ kỹ thuật của nguồn này),
  `memory/episodic/decisions-log.md` + `lessons-learned.md`.


## 27. Tab sắp xếp trong màn hình Tìm kiếm (`sangtacviet`, 07-12): `searchUrl` nhiều nhãn là cơ chế có sẵn, không phải hack rule

Bối cảnh: người dùng gửi ảnh màn hình trang tìm kiếm của site, chỉ ra web có mục "Lượt đọc tổng" nhưng tìm trong
app thì kết quả luôn theo thứ tự "vừa có chương mới". Muốn gõ `tu tien` rồi sắp theo tổng lượt đọc **ngay trong
app**. Đây không phải lỗi rule — `searchUrl` cũ chỉ ghim đúng một URL.

- **Bài học 1 — site đã có sort thì đo sort, đừng dò CSS:** endpoint `/io/searchtp/searchBooks` nhận `sort`
  **đồng thời** với `findinname`. Đo 07-12 với từ khoá `tu tien`: mọi sort trả cùng **48** card nhưng **sách đầu
  khác nhau** và byte đáp án khác nhau (84 629 không sort, 82 786 `new`, 90 499 `update`, 91 641 `view`, 92 083
  `viewweek`, 92 083 `viewday`, 92 522 `like`, 88 299 `following`, 93 998 `bookmarked`) → sort thật, không phải
  tham số trang trí.
- **Bài học 2 — Legado đã có chỗ cho việc này: `searchUrl` chấp nhận nhiều URL nối bằng `&&`, mỗi URL gắn nhãn
  dạng `Nhan::URL`:** đúng cú pháp mục D của `creation/reference.md` (vốn hay dùng cho `exploreUrl`). Mỗi nhãn hiện
  thành một mục chọn **ngay trong màn hình Tìm kiếm**: gõ từ khoá, bấm nhãn, kết quả theo nhãn đó. Không cần
  `variable`, không cần `loginUi`, không đụng `ruleSearch`. Phần tử **đầu tiên** là thứ tự chạy khi người dùng không
  chọn nhãn nào, nên giữ nó bằng hành vi cũ để không hồi quy.
- **Bài học 3 — nhãn có dấu sống tốt, và app gỡ nhãn trước khi fetch:** cài bản 9 nhãn rồi debug trên máy.
  `Luot doc tong::…` cho ra **đúng** sách đầu như bản không nhãn cùng `sort=view` (`Nguyên lai ta là tu tiên đại
  lão`, `/truyen/uukanshu/1/140970/`), trong khi mặc định trả `Đô thị tu tiên, các ngươi luyện…`
  (`/truyen/uukanshu/1/199867/`) → nhãn bị app cắt sạch, `sort` xuống tới server. Bản nhãn tiếng Việt (`Mac dinh`,
  `Mới`, `Mới cập nhật`, `Lượt đọc tổng`, `Lượt đọc tuần`, `Lượt đọc ngày`, `Lượt thích`, `Lượt theo dõi`,
  `Lượt đánh dấu`) chạy y hệt (48 kết quả) → dán nhãn có dấu được; quy tắc ASCII của repo chỉ trói **file**, còn
  tên hiển thị trong DB máy thì ưu tiên dễ đọc.
- **Bài học 4 — ScriptException trong log debug chưa chắc do mình gây ra:** sau khi save, log in
  `com.script.ScriptException: DIAG att=1 rc=… raw={"code":"1","err":"Nguon da chet…"}` từ `ruleContent`. Mở bản
  **backup trước khi sửa** thấy chính marker `DIAG` đã nằm trong nguồn từ trước → đó là cú throw tự vệ của rule khi
  mirror `uukanshu` trả lỗi cho **chính văn một cuốn cụ thể**, chẳng liên quan gì tới `searchUrl` (Search, Info, Toc
  của cùng cuốn đó vẫn chạy, 72 chương). Muốn quy kết, luôn so với backup.
- **Số đo chốt (07-12):** `legado/books/sang-tac-viet.json` **19 446 → 20 652 B** (25 khoá, 66 tab khám phá,
  `searchUrl` dài **924**, 9 phần tử); `sources.json` **382 827 → 384 033 B**; `catalog.py validate` vẫn
  `OK: 0 errors, 0 warning(s)`. `{{page}}` toàn lane **756 → 764** (+8, mỗi URL một `{{page}}`) còn số đo `{{page}}`
  **riêng trong `exploreUrl`** giữ nguyên **734**; tab khám phá **1018**, `@js:` **239** không đổi. Trên máy:
  `POST /saveBookSource → 200`, đọc lại DB thấy `searchUrl` **1563** ký tự / **9** nhãn, 66 tab, `customOrder: 11`,
  `enabled: true`, search `tu tien` → **48** sách. Chưa xác nhận: cú bấm nhãn thật trên màn hình Tìm kiếm — cầu nối
  mới chứng minh app parse được nhãn và fetch đúng URL tương ứng.
- **Đính chính (cùng ngày, sau khi người dùng bấm thử trên máy):** câu "mỗi nhãn hiện thành một mục chọn trong màn
  hình Tìm kiếm" là **SAI với fork này**. Người dùng tìm `trường sinh` vẫn ra đúng thứ tự mặc định và báo APK **không
  có chỗ chọn** — debug bridge chỉ chạy **URL đầu tiên** của `searchUrl`, các nhãn còn lại là chữ chết. Bằng chứng
  "app parse được chuỗi nhiều nhãn" không đương nhiên là "người dùng chọn được". Kết luận về UI bắt buộc phải có
  người dùng hoặc ảnh màn hình xác nhận, không suy từ log. §28 ghi cơ chế thay thế đã chạy thật.

- **Chắt sang đâu:** `references/09-source-inventory.md` (dòng `sang-tac-viet` + bảng số đo), `docs/legado/books.md`
  (mục mới "Tab sắp xếp khi tìm kiếm"), `legado/books/README.md`, `memory/episodic/decisions-log.md` +
  `lessons-learned.md`. Cơ chế này đáng áp cho mọi nguồn có sort (`sto9`, `feixingwen`, `lcread`, `talebed`,
  `xtruyen`…) nhưng **phải đo sort trên máy trước**, đừng copy mù.


## 28. Sắp xếp khi tìm kiếm, cách thật chạy được trên fork (`sangtacviet`, 07-12): mã hoá lựa chọn vào **chính từ khoá**

Bối cảnh: §27 vừa cài đã bị người dùng bác — tìm `trường sinh` vẫn ra "mới cập nhật", vì APK không cho chọn
sub-source của `searchUrl`. Phải tìm cơ chế khác **không phụ thuộc** tính năng mới của UI. Đo tiếp trên máy thật, kết luận trong một buổi.

- **Bài học 1 — `searchUrl` chấp nhận biểu thức `{{…}}` JS và `key` nằm sẵn trong phạm vi:** đây là đường còn sống.
  Viết `findinname={{(function(){…})()}}&sort={{(function(){…})()}}` thì app eval được, không ReferenceError, và
  `String(key)` cho đúng từ khoá người dùng gõ. Nghĩa là **mã hoá lựa chọn sắp xếp vào chính từ khoá**: người dùng gõ
  `truong sinh#tuan` → phần `#tuan` bị cắt khỏi `findinname` và biến thành `sort=viewweek`. Không cần tab, không cần
  biến nguồn, không cần APK tính năng gì thêm.
- **Bài học 2 — biến nguồn cũng chết ở cùng chỗ với `hgcookie` (§26 Bài học 13):** thử `variableComment` khai báo
  `{"key":"sortmode","value":"view","type":"radio","options":[…]}` rồi tham chiếu `{{String(sortmode)}}` trong
  `searchUrl` → máy bắn `com.script.ScriptException: ReferenceError: "sortmode" is not defined` ngay từ bước Search,
  **kể cả khi đã có `value` mặc định**. Vậy `variableComment` chỉ là định nghĩa để app vẽ ô nhập; giá trị không được
  nạp vào phạm vi `{{}}` của URL. Đừng thiết kế tính năng nào dựa trên biến nguồn cho tới khi đo xong cú này.
- **Bài học 3 — đối chiếu kết quả của app với kết quả của site, từng sort một:** cầu nối in `Lấy thành công:` bị cắt
  ở dấu cách đầu tiên nên **không đọc được** `&sort=` trong log. Cách chứng minh đúng: so **sách đầu tiên** app trả
  với sách đầu tiên site trả cho cùng sort. `truong sinh` → app ra "Bắt đầu trường sinh vạn cổ…" = site `sort=view`;
  `truong sinh#tuan` → "Trường sinh tu tiên, từ vẽ phù bắt đầu" = site `sort=viewweek`; `truong sinh#khong` →
  "Nguyệt tìm táng Aigues lệ…" = site không sort; `tu tien#moi` → "Tu tiên: Ta dựa vào thu về phế phẩm thành Thánh" =
  site `sort=new`. Bốn cặp trùng khít, mỗi kiểu 48 kết quả → vừa chứng minh `sort` được map đúng, vừa chứng minh
  `#tag` bị cắt sạch khỏi từ khoá (nếu còn thì site trả 0 kết quả).
- **Bài học 4 — mặc định phải là cái người dùng hỏi, không phải cái an toàn nhất:** người dùng muốn "tổng lượt đọc",
  nên khi từ khoá **không** có `#tag`, rule trả `sort=view` chứ không trả rỗng. Hệ quả phải nói thẳng: thứ tự mặc định
  của nguồn này **đã đổi** so với trước (trước là "vừa có chương mới"), ai muốn như cũ gõ `#khong`.
- **Bài học 5 — `#tag` chỉ được nhận khi trùng bảng từ điển:** nhánh `if(mp[t]===undefined) return k;` giữ nguyên từ
  khoá khi người dùng gõ dấu `#` cho việc khác (tên truyện có `#`, ký tự đặc biệt…), nên tính năng không phá tìm kiếm
  thông thường. Bảng tag: `tong` (view), `moi` (new), `capnhat` (update), `tuan` (viewweek), `ngay` (viewday),
  `thich` (like), `theo` (following), `dau` (bookmarked), `khong` (không sort).
- **Số đo chốt (07-12):** `legado/books/sang-tac-viet.json` **20 652 → 20 578 B**, `searchUrl` từ 9 nhãn (1571 ký tự,
  chết) còn **1 URL 721 ký tự** chứa hai biểu thức `{{}}`; `sources.json` **384 033 → 383 959 B**; `{{page}}` toàn lane tụt **764 → 756** (chín URL thành một);
  `catalog.py validate` → `OK: 0 errors, 0 warning(s)`. Trên máy: `POST /saveBookSource → 200`, đọc lại DB thấy
  `searchUrl` 719 ký tự, **0** lần `::`, **0** lần `&&`, 66 tab khám phá giữ nguyên, `customOrder: 11`,
  `variableComment` còn nguyên biến vi/zh; ba lần search (`truong sinh`, `tu tien#moi`, `truong sinh#khong`) đều
  **48** sách và **không** lỗi script. Chưa xác nhận: người dùng gõ thử `#tag` trên bàn phím thật.
- **Chắt sang đâu:** sửa trực tiếp §27 (mục "Đính chính"), `references/09-source-inventory.md` (dòng
  `sang-tac-viet` + mục "Sắp xếp khi tìm kiếm"), `docs/legado/books.md` (mục cùng tên), `legado/books/README.md`,
  `memory/episodic/decisions-log.md` + `lessons-learned.md`. **Áp dụng chung:** ở fork này, muốn người dùng chọn
  chế độ lúc tìm kiếm thì nhét lựa chọn vào **từ khoá**, đừng dùng nhãn `searchUrl`, đừng dùng biến nguồn.

## 29. Nguồn đã cài sẵn mà thiếu Khám phá (`twkan.com`, 07-12): khi sandbox bị Cloudflare chắn thì cái máy thật là con mắt duy nhất

Bối cảnh: `twkan.com` (truyện chữ tiếng Hán, bảng phiên âm truyền thống) **đã nằm trong app** từ trước, Tìm kiếm và
Đọc chạy bình thường, nhưng `enabledExplore: false` và `exploreUrl` rỗng nên mở tab Khám phá của nguồn ra trang
trắng. Việc cần làm chỉ là dựng danh mục — không phải viết lại nguồn. Trở ngại nằm ở chỗ khác: **gọi từ sandbox là
chết**. Năm User-Agent khác nhau (Chrome desktop, Chrome Android, okhttp, curl, có/không Referer) gửi thẳng tới
`/novels/…` lẫn `/book/…` đều nhận `403` do Cloudflare, trong khi chính URL đó trên máy thật trả `200` và render đủ
danh sách. Nghĩa là mọi quy trình quen thuộc (fetch HTML trong sandbox, chạy harness JS offline trên fixture) đều
không dùng được; chỉ còn cầu nối debug 1122/1123.

- **Bài học 1 — không có HTML thì bắt app in HTML ra log giúp:** đặt `ruleExplore.bookList` thành một khối `@js:`
  trả `ArrayList` **một** phần tử là `String(result)` — danh sách lúc này gồm đúng "một cuốn sách" mà tên là nguyên
  văn trang. Các field còn lại (`name`, `bookUrl`, `kind`, `intro`…) mỗi cái lấy **một mẩu nhỏ** bằng regex hoặc
  `substring(i, i+n)`. Chạy một key `Nhan::URL` là log debug in ra cả cấu trúc trang: tên nhóm, id thể loại, số
  thẻ `<li>`, markup từng item. Đây là cách duy nhất khảo sát được nguồn chắn sandbox, và nó rẻ: một lần debug =
  một lát cắt trang.
- **Bài học 2 — log WebSocket cắt dòng dài (~300 ký tự), nên một lát cắt không đủ:** muốn thấy phần sâu hơn thì
  tăng offset trong `substring`, hoặc tách thêm field thứ hai thứ ba cùng đọc một vùng. Đừng kết luận "trang không
  có X" chỉ vì dòng log cụt. Ở cú này chính nhờ offset mới thấy khối `.labelbox` chứa **hai** `label` (tác giả rồi
  trạng thái) và `.zxzj` chứa chương mới nhất — hai chỗ mà rule CSS sau này bám vào.
- **Bài học 3 — bẫy `##` trong rule quay lại đúng chỗ đau nhất:** lúc đầu viết `bookList: @js:` nối nhiều lệnh bằng
  dấu phân cách có hai dấu thăng, máy bắn `EvaluatorException: unterminated string literal`. `##` là ký tự **chế độ
  thay thế** của Legado, gặp nó trong rule là app cắt rule ra làm hai đoạn để `before##after`, nên cú pháp JS bị
  xẻ đôi. Luật sắt: trong rule `@js:` **không được xuất hiện `##`**; muốn tách nhiều lần thay thì dùng nhiều field
  khác nhau (`replaceRegex` riêng), không nối chuỗi.
- **Bài học 4 — mỗi khối `@js:` phải là IIFE một dòng và có `return` rõ:** script nhiều dòng bị log cắt làm mất
  nhánh; hàm không `return` thì app nhận `undefined` và báo "danh sách rỗng" chứ không báo lỗi script. Kèm luật cũ:
  danh sách phải là `Packages.java.util.ArrayList` thật, chuỗi Rhino sinh ra phải flatten
  `String(x).toString()` nếu định so sánh hoặc nối vào URL.
- **Bài học 5 — quên `--save` là nguồn của một giả thuyết sai hoàn toàn:** sửa rule xong chạy debug mà không truyền
  `--save` thì DB trên máy vẫn là bản cũ, log in ra lỗi của **ba phiên trước**. Đã suýt kết luận "server cắt rule ở
  300 ký tự" chỉ vì số đo độ dài rule đọc ngược từ DB (`GET /getBookSource?url=`) khác hẳn file. Nghiệm đúng: bao
  giờ cũng `--save` rồi **đọc lại DB** đo độ dài từng field trước khi tin log.
- **Bài học 6 — một khuôn URL bốn tham số thì không cần `@js:` nào cả:** sau khi khảo sát đủ, toàn bộ danh mục rút
  về `https://twkan.com/novels/<loai>_<the loai>_<trang thai>_<trang>.html` với `loai` in `newhot` (mới nóng),
  `weekvisit` (lượt đọc tuần), `allvote` (đề cử), `ticket` (vé tháng); `the loai` `0`..`10`; `trang thai` `0` đang
  tiếp diễn, `1` hoàn thành; `trang` từ `1`, mỗi trang **30** thẻ `<li>` (khác trang tìm kiếm: **48**). `ruleExplore`
  vì thế là CSS thuần, **0** khối `@js:` — nguồn cũ (tìm kiếm + đọc) giữ nguyên, chỉ thêm `exploreUrl` + bật
  `enabledExplore`. Khuôn gọn kiểu này là kết quả tốt nhất của khảo sát: càng ít JS càng ít chỗ để chết.
- **Bài học 7 — tab nhóm: chip đầu nhóm cũng là một tab thật, đừng để trùng URL:** `style.layout_wrapBefore` chỉ
  đẩy chip xuống hàng mới, nó **không** tạo một nhãn tiêu đề vô hại. Bản đầu đặt chip tiêu đề ("Bảng xếp hạng (mọi
  thể loại)") trỏ trùng URL với chip thứ hai ("Mới hot") nên người dùng thấy hai nút y hệt nhau. Bản chốt đặt tên
  chip mang luôn nhãn nhóm — `Xếp hạng: Mới hot`, `Tiếp diễn: Ngôn Tình`, `Hoàn thành: Khoa Huyễn` — 25 chip, 3
  hàng, không chip nào trùng URL, và vẫn vỡ nhóm nhờ `wrapBefore` ở chip đầu mỗi hàng.
- **Bài học 8 — đo đủ 5 target, kể cả khi "chỉ thêm tab":** thêm Khám phá không được làm hỏng đường cũ. Sau khi cài
  đã chạy lại Tìm kiếm (từ khoá gốc của site, **20** kết quả), Info, Toc (**1742** chương cho truyện `9486`),
  Content (đoạn văn thật), và hai trang liền của cùng một tab (`newhot_1_0_1` mở đầu `128095`, `_2` mở đầu `128088`)
  để chứng minh `{{page}}` phân trang thật. Tab ít kết quả (**5** sách ở thể loại linh dị) là **đúng** số truyện site
  có, không phải rule hỏng — phải đối chiếu với con số hiển thị trên site rồi mới kết luận.
- **Bài học 9 — `POST /saveBookSource` không giữ `bookSourceName` có chữ Hán:** bản đang chạy trên máy trước đó có
  ten goc chu Han (5 chu, doc la `tai wan xiao shuo wang`); đẩy file qua HTTP (UTF-8, khai báo `charset=utf-8`) thì `200 OK`, đọc lại DB thấy tên thành
  **`Twkan`** — nhãn suy ra từ domain, không phải chuỗi bị cắt hay mojibake. Cùng một cú save đó `bookSourceGroup`
  (2 chữ Hán) và toàn bộ `exploreUrl` 25 nhãn có dấu **còn nguyên**, nên đây là luật riêng của trường tên, không phải
  lỗi mã hoá chung. Hệ quả: (1) nguồn cài qua cầu nối phải đặt tên ASCII, muốn tên Hán thì người dùng sửa tay trong
  app; (2) đọc ngược DB về repo phải lấy đúng `bookSourceName` mà DB đang giữ, nếu không lần save sau lại đổi tên
  người dùng. Repo chốt `bookSourceName: "Twkan"` theo đúng máy. **Chưa phân tích tới gốc** (đo tiếp khi cầu nối sáng
  lại): gửi tên lai ASCII + Hán (vd `ABCD` them 2 chu Han) để xem app **cắt** hay **thay cả tên** bằng nhãn domain.
- **Số đo chốt (07-12):** `legado/books/twkan.json` **6 997 B**, 23 trường, `exploreUrl` mảng **25** tab = 5 bảng xếp
  hạng + 10 thể loại đang tiếp diễn + 10 thể loại hoàn thành, **25** chỗ `{{page}}`; lane books **22 → 23** nguồn
  (**375 462 → 382 459 B**), tab cộng dồn **1018 → 1043**, `{{page}}` toàn file **756 → 781**, `{{page}}` trong
  `exploreUrl` **734 → 759**, `@js:` giữ **239**; `sources.json` **383 959 → 391 365 B**; `catalog.py validate` →
  `OK: 0 errors, 0 warning(s)`. Trên máy: `POST /saveBookSource → 200`, 9 key Khám phá ra sách, chuỗi Info → Toc →
  Content suốt. Chưa xác nhận: người dùng bấm Khám phá thật trong app.
- **Chắt sang đâu:** `legado/books/twkan.json` (mới), `references/09-source-inventory.md` (dòng `twkan` + mục "Khám
  phá `twkan`"), `docs/legado/books.md` (mục "Khám phá cho nguồn đã cài sẵn"), `legado/books/README.md` (bảng trạng
  thái + mục "Ngoại lệ ký tự"). **Áp dụng chung:** nguồn nào sandbox gọi không tới thì đừng bó tay — dùng `@js:` dump
  `String(result)` qua cầu nối để đọc trang; nguồn nào đã cài sẵn mà thiếu Khám phá thì chỉ cần thêm `exploreUrl` +
  `ruleExplore`, giữ nguyên phần còn lại để không mất kệ truyện.

## 30. Việt hoá cả màn đăng nhập (`alicesw.com`, 08-12): nhãn ô nhập là khoá chính, và tên có dấu thì cầu nối giữ nguyên

Bối cảnh: người dùng yêu cầu dịch sang tiếng Việt nguồn `alicesw.com` **bản đang cài trong app**, kèm cả trang đăng
nhập. Repo lúc đó chỉ có `alicesw.json` — một nguồn khác cùng domain nhưng là bản `.tw` đơn giản (chỉ tìm kiếm + đọc +
chỉ tìm kiếm + đọc + API JSON phân trang nhẹ). Bản trên máy mới là bản thật người dùng dùng: 28 trường, có `jsLib` (4 576 ký tự hàm dùng chung),
`loginUi` (chuỗi JSON, **25** mục), `loginUrl` (**14 333** ký tự JS viết màn đăng nhập), `ruleBookInfo.init` cache
JSON của truyện vào `book.putVariable("ASW")`. Việc đầu tiên vì thế không phải dịch mà là **lấy đúng bản từ DB**
(`GET /getBookSources`, rồi `GET /getBookSource?url=`) rồi mới đụng tới chữ.

- **Bài học 1 — nhãn ô nhập trong màn đăng nhập là khoá tra cứu, không phải chữ hiển thị:** Legado ghép ô nhập của
  `loginUi` với code trong `loginUrl` **theo đúng chuỗi nhãn**. Nhãn sống ở ba nơi và phải giống hệt từng ký tự:
  `loginUi[i].name` == `r["<nhan>"]` trong `loginUrl`, và khoá `so["<nhan>"]` mà `ruleBookInfo.init` ghi vào
  `putLoginInfo` cũng phải nằm trong tập đó. Đo thật trên bản chốt: **5/5** nhãn `text`/`password` của `loginUi` khớp
  chính xác với tập khoá `r[...]` của `loginUrl`; `init` thì chỉ dùng **một** khoá (`ID truyện`) để điền trước. Đổi
  chữ ở một chỗ là form mất giá trị điền sẵn hoặc nút bấm không lấy được gì, mà app **không báo lỗi** — nó chỉ im
  lặng trả form trống. Năm khoá: trang công bố URL, tên đăng nhập/email, mật khẩu, ID truyện, nhãn tự chọn.
  Nghiệm chốt: sau khi dịch, so **tập khoá tĩnh** `set(loginUi text/password)` với `set(r[...])` và xét tập con
  `set(so[...])` nằm trọn trong `set(loginUi)` trước khi cài; `loginUi` có 25 mục nhưng chỉ 5 mục
  `type: text/password` là khoá, còn lại là `button` — nhóm `button` thì đổi chữ thoải mái.
- **Bài học 2 — bác bỏ một phần §29: `POST /saveBookSource` giữ dấu tiếng Việt trong `bookSourceName`:** §29 đo tên
  chữ Hán bị thay bằng nhãn suy từ domain và ghi "chưa phân tích tới gốc". Cú này trả lời: gửi `bookSourceName` =
  `Alicesw - Ái Lệ Thư Ốc` (có dấu, 22 ký tự) thì đọc lại DB ra **đúng nguyên chuỗi**, `bookSourceGroup` `Tu che`
  cũng vậy. Nghĩa là luật của fork chỉ gắt với **chữ Hán**, không phải với mọi ký tự ngoài ASCII. File repo vì thế
  mirror được chính xác tên mà máy đang giữ.
- **Bài học 3 — dịch một khối JS 14 KB bằng sed là tự sát; phải dùng thay thế literal có "chết to":** viết script
  dạng `rep(field, pairs)`: với mỗi cặp literal, đếm số lần xuất hiện và **dừng ngay** nếu không thấy (`KHONG THAY`),
  hoặc nếu cặp ghi rõ số lần mà đếm lệch. Không có bước này thì dịch xong file vẫn parse được, `node --check` vẫn
  xanh, nhưng nửa số chuỗi tiếng Trung còn nằm lại và chỉ người dùng bấm máy mới thấy. Số cặp đã chốt: `loginUrl` 61,
  `ruleBookInfo` 27, `exploreUrl` 31, `loginUi` 25, `bookSourceComment` 12, `jsLib` 2, `ruleContent` 3, `ruleToc` 3,
  `ruleSearch` 1, `ruleExplore` 1, `variableComment` 1.
- **Bài học 4 — bẫy escape khi field là object/array:** với trường dict-list (`ruleBookInfo`…), script serialize bằng
  `json.dumps(..., ensure_ascii=False)` rồi mới thay chuỗi, nên literal phải đi qua **cùng một hàm escape**
  (`json.dumps(a)[1:-1]`) — dấu nháy trong JS (`so["ID"]`) biến thành `\"`. Viết literal thô thì `count()` ra 0 và
  script chết với thông báo gây nhiễu ("chuỗi không tồn tại") trong khi nó có thật trong file.
- **Bài học 5 — gỡ icon: làm theo từng string literal, và coi chừng backreference:** không được xoá emoji toàn file vì
  icon nằm lẫn trong chuỗi nối và trong comment. Cách đúng: regex bắt từng literal `(["'])([^"'\n]*)\1`, chỉ dọn bên
  trong literal. Hai cú vấp: (1) viết regex trong chuỗi Python **không phải raw** thì `\1` thành ký tự chr(1) chứ
  không phải backreference — regex không khớp literal nào, script chạy "thành công" nhưng nhãn vẫn thừa dấu cách đầu
  chuỗi; phải viết `\\1`. (2)Left-trim mọi literal bị đụng làm **dính hai chuỗi nối nhau**
  (`"Nguồn hiện tại:" + u` thành `Nguồn hiện tại:www…`); chỉ trim khi literal đó **bắt đầu** bằng icon.
  Chính sách chốt: xoá hết pictograph, ngoặc vuông đầy `U+3010`/`U+3011` → `[]`, `:` fullwidth → `: `; **giữ** dấu phẩy fullwidth trong `split`,
  `·` làm ký tự nối, và cây comment `┌ └`; `U+2714` tick đổi thành `*` vì nó là glyph duy nhất còn lại.
- **Bài học 6 — đừng dịch chip `kind`:** tap một chip Khám phá gửi **chính text của chip** đi làm từ khoá tìm kiếm, mà
  site không nhận từ khoá tiếng Việt (đo: 0 kết quả). Nên `ruleExplore.kind`/`ruleSearch.kind` giữ nguyên chữ gốc, chỉ
  **tiêu đề tab** là dịch được vì URL của tab mang theo `category_id`/block id. Chữ Hán còn lại vì thế nằm toàn bộ
  trong bảng tra `ASW_vi` (`jsLib`, **43** mục, 41 khoá Hán → giá trị Việt, 0 giá trị Hán) và 3 dấu câu fullwidth.
  Hàm tra có vòng lặp "chứa chuỗi" nên thể loại mới trên site vẫn ra nhãn Việt một phần.
- **Bài học 7 — dịch là một dịp đọc lại code và lộ bug có sẵn:** hai lỗi tìm được khi đọc từng dòng. (1) Cờ hoàn
  thành chỉ đọc `d.publish_status`, mà khối `@js:` này không đọc `d.status` chút nào, nên truyện chỉ set `status` sẽ
  luôn ra "đang viết" (**chưa đo lại triệu chứng** từng truyện cụ thể); sửa thành `d.status === "completed" || d.publish_status === "completed"` để chấp cả hai. (2) `GET /api/v1/search/hot` trả
  `404 page not found` trên **mọi** dòng đã probe, cụm tag nóng của Khám phá luôn rỗng; nó nằm trong `try/catch` nên
  chưa ai thấy. Cả hai là lỗi của nguồn gốc, không phải do dịch.
- **Bài học 8 — không có browser vẫn kiểm được: `node --check` + harness replay:** chạy `node --check` cho `jsLib`,
  `loginUrl` và **từng** khối `@js:` (bọc trong `function __x(){ … }` vì khối lẻ dòng không parse được độc lập) —
  17/17 pass. Riêng `exploreUrl` thì dựng harness Node: stub `java.ajax/get/log`, `source.getVariable`,
  `Packages.java.util.ArrayList`, đưa fixture API thật vào, rồi gọi hàm. Cú vấp: harness thiếu `return` thì
  `__run()` trả `undefined`, và nếu `return JSON.stringify(out)` đặt sai chỗ (rơi vào trong hàm `push`) thì kết quả
  cụt — phải chèn đúng trước ngoặc đóng của khối wrapper.
- **Số đo chốt (08-12):** `legado/books/alicesw-com.json` **44 448 B**, 28 trường, icon **0**, chữ Hán **113** (110 ở
  khoá `ASW_vi` + 3 dấu fullwidth). Lane books **23 → 24** nguồn (**382 459 → 426 907 B**), tab tĩnh giữ **1043**
  (nguồn mới sinh tab bằng `@js:` nên **0** tĩnh, chạy thật ra **50**), `{{page}}` toàn file **781 → 792**, trong
  `exploreUrl` **759 → 769**, `@js:` **239 → 254**, array-form **21/24**; `sources.json` **391 365 → 436 300 B**,
  `catalog.py validate` → `OK: 0 errors, 0 warning(s)` với `books: 24 active`. Trên máy: `POST /saveBookSource → 200`,
  Tìm kiếm **20** kết quả, một tab Khám phá động **20** sách, chuỗi Info → Toc (**13-14** chương) → Content chạy suốt,
  nhãn tab/nút/toast đều Việt và không icon. Chưa xác nhận: bấm nút Đăng nhập thật sau khi đổi nhãn (mới chỉ so khớp
  khoá tĩnh), và chưa đo lại cụm tag nóng.
- **Chắt sang đâu:** `references/09-source-inventory.md` (dòng `alicesw-com` + mục "Việt hoá"), `docs/legado/books.md`
  (mục "Việt hoá nguồn đang cài trong app"), `legado/books/README.md` (bảng trạng thái + nhóm + "Ngoại lệ ký tự" +
  nợ). **Áp dụng chung:** (1) khi người dùng nói "nguồn trong app", đọc DB trước — repo có thể đang giữ một bản khác
  cùng domain; (2) trước khi sửa chữ trong `loginUi`/`loginUrl`, liệt kê tập khoá và so khớp ba phía; (3) mọi đợt thay
  chữ hàng loạt phải là bảng literal có đếm số lần, không phải regex mù; (4) gỡ icon thì làm trong từng string literal,
  không làm toàn file.

## 31. Form đăng nhập + chip trạng thái tài khoản (`sangtacviet`, 08-12): base phải lấy từ DB, và captcha là cửa thật

Bối cảnh: người dùng gửi ảnh Khám phá của `alicesw` (có dòng "chưa đăng nhập / đã đăng nhập là ai") và muốn
`sangtacviet` làm được hai việc: **màn đăng nhập có ô tài khoản / mật khẩu** rồi bấm Đăng nhập, và **Khám phá hiện
tên nhân vật + cảnh giới** khi đã có phiên.

- **Triệu chứng 1 — sửa xong mới biết sửa nhầm file:** toàn bộ phần Chip được dựng trên `legado/books/sang-tac-viet.json`
  của repo (`bookSourceUrl` `https://sangtacviet.com`). Khi cài lên máy thì `GET /getBookSource?url=https://sangtacviet.com`
  trả `isSuccess:false`; liệt kê DB mới thấy nguồn người dùng thật sự chạy là build V4 với `bookSourceUrl`
  `http://14.225.254.182`. Đối chiếu từng trường: **15/25** khác nhau (`bookSourceName`, `bookSourceUrl`, `customOrder`,
  `header`, `loginUi`, `ruleBookInfo`, `ruleContent`, `ruleExplore`, `ruleSearch`, `ruleToc`, `searchUrl`,
  `variableComment`, `bookSourceComment`, `exploreUrl`, `lastUpdateTime`).
- **Triệu chứng 2 — `java.post` chết ngay lần gọi đầu:** `ClassCastException: org.mozilla.javascript.ConsString cannot
  be cast to java.lang.String`. Header dựng bằng object JS với giá trị nối chuỗi (`B + '/'`) — Rhino giữ kiểu
  `ConsString`, Java ép sang `String` là nổ.
- **Triệu chứng 3 — probe trả chuỗi JSON thì app báo** `java.lang.String cannot be cast to java.util.List`
  ở `AnalyzeRule.getElements`. Cùng họ với bẫy `chapterList` đã ghi ở §29.
- **Triệu chứng 4 — chip trạng thái rò markup:** chip in ra `... Hiển Thánh Nhị Trọng <span class="` vì đoạn cắt
  kết thúc giữa một tag hở.
- **Triệu chứng 5 — tên nhân vật ra `Hắc Điếm L&atilde;o Bản`:** site trả nickname lẫn **entity HTML4 kiểu cũ**.
- **Triệu chứng 6 — bấm "Đăng nhập" không vào được, web trả đúng chữ `captcha`:** không phải sai mật khẩu.
- **Triệu chứng 7 — "Xoá phiên" không làm mất phiên:** nút đầu tiên chỉ gọi `source.removeLoginInfo()`, form thì sạch
  thật nhưng Khám phá vẫn báo đã đăng nhập, vì trạng thái nằm trong cookie jar mà fork này **không** có
  `java.clearCookie`. Người dùng nêu đúng luật mong muốn: chưa đăng nhập thì chỉ một chip "Chưa đăng nhập" và
  **không** có chip cảnh giới.

- **Triệu chứng 8 — web trả `200` nhưng rỗng:** sau khi người dùng đăng xuất (trên web hoặc trong app), cookie jar
  còn lại `PHPSESSID=deleted` / `access=deleted`, và `GET /user/0/` khi đó trả **`Content-Length: 0`** — `java.ajax`
  cho chuỗi rỗng, không ném lỗi, nên chip in ra "Không đọc được trạng thái (mạng lỗi hoặc site đổi trang)". Người
  dùng đọc ảnh màn hình rồi chốt luật: **không đọc được trạng thái nghĩa là chưa đăng nhập**. Probe trên máy:
  `LEN=0 DS=N OUT=N` → 67 tab, `C0="Chưa đăng nhập"`; sandbox gọi cùng bộ cookie đó cũng ra body rỗng, gọi không
  cookie thì ra trang 32 548 B có chữ "chưa đăng nhập".
- **Số đo (bản chót):** `legado/books/sang-tac-viet.json` **20 578 → 38 085 B** (25 trường); `exploreUrl`
  **12 734 → 9 201** ký tự; `loginUi` **793 → 849 → 789** (**5** mục, **không** còn ô tài khoản / mật khẩu, hai nút
  ngôn ngữ gộp thành một `select`); `loginUrl` **40 → 6 361**; `ruleContent` **12 229 → 12 327**. Trung gian từng có bản form đầy đủ (**9** mục, `loginUi` 1 409, `loginUrl` 6 857) rồi bị bỏ vì
  captcha — xem Triệu chứng 6. Cả lane sau lượt này: tab tĩnh **1043 → 977** (66 tab của `sangtacviet` chuyển vào
  `@js:`), `{{page}}` toàn file giữ **792**, khối `@js:` **254 → 258**. Trên máy: Khám phá sinh **68** tab.
  Đầu lượt chip là `@u_296323` + `Cảnh giới: Hiển Thánh Nhị Trọng`; cuối lượt, vẫn đúng khối JS đó, chip thành
  `Hồng Trần Tiên Đế.` + `Cảnh giới: Phong Vương Tứ Trọng` vì người dùng đi đổi biệt hiệu và cảnh giới trên web —
  bằng chứng chip đọc trang thật chứ không phải chuỗi cứng. Chưa đăng nhập / lỗi mạng thì **67** và **không** có chip
  cảnh giới; đã đăng nhập mà parse hụt cảnh giới cũng chỉ hiện **một** chip tên. Tab danh sách **48** sách, Tìm kiếm
  **48**, Info → Toc → Content chạy suốt cho cả hai luồng. Đăng nhập HTTP: `POSTCODE=200`, `POSTBODY=captcha` — đo
  **hai lần trên máy thật với đúng credential người dùng đã nhập vào form** (lần đầu qua probe, lần hai chạy thẳng
  khối đăng nhập thuần HTTP đã HashMap hoá header, không nổ `ConsString`), sandbox cũng ra `captcha` trên
  **cả hai** miền. Trang hồ sơ đã đăng nhập **104 520 B**, chưa đăng nhập **32 548 B**.
  Ràng buộc engine (`typeof` đo trên máy): `java` có `ajax, get, post, put, getCookie, log, toast, longToast, notify,
  readFile, startBrowser, getVerificationCode`; **không có** `clearCookie, refreshExplore, refreshContent,
  refreshBookInfo, copyToClip, getResponseHeader`. `source` có `getLoginInfoMap, getLoginInfo, putLoginInfo,
  removeLoginInfo, removeLoginHeader, putLoginHeader, getVariable, getBookSourceUrl`. Sau khi người dùng điền form,
  `getLoginInfoMap()` có đúng `keys=server,user,psw`. Đăng xuất: `POST <mien>/index.php` thân `ajax=logout` trả đúng
  `success` (đo sandbox, cả GET lẫn POST, kể cả khi không có phiên); sau cú đó `/user/0/` mất `id="dsname"`.
  `java.startBrowser` đo `typeof` = `function` còn `.length` = `0` (Java method nhiều overload nên Rhino không báo
  số tham số) — gọi trong khối login không ném exception.

- **Nguyên nhân thật:** (1) Lane `legado/` từng được **dựng lại từ file repo** (`705d90f`) chứ không dựng từ DB máy,
  nên build V4 (IP + `server select` + từ điển tên) biến mất khỏi repo trong khi máy vẫn chạy nó — §30 đã cảnh báo
  đúng việc này, và lượt này vấp lại vì bắt đầu từ `ls legado/books/` thay vì từ `GET /getBookSources`.
  (2) Server `sangtacviet` kiểm captcha **trước** khi kiểm mật khẩu (đọc `loginstv()` trong trang chủ: ba nhánh
  `success` / `captcha` / chuỗi thông báo; `ui.captcha.open(purpose, provider, ...)` rồi `ajax=verifycaptcha`), nên
  không tồn tại đường đăng nhập thuần HTTP từ form — mọi "form đăng nhập trong app" cho nguồn này kết thúc ở WebView.
  (3) Chuỗi rỗng từ `java.ajax` **không phải** là lỗi network: site PHP cũ trả `200` + `Content-Length: 0` khi jar
  còn cookie `deleted`, nên mọi rule dạng "đọc trang để biết trạng thái" phải coi rỗng = không có phiên.
  (4) `id="dsname"` là **tên nhân vật** của tài khoản; tài khoản chưa đặt biệt hiệu nên nó hiện `@u_296323` kèm
  `usid="296323"`, còn cảnh giới là **text trần** ngay sau span `max-width:300px` (thường rỗng) và trước `<br>`.

- **Đường vòng đã mất:** dựng cả tính năng Chip + docs trên bản repo miền `sangtacviet.com` rồi mới phát hiện sai
  base (phải viết lại toàn bộ); thử `bookList` trả `JSON.stringify([...])` trước khi đọc lại §29; gọi
  `java.refreshExplore()` / `java.clearCookie()` vì tưởng chúng tồn tại (nhìn trong `alicesw-com.json` có — nhưng
  nằm trong `try/catch` nên chưa ai thấy chúng chết); dựng nguyên ô tài khoản + mật khẩu + nút Đăng nhập POST thẳng
  rồi phải gỡ lại từ đầu khi người dùng bảo "thôi bỏ đi, mở web là đủ" — nên với nguồn có captcha, **hỏi trước rồi
  mới dựng form**, hoặc dựng nút mở web làm ngỏ chính ngay từ đầu.

- **Cách sửa:** (1) Trước khi sửa nguồn người dùng đang chạy, luôn `GET /getBookSources` → chọn đúng
  `bookSourceUrl` → `GET /getBookSource?url=` (đọc `["data"]`) rồi **đếm số trường lệch** và ghi con số đó vào tài liệu.
  (2) Đổi `exploreUrl` mảng **66** tab sang `@js:` theo khuôn: bóc tiền tố `{{String(source.getLoginInfoMap()…)…}}`
  khỏi từng URL (kiểm **66/66** trùng tuyệt đối), nhét mảng gốc vào biến `STATIC` trong JS, dựng lại miền từ
  `getLoginInfoMap().get('server')`, rồi `push()` chip trạng thái trước. Chip dùng **URL rỗng** +
  `layout_flexBasisPercent: 1` + `layout_wrapBefore` → hàng đầy, bấm không tải gì (đo `{{page}}` vẫn sống trong URL
  do `@js:` sinh). Luật hiển thị: **mọi chip phụ (cảnh giới) nằm trong nhánh đã-đăng-nhập**, chip chính khi chưa đăng
  nhập giữ chữ ngắn ("Chưa đăng nhập") vì nó là thứ người dùng nhìn đầu tiên mỗi lần mở Khám phá. (3) Parse hồ sơ: `cut = tail.lastIndexOf("<", cut)` sau `indexOf("user-culti-speed")` và loại mọi
  dòng chứa `<`; giải mã entity bằng bảng tên Latin-1 **và** `&#7865;` / `&#x1EBF;`. (4) Header cho `java.post`:
  `new Packages.java.util.HashMap()` + `String()` từng giá trị, và đọc kết quả bằng `.statusCode()` /
  `.body()` — `java.post` trả **Response object** chứ không trả chuỗi như `java.ajax`. (5) Màn đăng nhập chốt ở **5** mục: "Mở web để đăng nhập" (cả hàng) là ngỏ chính, "Kiểm tra đăng nhập" +
  "Đăng xuất" nửa hàng, rồi **hai `select`** ("Ngôn ngữ đọc", "Tên miền"); `login()` (nút mặc định của màn hình)
  lưu `select` xuống DB, kiểm tra phiên và tự mở web khi chưa có; "Kiểm tra đăng nhập" cũng lưu rồi báo lại đang
  đọc thứ tiếng nào; nút "Đăng xuất" gọi `ajax=logout` **trước** khi `removeLoginInfo()` rồi **ghi lại**
  `{server, lang}` vì cú xoá đó lấy sạch cả map. (6) Probe binding bằng `typeof` **trên máy** trước khi viết luật.

- **Chắt sang đâu:** `references/03` §H (viết lại: thêm `select`, `viewName` là biểu thức JS, `result.get`, header
  `HashMap`, danh sách binding có/không, mục captcha), `references/09` (dòng `sang-tac-viet` đổi sang domain IP +
  "0 tĩnh / 67-68 động" và ba đoạn mới; thêm luật nút đăng xuất + captcha), `docs/legado/books.md` (mục `sang-tac-viet`
  08-12), `legado/books/README.md` (bảng trạng thái + ngoại lệ ký tự + ngoại lệ đối chiếu). **Áp dụng chung:** (1) "nguồn trong app" thì đọc DB trước,
  không đọc repo; (2) fixture của tính năng đăng nhập có thể lấy từ **trang hồ sơ công khai** của người khác, khỏi cần
  tài khoản ai; (3) chip URL rỗng là cách hợp lệ duy nhất để có dòng tiêu đề trong Khám phá; (4) site cũ kỹ thì
  nickname lẫn entity HTML4, phải giải mã cả hai kiểu; (5) cắt HTML theo `indexOf(ten_lop)` luôn để lại tag hở —
  lui về `<` cuối cùng; (6) binding nào cũng phải `typeof` trước khi tin, vì fork này thiếu cả `refreshExplore` lẫn
  `clearCookie`; (7) muốn "đăng xuất" trong app thì tìm endpoint logout của site chứ đừng tin `removeLoginInfo()`;
  (8) captcha chỉ hiển thị được ở WebView có người bấm, không tồn tại đường nhúng nó vào màn hình của nguồn;
  (9) rule "đọc trang để biết trạng thái" phải coi **body rỗng** là chưa đăng nhập, vì site cũ trả `200` +
  `Content-Length: 0` cho cookie đã chết; (10) nguồn có captcha thì đừng dựng form tài khoản trước — dựng nút mở
  web rồi hẵng tính tiếp; (11) phân biệt kiểu trả về của binding trước khi so khớp chuỗi — post trả object,
  ajax/get trả chuỗi, nên `String(r)` của post không bao giờ bằng `"success"`; (12) tuỳ chọn người dùng chọn trong
  màn đăng nhập thì lưu bằng `source.putLoginInfo(JSON.stringify(map))` — `java.put` chỉ sống trong một lượt
  phân tích; (13) `putLoginInfo` **thay cả bản đồ** và `removeLoginInfo()` xoá sạch, nên mọi nút "xoá" phải ghi lại
  những khoá muốn giữ.
- **Vòng 3 (cùng ngày, người dùng đổi yêu cầu):** hai nút "Đọc chữ Hán gốc" / "Đọc tiếng Việt" thành **một `select`**
  `lang` (`chars: ["Tiếng Việt", "Tiếng Trung (chữ Hán)"]`, mặc định tiếng Việt). Bốn số đo engine quyết định thiết kế:
  (1) `source.putLoginInfo(JSON.stringify({...}))` **chạy và xuống DB thật**, nhưng `putLoginInfo(k, v)` thì
  `InternalError: Can't find method ...putLoginInfo(string,string)` còn `putLoginInfo(HashMap)` **không báo lỗi mà để lại
  map rỗng**; (2) cú ghi đó **thay cả bản đồ** — map `[server, user, psw]` sau một cú gọi chỉ còn `[server, lang]`
  (tốt: mật khẩu khẩu plaintext còn sót từ bản form biến mất); (3) `getLoginInfoMap()` trả **bản copy**, sửa tại chỗ
  không ăn; (4) `java.put(k,v)` / `java.get(k)` một tham số **không phải HTTP** (`java.get('http://…')` trả `''`) mà là
  ô nhớ **tạm theo lượt phân tích** — viết xong chạy lại request khác đọc ra `''`. Nghĩa là hai nút cũ chỉ đáng tin
  khi người dùng bấm đúng lúc, còn `select` + `loginInfoMap` thì còn nguyên sau khi thoát màn hình.
- **Cách sửa vòng 3:** `login()` (nút mặc định của màn hình) và `STV_check()` đều gọi `SETL(LV())` — đọc giá trị theo
  thứ tự `source.getVariable()` → `result['lang']` → `loginInfoMap['lang']` → `java.get('stv_lang')`, khớp nhãn theo
  chuỗi con `trung` / `hán` / `zh` / `chinese` sau khi lowercase, rồi ghi `{server, lang}` về DB. `STV_out()` phải
  **đọc trước, xoá sau, ghi lại** vì `removeLoginInfo()` không có bản một tham số. `ruleContent` đọc cùng thứ tự ưu
  tiên đó (`lang` chen giữa biến nguồn và KV cũ).
- **Số đo vòng 3:** file **36 959 → 38 149 B**, `loginUrl` **5 264 → 6 361**, `loginUi` **974 → 849** (**5** mục),
  `ruleContent` **12 229 → 12 327**. Cuối-to-end trên máy, cùng chương `/truyen/uukanshu/1/140970/73874`: map
  `lang=Tiếng Trung (chữ Hán)` → rule log `v=[Tiếng Trung (chữ Hán)]`, chữ trong chương **nguyên chữ Hán**;
  `lang=Tiếng Việt` → cùng chương ra **bản dịch**. Gỡ nốt **3 emoji** (U+1F004 + cờ U+1F1FB U+1F1F3) trong
  `variableComment` — bảng ngoại lệ ký tự của `sang-tac-viet.json` còn **9 CJK, 0 emoji**. Harness Node thêm 9 ca cho
  `login`/`STV_check`/`STV_lang`, `node --check` **11/11**, `POST /saveBookSource → 200`, `GET /getBookSource` đối
  chiếu: DB **== file**.
- **Vòng 4 (cùng ngày, người dùng xin hai nút "Kiểm tra đăng nhập" / "Đăng xuất" nằm song song):** vòng 2-3 đã đặt
  `layout_flexGrow: 1` + `layout_flexBasisPercent: 0.5` cho cặp đó với ý định chia đôi hàng, nhưng trên máy chúng vẫn
  chồng thành hai hàng. Đọc mã màn đăng nhập (bản công khai cùng khuôn: `SourceLoginDialog.kt`, `dialog_login.xml`,
  `item_fillet_text.xml`, `FlexChildStyle.kt`) thấy: container là `FlexboxLayout` `row` + `wrap`, `padding=3dp`,
  `showDivider=middle` với divider **8dp**, mỗi mục nút `layout_margin=3dp`; `style` **có** được áp (`apply(view)` ghi
  `flexGrow`/`flexShrink`/`alignSelf`/`flexBasisPercent`/`isWrapBefore`) nhưng Flexbox phá hàng theo **basis +
  margin**
  trước khi grow/shrink ⇒ `0.5 + 0.5` + margin + divider luôn > 100%. Bài học chung cho mọi màn flexbox của app:
  **đếm cả margin và divider vào tổng percent**, hoặc đừng đặt percent khi muốn hai mục tự co theo nội dung.
- **Cách sửa vòng 4:** bỏ `layout_flexBasisPercent` ở hai nút, giữ `layout_flexGrow: 1` (nút đầu giữ
  `layout_wrapBefore`); hàng dựng theo bề rộng nội dung (~156dp + ~93dp + 20dp margin/divider < ~322dp khả dụng trên
  màn 360dp) nên hai chip cạnh nhau, tăng cỡ chữ không bị cắt. Nút mở web và hai `select` vẫn `basis: 1` +
  `wrapBefore` vì đứng một mình thì `flexShrink: 1` co vừa khít. **Số đo vòng 4:** file **38 149 → 38 085 B**,
  `loginUi` **849 → 789** ký tự (vẫn **5** mục), `loginUrl`/`ruleContent`/`exploreUrl` không đổi; DB đối chiếu lại
  **== file**, `node --check` **11/11**, Search và chuỗi Info → Toc → Content chạy nguyên. Chưa có ảnh màn hình
  sau sửa — xác nhận thị giác thuộc về người dùng.

- **Vòng 5 (08-12, "test độ tải rồi thiết kế giới hạn cho nguồn sangtacviet"):** đo thật cho thấy mỗi chương phải tải
  lại **cả bộ từ điển** `namesys.php?host=&book=` — **180 344 B** thô, **13 269 B** sau `JSON.stringify`, **704** mục —
  trong khi chương chỉ dài vài KB. Thiết kế chốt: cache từ điển ngay trong `loginInfoMap` dưới khoá
  `ns_<host>_<bookid>`, giá trị `"<timestamp>|<json>"`, TTL **43 200 000 ms** (12 giờ), cộng tường lửa thời gian thật
  `OVER(9000)` trong vòng thử lại. **Không** đặt `concurrentRate`: fork này tự nhịp ~1,5 s cho mọi request nếu trường
  đó khác rỗng (đo trên máy), để trống khoá là cách nhanh nhất. Đọc cache phải kiểm tra cả `typeof` từng giá trị:
  payload hỏng/không phải object thì bỏ, đếm số mục rồi mới nhận (`_nk>32`). Khi cache HIT thì văn bản **giống hệt**
  bản không cache (same `OUT len` + FNV hash trên cả nhánh Việt lẫn nhánh Hán) và bớt **1 request ~180 KB** mỗi
  chương. Cú pháp Rhino đã trả giá: `return` ở cấp cao nhất của khối `@js:` là **`EvaluatorException: invalid return`**
  ngay lúc compile, còn `new Function` của Node thì không phát hiện được — phải để biểu thức cuối làm giá trị hoàn
  thành.
- **Vòng 6 (08-12, "tách nguồn sangtacviet làm hai, vì chọn tiếng Việt vẫn ra chữ Hán"):** hai lớp lỗi chồng nhau.
  Lớp nhãn: `LV()`/đoạn dò ngôn ngữ thử theo thứ tự **biến nguồn → `loginInfoMap['lang']` → `java.get('stv_lang')`**,
  nên một giá trị cũ ở bất kỳ kênh nào **thắng** ô chọn trong `loginUi` — người dùng chọn đúng "Tiếng Việt" vẫn ra
  chữ Hán. Lớp sâu: cookie jar của app giữ `transmode=chinese` **theo host** (đo `java.getCookie`), mà rule **không
  xoá được**: `java.clearCookie` thiếu; xoá bằng `document.cookie` trong `java.evalWebView` thì jar **không nhúc
  nhích** (bằng chứng WebView ≠ jar: WebView có `PHPSESSID`/`_ac` nhưng không có `transmode`); tự gửi header
  `Cookie: … transmode=;` thì **thua** vì app nối cookie jar vào **sau** header (chữ Hán vẫn 79%). Bài học quy
  trình: trước khi sửa UI, phải đo **kênh nào thật sự thắng**; và khi site nhớ trạng thái trong cookie mà app không
  cho xoá, lối duy nhất là **đổi host** hoặc **đổi nguồn** (`bookSourceUrl` là khoá DB, thêm vạch `/zh` là có nguồn
  riêng với `loginInfoMap` riêng mà vẫn chung cookie). Tách nguồn cũng là cách tốt nhất để người dùng không thể
  đặt nhầm ngôn ngữ: mỗi nguồn một hành vi cố định, tên nguồn hiện ngay trên kệ.

- **Vòng 7 (08-12, "mỗi lần bấm đăng nhập nó ra cái Xác thực hệ thống, phiền, không tắt được"):** thủ phạm là
  thiết kế của chính rule, không phải app. Nút mặc định của màn đăng nhập chạy `login()` → `STV_check(true)`, mà
  nhánh "chưa có phiên" của `STV_check(true)` gọi `java.startBrowser` — tức **mỗi cú bấm** đều mở WebView, và site
  bật ngay widget Turnstile của nó. Xác nhận nguồn gốc màn đó: `stv.ui.js?v=1.292` (**154 581 B**) có
  `ui.captcha.cloudflare.load` nạp `https://challenges.cloudflare.com/turnstile/v0/api.js`, còn `<form id="loginform">`
  trong trang chủ (**200**, **94 258 B**) có nhánh `responseText == "captcha"` → `ui.captcha.open("login", "cloudflare")`.
  Không có đường vòng: `POST /index.php` `ajax=login&ngmar=lgin&username=&psw=` với header form chuẩn trả body đúng
  **7** ký tự `captcha` (thiếu header thì trả **11 300 B** HTML, thêm `cfToken=abc` vẫn **7** ký tự) — site đòi token
  **trước khi** đo mật khẩu, nên dạng đăng nhập-không-trình-duyệt là bất khả thi về phía server chứ không phải do rule
  lười. Sửa: `login()` → `STV_check(false)`, toast nói rõ "không cần tài khoản vẫn đọc bình thường", web vẫn mở được
  qua nút riêng. Bài học: **đừng để rule tự mở cửa sổ** — cửa sổ là hành động phải do người dùng gọi; và khi một
  tính năng tuỳ chọn (đăng nhập) chắn trước tính năng chính (đọc), mặc định phải là không chắn. Đo phụ: `/zh` trên trục
  IP đã **404**, `sangtacviet.com` phân giải ra **103.82.20.93** (khác **14.225.254.182**), nhưng `/zh` chỉ xuất hiện
  **1** lần trong JSON (ở `bookSourceUrl`) nên nguồn không hỏng — `bookSourceUrl` là mốc danh tính hàng DB, không phải
  URL để kiểm tra nguồn.

- **Vòng 8 (09-12, `sayhentai`): lệch không còn nằm ở trường, mà ở mức cả nguồn.** Người dùng báo "sayhentai làm rồi
  mà". Kiểm DB qua cầu nối: `GET /getBookSources` -> **200**, body **764 150 B**, chuỗi `bookSourceName` và
  `bookSourceUrl` mỗi thứ xuất hiện **17** lần, trong đó có `Sayhentai | https://sayhentai.cx | bookSourceType 2 |
  customOrder 10 | nhom "Tranh 18+,Comic"`. Kiểm lane: `legado/books/` chỉ có **25** file JSON và **không** có
  `sayhentai.json`. Nói cách khác nguồn chạy trên máy **từ trước**, còn repo thì chưa từng biết tới nó - hai vòng
  trước (§30, §31) là bản repo *khác* bản trên máy, vòng này là bản repo *thiếu hẳn* một nguồn. Nguyên nhân: đợt
  dựng lại 05-12 lấy file từ `.qoder/sources/` của `novela-md3`, còn nguồn người dùng cài trực tiếp trong app thì
  không đi qua con đường file nào.
- Cách kiểm rẻ (nên làm mỗi lần đối chiếu kho): liệt kê `bookSourceUrl` từ DB rồi **so tập hợp** với
  `bookSourceUrl` của từng `<slug>.json`, thay vì đếm số file - đếm số file không phân biệt được "thừa file" với
  "thiếu file". Đã mirror: `GET /getBookSource?url=https://sayhentai.cx` -> **200**, body **6 832 B**, `data` **23**
  khoá; ghi ra `legado/books/sayhentai.json` **5 838 B** (`indent=1`, `ensure_ascii=False`, không xuống dòng cuối,
  theo khuôn `hentaiz.json`) - đối chiếu lại từng khoá, DB và file **khớp 23/23, 0 trường lệch**, **0** CJK,
  **0** emoji.
- Đo lại **5/5** target trên máy (`bridge_debug.py`, không `--save`): Tìm kiếm `manhwa` **2** sách; Info
  `truyen-tro-ly-manhwa.html`; Toc **2** chương; Content **190** thẻ `<img>` trên CDN `cdn.pubtranxzyzz.store`, mỗi
  URL mang `?token=HS256-...&expires=...` và nối `,{"headers":{"Referer":"https://sayhentai.cx/"}}`; Khám phá
  `Xem nhiều` **40**, `Manhwa` **40**, `Truyện Full` **40** sách. Hai bẫy của nguồn: mục lục HTML gốc chỉ **20**
  `<li>` nên `ruleToc` phải tự gọi `data-ajax-url="...more-chapters"` bằng `java.ajax` (đo thật: **91** và **44**
  chương), và ảnh chết nếu thiếu `Referer`. Sandbox gọi thẳng site thì **403** - hai lần đo ra hai độ dài body khác
  nhau (**5 240 B**, **5 068 B**) - nên toàn bộ số liệu ở trên lấy từ máy.

> *Hai mục này chép nguyên trạng từ bản `novela-md3` @ `219b8a74e` (ở bản đó chúng là §24 và §25); chỉ đổi số thứ tự để xếp sau §31 của repo này, nội dung và số đo giữ nguyên.*

## 32. "Làm lại toàn bộ nguồn Legado" = chép kho đã kiểm chứng + sửa công cụ theo thực hành, không viết lại rule (case `Extransion-TTC`, 05-12)

- **Triệu chứng:** sau hai lượt dọn và tái cấu trúc, người dùng yêu cầu "làm lại toàn bộ cho nguồn legado, skill thì dọn
  đẹp hết rồi, viết lại toàn bộ md". Lane `legado/books` và `legado/rss` của repo kia đang **trống** (đã xoá ở
  `622936d`), còn kho nguồn thật đã chạy trên điện thoại nằm ở chính repo này (`novela-md3`, `.qoder/sources/`).
- **Số đo:** copy nguyên **19** `BookSource` = **284 812 B** (loại `sang-tac-viet.pristine.json` vì đó là bản đối
  chiếu) + **2** `RssSource` = **18 948 B** + aggregate `legado/rss/sources.json` **19 177 B**; `catalog.py build` sinh
  `sources.json` **292 433 B / 19 phần tử**. Đo bằng MỘT công thức: **896** tab khám phá, **642** chỗ `{{page}}`
  (**623** trong `exploreUrl` + **14** trong `searchUrl` + **5** trong `bookSourceComment`), **156** khối `@js:`,
  **17/19** nguồn dùng `exploreUrl` dạng mảng JSON. Sau khi viết lại md: `legado/` **53 file / 546 962 B**
  (skill **28 / 214 633**, books **20 / 289 105**, rss **4 / 40 282**), docs
  **13 / 73 273**, scripts **5 / 22 934**, `.agents` **2 / 12 975**, memory **4 / 52 987**, cả repo
  **480 file / 58 729 554 B** (`705d90f` + merge `9051fcd`, đã push `main`).
- **Nguyên nhân thật:** hai chỗ lệch giữa **validator** và **thực hành đã kiểm chứng**. (1) File RSS xuất từ app là
  **mảng một phần tử**, copy thẳng vào lane thì `validate_rss()` báo "source must be an object". (2) Validator bắt
  `ruleContent` phải `@js:` trong khi cả hai nguồn hiện tại **cố ý để trống**: `ReadRssViewModel` thấy rỗng thì nạp
  thẳng trang web vào WebView của chính nguồn RSS, và chỉ ở đó `preloadJs` mới có biến `java` để gắn nút thêm vào kệ
  (`java.addBook(url)`). Điền `@js:` vào là mất trang gốc, mất luôn tính năng.
- **Đường vòng đã lãng phí:** (a) lượt trước ghi **623** `{{page}}` vì chỉ đếm trong `exploreUrl`; cùng tên gọi, khác
  phạm vi nên hai lượt ra hai số — phải chốt **công thức** trong tài liệu chứ không chỉ chốt con số; (b) đếm tab theo
  `exploreUrl.count("::") + 1` cho `wikicv` ra **4** thay vì **3** (khuôn chuỗi mỗi dòng `Tên::URL` là một tab, không
  có dấu phân tách thừa); (c) phương án viết rule mới cho nguồn Trung — sẽ đánh mất các bẫy mà chỉ máy thật mới lộ;
  (d) `count("{{page}}")` ra **642** nhưng đó là literal — đếm token `{{…}}` có chữ "page" mới ra con số thật **719**
  (tổng mọi token **743**), vì **3** nguồn (`lcread`, `nhanhocuaduongvu`, `webtruyenchu`) phân trang bằng biểu thức
  `{{ (page - 1) * 31 }}` / `{{page - 1}}` nên đếm chuỗi cố định báo sai thành "không phân trang".
- **Cách sửa:** sửa **công cụ** và ghi lý do ngay tại code — `if rule_content.strip() and not
  rule_content.startswith("@js:"):` thay vì bắt buộc `@js:`; luật mới được chép lại ở `legado/rss/README.md`,
  `docs/legado/rss.md`, `.agents/AGENTS.md`. Sau sửa: `OK: 0 errors, 0 warning(s)`.
- **Bài học 1 — "làm lại toàn bộ" không đồng nghĩa với "viết lại từ đầu":** khi đã tồn tại bản chạy thật được ở repo
  khác, dựng lại = chép nguyên trạng dữ liệu + viết lại **tài liệu và công cụ**. Sửa tay rule để "cho sạch" là biến dữ
  liệu đã được chứng minh thành dữ liệu chưa được chứng minh.
- **Bài học 2 — khi tài liệu và công cụ bất đồng với dữ liệu, phải nói rõ mình sửa chiều nào:** ở đây sửa công cụ cho
  khớp thực hành, nên lý do nằm trong comment của hàm validate chứ không chỉ trong docs; nếu không, lượt sau sẽ "sửa"
  ngược lại cho khớp luật cũ.
- **Bài học 3 — fetch TRƯỚC khi push:** `git push` bị từ chối vì chủ repo vừa tự sửa README qua web (**3** commit
  `cb202b3`, `d644f3c`, `072d777`, cắt từ **6 080 B** còn **4 193 B**, và commit cuối để lại fence đóng hỏng ` `` `).
  Cách xử lý đúng: merge, lấy bản của họ làm nền, chỉ điền số mới + sửa defect, **không** khôi phục đoạn họ đã xoá,
  **không** force-push.
- **Bài học 4 — số tự tham chiếu: thay bằng phép thay đẳng độ dài byte:** vòng cập nhật số tổng làm file phình/teo rồi
  kéo chính số đó lệch. Lần này mọi thay thế chọn chuỗi **cùng số chữ số** (`545 565` → `546 962`, `287 708` →
  `289 105`, `58 730 279` → `58 731 676`), script assert `len(new.encode()) == len(old.encode())` trước khi ghi, nên
  fixpoint hội tụ ngay trong một vòng.
- **Bài học 5 — bản sao dữ liệu có thể hợp pháp chứa ký tự bị cấm với văn bản mới:** quét diff vẫn báo CJK/emoji ở
  **5** file JSON (`alicesw` **430**, `sto9` **30**, `talebed` **4**, `manga18fx` **3** emoji nhãn tab,
  `sources.json` **483**) vì đó là rule của site tiếng Trung và nhãn tab trang lớn có emoji, copy **byte-identical** từ `.qoder/sources/`;
  hai nguồn khác (`lcread` **13**, `nmkl` **3**) chứa chữ Hán nhưng ở dạng escape nên file vẫn ASCII thuần. Đã ghi
  thành mục "Ngoại lệ ký tự" trong `legado/books/README.md` kèm bảng số đo để lượt sau không "làm sạch" rồi hỏng rule.
- **Chắt sang đâu:** `references/09-source-inventory.md` (bản lane, 19 nguồn + 2 RSS + hợp đồng validator) và
  `references/10-external-skills.md` mục E (bản sao một chiều giờ có luật "chỉ đổi đường dẫn, giữ nguyên byte").
  Số liệu repo: `docs/dev/operating-knowledge.md` **4.71** và `docs/dev/source-knowledge.md` **4.49**.


## 33. Nguồn từ ứng dụng có HTTP vòng trong máy: cổng "chặn im lặng" khác "không có dịch vụ" ở đâu, và ba cái bẫy khi dựng probe (case `ch6vip/novel-sound`, 05-12)

- **Triệu chứng:** người dùng đưa một repo ứng dụng đọc truyện (không phải kho nguồn) và bảo "làm nguồn truyện
  APK này". Repo **không có tệp `BookSource` nào**, tưởng như hết việc. Nhưng `DEVELOPMENT.md` dòng 7 khai lõi
  mở một bộ HTTP `127.0.0.1:18921` và *mời* phần mềm đọc bên ngoài (ví dụ nguồn sách Legado) vào đường đọc.
  Bài học 0: với repo ứng dụng, thứ phải tìm là **cửa gọi được** (API vòng trong máy, endpoint ký sẵn trong
  nhị phân, `assets/config/*.json`), không phải tìm file nguồn có sẵn.
- **Số đo vòng 1 (cổng):** 6 phép ba biến thể (trần / tố `/_session/<mã giả>` / `Bearer <mã giả>`) đều
  `SocketTimeoutException` tại **15 016 – 15 029 ms**; 6 phép khác thêm `Origin` + `Referer` + `Accept` cho
  **5 timeout 3 511 – 3 525 ms**. Đối chứng chạy cùng lúc: `127.0.0.1:18922` và `127.0.0.1:1` trả
  `ConnectException` sau **14 ms** và **13 ms**.
- **Bài học 1 — muốn kết luận "cổng chặn" thì phải có cổng đối chứng trong cùng phép đo.** "Timeout" tự nó mơ hồ
  (có thể không có gì nghe, có thể ISP cắt, có thể app chờ). Cặp số 13–14 ms (refused tức khắc) so với 3,5–15 s
  (nối được, không byte) mới là bằng chứng: **có dịch vụ đang nghe nhưng không trả lời khách không có mã năng
  lực**. Không có control thì mọi kết luận về loopback đều vô giá trị.
- **Bài học 2 — `baseUrl` cố ý không kèm năng lực là tín hiệu thiết kế, không phải chỗ trống để điền.**
  `lib/src/rust/api.dart:66-74`: client phải tự thêm tố `/_session/<mã>/`, header `Authorization: Bearer <mã>`
  hoặc cookie do URL mở đầu đặt; mã chỉ FFI trong tiến trình app lấy được, UI không in, log bị che. Nghĩa là
  **mọi nguồn Legado đều vô phương tự lấy chìa** — đừng mất vòng đo thứ hai đi dò "mã mặc định"; ghi thẳng vào
  `bookSourceComment` rằng người dùng dán mã vào `header` khi cần.
- **Bài học 3 — giữ danh tính nguồn, đừng đổi URL theo trạng thái.** Đặt `bookSourceUrl` đúng cổng gốc
  (`http://127.0.0.1:18921`) và để trống phần năng lực: khi app chạy thật thì nguồn sống luôn, không phải import
  lại, không đụng lịch sử đọc. Ngược lại (nhét `/_session/xxx` vào URL) sẽ tạo một nguồn chết vĩnh viễn.
- **Probe im lặng — cái bẫy thứ nhất:** log chỉ có cặp dòng mở/đóng `Lấy danh sách sách` + `Danh sách trống` sau **5 ms**,
  không một dòng `java.log`. Nguyên nhân **không phải** thiếu hàm, mà là **quên tiền tố `@js:`**: chuỗi không có
  tiền tố được coi là JSONPath, trả rỗng tức khắc, không exception. Chữ ký thời gian ở đây là chẩn đoán —
  5 ms trong khi mỗi HTTP thật phải từ 130 ms trở lên nghĩa là code JS chưa hề chạy.
- **Cái bẫy thứ hai — kiểu trả về của `java.get`:** trong `ruleSearch.bookList`, `java` là `JsExtensions`
  (`app/src/main/java/io/legado/app/help/JsExtensions.kt:525`), hàm này trả **`Connection.Response` của Jsoup**
  chứ không phải chuỗi. Phải dùng `r.statusCode()` và `String(r.body())`; gọi `r.body().string()` kiểu OkHttp là
  chết. Và có bản ba tham số `java.get(url, headers, ms)` — luôn truyền để tự đặt trần, nếu không mỗi endpoint
  hỏng ăn hết 30 s và sáu endpoint là vượt cửa sổ log của cầu nối.
  **Đính chính 09-12 (đo lại bằng probe riêng, xem §34):** phần "trả `Connection.Response` của Jsoup" được xác
  nhận, nhưng hai chỗ kia thì không: `java` ở đây **không phải `JsExtensions`** — đối tượng nhận lời gọi là
  `io.legado.app.model.analyzeRule.AnalyzeRule` (đọc từ chính thông báo lỗi), và mục này **bỏ sót bản một tham
  số**: `java.get(url)` không gọi HTTP, trả **chuỗi rỗng** sau 2 ms, không ném lỗi. "Luôn truyền ba tham số" vẫn
  đúng; thêm một điều chỉ số đo mới nói được: non-2xx **ném exception**, nên không bao giờ đọc được
  `statusCode()` của trang lỗi.
- **Cái bẫy thứ ba — ngữ cảnh của `java`:** `searchUrl` là `AnalyzeUrl` (có `getStrResponse`, `getResponse`),
  KHÔNG có `java.Get`; từng nhận `TypeError: Cannot find function Get in object …AnalyzeUrl`. Đưa cả chuỗi dò
  vào `ruleSearch.bookList` là cách rẻ nhất để chạy được nhiều endpoint trong một lượt debug.
- **Số đo vòng 2 (upstream công khai, từ chính mạng điện thoại):** 10 tuyến thì 9 chết — `invalid client`
  (96 B), hai đường `404`, hai đường `200` rỗng (một đường kèm `bdturing-verify`), `403`, `401` chữ ký, `302`,
  `404`; chỉ `fanqienovel.com/api/reader/directory/detail` sống (**200 / 87 606 ký tự / 263 ms**). Bài học 4:
  **đo upstream ngay trên máy** trước khi quyết định làm nguồn kiểu tin-cậy-design — nhị phân có `argus aes key`,
  `argus sign key`, `no device pool key provisioned` nghĩa là chữ ký thiết bị nằm ở giữa, không có đường vòng.
- **Năm mốc:** cả năm chết bằng `java.io.InterruptedIOException: timeout` tại **60,011 – 60,032 s** — trần fetch
  của app, không phải lỗi rule. Bài học 5: nguồn "chờ" vẫn đáng lưu nếu `bookSourceComment` nói rõ điều kiện
  sống và bằng chứng; tệ nhất là tài liệu ghi "nguồn chạy được" mà chưa đo.
- **Chữ Hán trong tệp nguồn:** ràng buộc của repo cấm chữ Hán ở dòng thêm mới, mà trang tìm chỉ nhận từ khoá Hán.
  Không đặt `checkKeyWord` hai chữ Hán như bản nháp — để trống + giải thích; từ khoá khám phá đi dạng mã hoá
  phần trăm nên `exploreUrl` vẫn ASCII. Tệp cuối **0 ký tự vượt U+2FFF**.
- **Dọn DB:** DB phình 33 → **40** nguồn (1 005 351 B) vì bốn nguồn dò; sau `POST /deleteBookSources` (body là
  **mảng object**) còn **34 / 992 375 B**, lọc theo từ khoá probe còn **0**. Luôn ghi danh sách tag probe ngay
  khi tạo, xoá một lượt ở cuối, và đo trước/sau.
- **Khi agent con bị huỷ giữa lượt:** sản phẩm dở vẫn đọc được (`api-contract.md` 21 920 B, nguồn 6 242 B) nhưng
  bảng kết luận còn ba ô "không đo được". Bài học 6: đừng hỏi lại "xong chưa" — nhìn dấu vết (mtime file cuối,
  không còn tiến trình) rồi **tự đo nốt đúng các ô trống**, và đối chiếu số của mình với số nó ghi.
- **Đã bác bỏ một phần ngày 11-12, vì đo lại với app ở tiền canh:** ba kết luận của lượt 05-12 không còn đúng.
  (1) "Timeout dài = có trinh nghe nhưng chặn khách không mã" — **sai**: timeout sinh ra do app Android bị đóng
  băng khi chạy ở nền, không phải do cơ chế chặn mã năng lực. (2) "Năm mốc chết bằng timeout 60 s" — cùng nguyên
  nhân. (3) "Mọi đường phải mang `/_session/<mã>` nên nguồn Legado hết đường lấy chìa" — **sai cho đường đọc**:
  `DEVELOPMENT.md:721` nói rõ read route mở cho mọi client vòng trong máy, chỉ write route cần mã mỗi lần khởi
  động; `api_service_page.dart:800,890` copy `baseUrl + path` không hề kèm tố `/_session/`. Chuỗi `api.dart:64-74`
  chỉ đúng cho write route. Nguồn thật đã dựng và đạt năm mốc: `legado/books/novel-sound.json` (xem §36).
  Bài học tự nó là bài học: **phải ghi trạng thái tiền canh/ hậu cảnh của app vào bảng số đo**, nếu không một cái
  Doze freeze dễ bị đọc nhầm thành một cơ chế an ninh.
- **Chắt sang đâu:** `references/06-device-bridge.md` (khuôn probe đa endpoint trong `ruleSearch.bookList`),
  `references/11-hard-sites.md` (mục loopback + capability), số liệu lượt: `docs/dev/operating-knowledge.md`
  §4.73 và hồ sơ kỹ thuật `docs/dev/source-knowledge.md` §4.50.

## 34. Ba bộ mặt của một hàm `java.get`: ô nhớ, Response Jsoup, và lỗi nằm ở exception (probe ép kiểu trả về, 09-12)

- **Vì phải đo:** `references/03-fields.md` §H mục 5 ghi `java.ajax` / `java.get` **cho chuỗi**, còn §33 và
  `references/06-device-bridge.md` §G mục 2 ghi `java.get(url, headers)` trả **`Connection.Response` của Jsoup**,
  kèm một bản ba tham số. Cả hai chỗ đều tự nhận là số đo trên máy thật, chỉ khác lượt. Cầu nối đang bật nên
  dựng probe chốt bằng số thay vì chọn một bên.
- **Khuôn probe:** nguồn tạm `bookSourceUrl=https://probe-jget.invalid`, `bookSourceName` mang nhãn PROBE,
  `customOrder 999`, `respondTime -1`, và nhất là **`header` để trống** — nếu nguồn có header sẵn thì không phân
  được `User-Agent` máy chủ echo lại đến từ cấu hình nguồn hay từ tham số của cú gọi. `searchUrl` trỏ
  `https://httpbin.org/get?probe=jget` (chắc chắn 200), mọi phép nhét vào `ruleSearch.bookList` dạng `@js:`
  theo khuôn §33: helper `run(ten, fn)` bọc `try/catch` in từng dòng `PREFIX ten | kq | t=<ms>`, cuối script trả
  `ArrayList` chuỗi. Hai vòng: vòng 1 **3 042 ký tự** JS, vòng 2 **3 298 ký tự** đã sửa lỗi vòng 1.
- **Bảng số đo — mỗi ô là một dòng đọc được trong log debug của app, không có ô suy đoán:**

| Cú gọi | Kết quả đo |
|---|---|
| `typeof(java.get)` | `function`, `.length = 0` (tham số mặc định của Kotlin nên JS không thấy chữ ký) |
| Lớp nhận lời gọi | `io.legado.app.model.analyzeRule.AnalyzeRule` — hiện nguyên văn trong `InternalError` |
| `java.get(u_200)` | `typeof=object` nhưng `instanceof java.lang.String` = true, `String(r)` **rỗng**, `len=0`, t=0-2 ms |
| `java.get(u_404)` | cũng chuỗi rỗng `len=0`, **không ném lỗi**, t=2 ms |
| `java.get(u, {'User-Agent': ua})` | `org.jsoup.helper.HttpConnection$Response@98070ea`, `statusCode()=200`, body 335 ký tự, t=695 ms |
| `java.get(u, new HashMap())` | Response, code 200, body 393 ký tự, t=343 ms |
| `java.get(u, true)` | `InternalError: Can't find method …AnalyzeRule.get(string,boolean)`, t=2 ms |
| `java.get(u, 'a=b')` | `InternalError: Can't find method …AnalyzeRule.get(string,string)`, t=1 ms |
| `java.get(u_404, h)` | `JavaException: org.jsoup.HttpStatusException: HTTP error fetching URL. Status=404, URL=[…]`, t=326 / 606 ms |
| `java.get(127.0.0.1:1, h)` (đối chứng) | `java.net.ConnectException: Failed to connect to /127.0.0.1:1`, t=5 ms, cả bản 2 lẫn bản 3 tham số |
| `java.get(u_/delay/1, h, 1200)` | `java.net.SocketTimeoutException: timeout`, t=604 ms |
| `java.get(u_/delay/1, h, 300)` | `SocketTimeoutException: timeout`, t=155 ms |
| `java.get(u_/html, h)` | Response 200, body 3 739 ký tự, `content-type: text/html; charset=utf-8` |
| `java.ajax(u_200)` | **chuỗi Java** đúng body JSON, không có `statusCode()`, t=296 ms |
| `java.post(u_/get, 'p=1', {object literal})` | `HttpStatusException … Status=405` → POST thật sự được gửi, object literal không làm gãy cú gọi |
| `r.cookie('_probe')` / `r.cookies` | `null` / `undefined` — Response chỉ có hàm `cookie(tên)` |
| `java.getClass()` | `null` → `TypeError: Cannot call method "getName" of null` |

- **Kết luận: hai bên tài liệu đều đúng một nửa.** §33 và `references/06` §G đúng cho bản **hai và ba tham số**;
  `references/03` §H đúng cho bản **một tham số** (và còn non: phải nói là chuỗi **rỗng**). Cái cả hai bỏ sót là
  **số tham số đổi luôn kiểu trả về** của cùng một tên hàm. Đã sửa cả hai chỗ, xem "Đính chính 09-12" trong §33.
- **Bốn điều đáng tiền:**
  1. **Bản một tham số là cái bẫy đắt nhất.** Không gọi HTTP, không lỗi, trả chuỗi rỗng sau 2 ms. Ai dùng
     `java.get(url)` để "thăm" một site sẽ kết luận sai rằng site trả trang trống, và log không có dấu hiệu nào
     khác. Muốn thăm URL thì dùng `java.ajax(url)` hoặc `java.get(url, {})`.
  2. **Non-2xx ném exception chứ không trả Response lỗi.** Mọi kịch bản "đọc `statusCode()` để phân loại 404/403"
     đều chết ngay ở cú gọi; phải `try/catch` rồi parse `String(e)` lấy chuỗi `Status=NNN`. Cặp đối chứng của
     §33 vẫn dùng được: cổng refused **5 ms**, cổng bị lọc im lặng thì timeout.
  3. **Tham số thứ ba là trần timeout tính bằng ms**, nhưng thời điểm chết đo được chỉ bằng **khoảng nửa** giá trị
     truyền (1 200 cho 604 ms, 300 cho 155 ms — tỉ lệ 0,50 cả hai phép). Chưa giải thích được; giả thuyết gần nhất
     là app chia đôi cho connect và read. Thực hành: đặt gấp đôi mức muốn chịu. Con số 30 s mặc định của §33
     **không** được đo lại lượt này vì mỗi phép như vậy ăn hết nửa phút cửa sổ log.
  4. **`headers` nhận cả object literal JS lẫn `java.util.HashMap`.** Chứng cứ: nguồn để `header` trống mà
     httpbin echo lại đúng chuỗi `User-Agent` của probe (`Mozilla/5.0 (Linux; Android 13; Pixel 7) … Chrome/126.0.0.0
     Mobile Safari/537.36`) ở **cả hai** phép. Luật "mỗi giá trị phải bọc `String()`" của §31/§33 vẫn còn hiệu
     lực — phép đo này chỉ nói object literal *không làm gãy cú gọi*, chứ không chứng minh mọi giá trị đều đi qua.
- **Reflection bất khả thi trong `@js:`:** không liệt kê được overload vì `java.getClass()` trả `null`. Cách rẻ
  nhất để biết một chữ ký có tồn tại là **gọi thử và đọc tên lớp trong thông báo `InternalError`**. Ghi thêm:
  `ArrayList` của Rhino không có `.push` (`TypeError: Cannot find function push in object []`, vòng 1 chết ở
  đúng dòng đó) — phải `.add()`; và mỗi dòng log qua `java.log` nên cắt ngắn, vì `String(r)` của exception chứa
  cả dấu xuống dòng sẽ biến thành nhiều dòng log.
- **Tác dụng phụ phải tính:** mọi chuỗi trả về từ `bookList` bị app đem **fetch tiếp** ở bước sau, nên nội dung
  log biến thành URL (`https://httpbin.org/P2 SIG THROW TypeError: Cannot call method …`). Vòng 2 vì thế chạy
  thêm ba lượt phân tích (danh sách 14 phần tử) trước khi chết ở `TocEmptyException` — vô hại nhưng đừng ngạc nhiên.
- **Dọn DB:** nền trước khi cài probe **17 nguồn / 764 150 B**; sau `POST /saveBookSource` là **18 / 769 414 B**;
  xoá bằng `POST /deleteBookSources` với body là **mảng object BookSource đầy đủ** — lấy nguyên `data` từ
  `GET /getBookSource?url=https://probe-jget.invalid` (4 291 B, 23 khoá), đừng tự chế object ngắn. Response
  `{"isSuccess":true,"errorMsg":"","data":"Đã thực hiện, danh sách nguồn đã được cập nhật"}`; đo lại
  **17 / 764 150 B**, khớp nền. Bài học §31 lặp lại: ghi tag
  probe ngay khi tạo, đo trước/sau, xoá gọn một lượt.
- **Chắt sang đâu:** `references/03-fields.md` §H mục 5 + mục 8 (bảng overload `java.get`),
  `references/06-device-bridge.md` §G mục 2, và đính chính ngay trong §33.
## 35. Ba chỗ chỉ máy thật mới thấy trên nguồn Next.js: chip thể loại rỗng, nhánh rơi chết im, và tab không phân trang (case `truyendich.me`, 11-12)

- **Triệu chứng:** nguồn chạy đúng trên offline harness (Node 43/43, Python 29/29) nhưng trên máy thật thì ba
  chỗ hỏng im lặng: (a) tab Khám phá ra đủ 40 thẻ, tên/tác giả/bìa đều đầy, chỉ **chip thể loại trống rỗng**;
  (b) chương có bản convert đọc bình thường trong `curl` (12 392 ký tự) nhưng app in ra **nội dung rỗng**;
  (c) vuốt xuống ở tab danh sách không hiện thêm truyện. Không có dòng lỗi nào trong log cho cả ba.
- **Số đo:**
  - `ruleExplore.kind` dạng `@js:` đo trên máy: `K=[[ongoing]] t=object` trong khi `intro` ở cùng item, cùng
    kiểu rule chuỗi, ra `C=[/anh-bia/...] t=string`. Cùng một binding `result`, hai cấp rule, hai kiểu Java.
  - Nhánh rơi trong `ruleContent.content`: `curl` bản `?edition_type=convert` trả **12 392 ký tự** sạch; app
    trả rỗng. Sau khi ép `String()` thì ra đúng 12 392.
  - `wordCount` in theo nhóm nghìn `2,454` -> app tách thành **hai chip** "2" và "454". Sau `##,##`: **2454
    chữ** một chip; đo lại truyện khác ra **2153**, khớp số chương trong mục lục.
  - Trang HTML `/danh-sach/*` và `/the-loai/*`: gửi `?page=2` trả **cùng tập** bookUrl với `?page=1`; endpoint
    `/api/lists/<x>?page=&size=` và `/api/categories/<slug>?page=&size=` thì khác thật (`truyen-hot`
    `size=2`: đầu trang 1 "Tụ Bảo Tiên Bồn", đầu trang 2 "Hỗn Độn Thiên Đế Quyết").
  - File chốt: **12 188 B**, 21 khoá, 27 tab (`{{page}}` ở 26 tab), 10 khối `@js:`. Mục lục **2454** chương qua
    **13** trang API (`size=200`, `nextTocUrl` sinh đúng các trang còn lại). Tìm kiếm `pho la` -> **24** sách.
  - Cửa chống bot đo trên máy ở chương 863: bản convert **565 B**, HTML **70 711 B** nhưng vùng
    `#original-content-tab` chỉ **29** ký tự kèm chuỗi `mystic-cipher`; sandbox hiện **429** trên
    `/api/novels/<slug>/chapters/<n>`.
- **Nguyên nhân thật:**
  1. Explore chạy `ruleExplore` trên **mảng JSON** của `/api/...`, nên giá trị `$.status` là một `java.util.List`
     do engine chuyển từ mảng JSON sang, không phải chuỗi. So sánh `String(k) == 'ongoing'` với một `ArrayList`
     cho ra `[ongoing]` -> bao giờ cũng sai. Rule phải `.size()` / `.get(0)` rồi mới `String()`.
  2. `java.get(u, headers)` nhét `headers` vào `Map<String,String>` của Jsoup; Rhino nối chuỗi bằng `+` sinh
     **ConsString** (không phải `java.lang.String`) -> `ClassCastException`. Vì toàn bộ nhánh rơi nằm trong
     `try/catch` (đúng khuôn §11 để không bao giờ trả exception), exception bị nuốt -> app chỉ thấy chuỗi rỗng.
     Chốt lại chữ ký từ lượt đo này: `java.get(u, headers)` trả `Connection.Response` (phải `.body()`), còn
     `java.get(u)` một tham số trả chuỗi **rỗng** — khớp bảng đã ghi ở §34.
  3. Site render SSR cho trang danh sách nhưng **không** đọc `?page`; phân trang thật nằm ở tầng client qua
     `/api/lists` + `/api/categories` (đọc ra từ chunk `app/the-loai/[slug]/page-9a442751c3c23d59.js`). Mọi tab
     HTML đều là bẫy.
- **Đường vòng đã mất:**
  - Ba lượt đầu viết tab Khám phá theo URL HTML (`/danh-sach/truyen-hot`, `/the-loai/<slug>`); harness Node vẫn
    xanh vì fixture chỉ là trang 1 -> bug phân trang không thể lộ offline. Chỉ máy thật mới thấy.
  - Nghi ngờ `trust_challenge` cho lỗi "nội dung rỗng" và suýt viết thêm nhánh WebView; thật ra là ConsString.
    Mất một vòng debug vì chưa đọc log `java.log` trong nhánh `catch`.
  - Thử `size=4000` cho mục lục -> vẫn 200 (trần cứng), phải fan-out theo `nextTocUrl` như §12.
- **Cách sửa (đã chốt trong `legado/books/truyendich.json`):**
  1. `ruleExplore.kind` = `@js:` đọc `result` dạng List: `var a = (result && result.size) ? result.get(0) : null;`
     rồi mới ánh xạ `ongoing`/`completed` sang nhãn Việt.
  2. Helper header trong `ruleContent`: trả **object literal mà mọi giá trị đã bọc `String()`**, và hàm fetch bọc
     cả Response lẫn chuỗi (`String(r.body ? r.body() : r)`). Không được để `+` lọt vào giá trị header.
  3. `wordCount` thêm `##,##` (đúng 3 segment, xem §16) để số in theo nhóm nghìn không bị tách chip.
  4. Toàn bộ 26 tab phân trang trỏ vào `/api/lists/<x>?page={{page}}&size=40` và
     `/api/categories/<slug>?page={{page}}&size=40`; một hàng `THE LOAI` chỉ để chia nhóm
     (`layout_wrapBefore`, `url:""` theo §8). Mục lục qua `/api/novels/<slug>/chapters?page=&size=200`.
  5. `ruleContent.content` là chuỗi rơi có chủ đích: JSON AI -> `?edition_type=convert` -> HTML
     (chỉ lấy vùng `#original-content-tab`, loại khối `mystic-cipher`) -> trả rỗng. Gặp cửa `verify_now` thì
     chịu trắng, **không** giải captcha, **không** gọi `/api-stream/translate-ai` (endpoint đó khởi động dịch,
     tốn tiền và quota của site).
- **Chắt sang đâu:** ba luật tái sử dụng đã ghi vào `references/01-engine-limits.md` §B (giá trị JSON vào
  `@js:` có thể là `java.util.List`), `references/02-rule-syntax.md` §C (header map + `try/catch` nuốt lỗi, bắt
  buộc `java.log` trong `catch`), `references/05-explore-search.md` §B (phải đo `?page=2` trên HTML trước khi
  viết tab). Phần riêng của site nằm ở `docs/legado/books.md` mục "Dựng nguồn mới từ một site Next.js
  (`truyendich.me`, 11-12)" và `legado/books/README.md`.


## 36. Nguồn HTTP vòng trong máy chỉ sống khi app kia ở tiền canh, và `@js:` không nhận item JSON làm chuỗi (case `ch6vip/novel-sound`, 11-12-2026)

- **Triệu chứng:** cùng một rule, cùng một cổng `127.0.0.1:18921`, ba kiểu chết khác nhau trong cùng một buổi đo:
  `java.net.ConnectException: Failed to connect` sau 3-12 ms; `SocketTimeoutException: timeout`; rồi HTTP 200
  bình thường. Lỗi thứ hai xuất hiện muộn hơn và chỉ khi người dùng chuyển sang app khác. Song song, `bookUrl`
  viết `@js:JSON.parse(String(result)).book_id` trả chuỗi rỗng im lặng -> Legado rơi về `baseUrl` và mục
  "Lay lien ket trang chi tiết" in ra chính URL tìm kiếm, một book duy nhất, mở ra trang rỗng.
- **Số đo (chữ ký cổng, cổng đối chứng `18999` chạy cạnh):** app chưa bật = `Failed to connect` 3-10 ms
  (đối chứng 4 ms); app chạy nhưng ở nền = timeout, chết lúc 4 520-4 539 ms khi đặt 9 000 ms và lúc
  20 047 ms khi đặt 40 000 ms (đối chứng vẫn refused 12 ms); app ở tiền canh = 200. `/health` trả
  200 / 27 byte / `application/json`, key `devices,status`, và vẫn 200 / 27 byte khi gắn thêm `?cid=...`
  hoặc `#cid=...` -> dùng được làm URL mồi. Cắt nghĩa: Android đóng băng tiến trình nền (cached/Doze),
  socket còn mở nên không refused, nhưng không accept nên không có byte. Không phải cơ chế chặn client.
- **Số đo (bốn đường đọc, đều không cần mã năng lực):** search 16 291 ký tự cho `data.ret_data` 10 mục với
  `book_id, title, author, category, abstract, thumb_url, page_url, item_schema_url, score, creation_status`;
  `offset=10` trả tập khác hẳn (`same=false`) nên phân trang thật. Detail 18 750 ký tự, khoảng 180 trường.
  Directory **319 392 ký tự cho toàn bộ 1 086 chương trong MỘT request** (không cần `nextTocUrl`); đo thêm ba
  sách khác: 1 263 168 -> 3 268 chương, 1 214 922 -> 4 193, 1 023 258 -> 3 680. Chapter 15 887 ký tự,
  `data.content` 2 569 ký tự khớp `chapter_word_number` 2 514, `crypt_status=2`, `text_type=1`,
  `compress_status=0`, `paragraphs_num=free_para_nums=47` -> văn bản thuần, không phải giải mã. Route
  `/api/v1/search` (không có ten chang) chi tra `search_tabs, selected_tab_idx, server_ab_params`, khong co
  ket qua, dung sai mot buoc la chay rong.
- **Số đo (Khám phá, 12-12, vòng đầu - ket luan sau bi bo, xem khoi "vong bo sung" ben duoi):** app **không** có route thể loại hay bảng xếp hạng riêng; route gần nhất là `/api/v1/recommend/homepage?tab_type=&offset=&session_id=` trả **296 179-702 352 ký tự**, sách lồng ba tầng ở `$.data.tab_item[7].cell_data[0].cell_data[0].book_data[1]`, `tab_type=5` và `8` không có `book_data`, và `next_offset` / `session_id` **không tồn tại ở mức `data`** → không có cursor phân trang rõ, phải bỏ. Khám phá vì thế dựng bằng **24 từ khóa thể loại** gọi lại chính đường `search/fanqie`: đo 24/24 tab trả **10** sách (riêng tab Hoàn Thành trả **9**), `has_more=true`, `scorelen=0`; trang sâu `offset=10` và `offset=20` **không trùng** tập trước (`same1=false, dup1=false`) nên phân trang thật. Payload mỗi tab ~16 KB.
- **Số đo (HTTP 500 ngẫu nhiên):** trong 25 chương lấy mẫu của một sách có 4 lần 500 (~16%), ở mẫu 28 là 5
  (~18%); gọi **cùng một id** 8 lần liên tiếp -> 6 OK, 2 lỗi; gọi lại 4 id vừa lỗi -> chỉ còn 1 hỏng; retry vòng
  sau ăn ngay (`tries=1 len=2582`). Đây là lỗi luồng upstream theo request, không liên quan tới VIP hay giá sách:
  cả 5 sách đo đều `vip_book=0, free_status=0, sale_status=0, in_bookshelf=0`, và histogram `chapter_type`
  chỉ duy nhất giá trị 0 trên tổng số 1 086 / 3 268 / 4 193 / 3 680 chương.
- **Nguyên nhân thật:** (1) Với item lấy ra từ JSONPath, `AnalyzeRule` giao object Java cho Rhino chứ không phải
  chuỗi JSON, nên `JSON.parse(String(result))` hỏng và `try/catch` nuốt lỗi — chính là biến thể khác của §35.
  (2) Legado fetch `chapterUrl` TRƯỚC khi chạy `ruleContent`, nên một chương hỏng 500 làm cả lượt đọc chết trước
  khi rule kịp chạy; không có ô "số lần thử lại" nào trong `RuleContent`.
- **Đường vòng đã mất:** năm lượt probe mới đủ số (ns1 chết vì app chưa bật, ns3 chết vì app bị đưa ra nền, ns5
  chết giữa vòng cũng vì nền, ns6 mới bóc được `item_data_list`, ns7-9 mới ra tỉ lệ 500). Mất thêm một vòng vì
  helper Python sinh rule quên `% f`, để lọt nguyên văn `%s` vào file nguồn -> Rhino báo
  `EvaluatorException: syntax error` ở `bookUrl`. Mất một vòng nữa vì tưởng 500 là chương VIP và định viết
  nhánh `isVip`; histogram `chapter_type` bác bỏ ngay. Cuối cùng, `tocUrl` đọc `book.bookUrl` vẫn chạy đúng
  trong chuỗi Search -> Info -> Toc của app nhưng hỏng khi debug goi truc tiep `++URL`
  (`TocEmptyException`) — phải lấy `book_id` ngay trong body JSON.
- **Số đo (Khám phá + Chi tiết, 12-12 vòng bổ sung):** người dùng báo "thiếu khá nhiều tab" và "chi tiết thiếu 1 tab" - cả hai đều thật.
  **(1)** Liệt kê lại toàn bộ `api v1` trên cổng loopback tìm ra `GET /api/v1/category` (**83 708 B**): `data = down_category + rule`,
  **194** thể loại, mỗi mục có `id/name/dim/tag/book_num`; `rule.dim` = 4 nhóm (0 / 1048576 / 3145728 / 2097152), `rule.tab` = 4 bảng;
  phân bố dim đo được 54 / 94 / 25 / 15 / 4 / 2 = **194**. `rank`, `categories`, `book/category` đều **404**, nhưng router khớp
  **tiền tố** nên `/api/v1/category/books?...` vẫn trả lại cây thể loại - vòng đầu bỏ sót chỉ vì mới thử vài đường. Dựng lại Khám phá
  từ đúng **194** tên thể loại: **202** phần tử = **197** tab + **5** hàng nhóm (54 / 94 / 25 / 21 / 3), **196** URL percent-code +
  **1** URL ASCII (`1v1`), **0** nhãn trùng, `exploreUrl` **32 060 B**; đo máy **194/194** tab trả **10** sách (**1 940** sách, 0 tab rỗng),
  `offset=10` và `offset=20` ra tập khác. Feed `recommend/homepage` **có** nhận `category_id` (id đầu mỗi trang khác nhau) nhưng vẫn bị loại:
  **655 929 / 447 352 / 314 299 B** cho mỗi **16** sách, không `next_offset` ở mức `data`.
  **(2)** Màn chi tiết thiếu khối "Sách liên quan". Tra bảng field trong bundle web của app (`vue_index.js` 52 419 B, lấy qua cầu nối)
  thấy `ruleBookInfo.relatedBooks` - nhãn "Sách liên quan", "mảng JSON các module, mỗi phần tử `key/title/url`, địa chỉ phân tích theo
  quy tắc khám phá". Route `/api/v1/books/{id}/related` trả **93 B rỗng** trên hai sách khác nhau nên phải dựng module bằng search.
  Ba ràng buộc chỉ đo trên máy mới thấy: `relatedBooks` **không** chạy `@js:` (GSON báo `Expected BEGIN_ARRAY but was STRING`, cả biến thể
  trả chuỗi JSON lẫn trả mảng JS); `{{ }}` trong URL module **có** được tính nhưng bối cảnh chỉ còn `book` (object) và `page` (number),
  còn `baseUrl` = **bookSourceUrl** và `result` = `null`; mỗi module trả **10** sách rồi app tự lọc sách đang xem nên còn **9-10**.
  **(3)** `kind` chuyển sang khối `@js:` đọc thẳng body qua `result` (bỏ luôn bước `java.get` gọi lại chi tiết, đỡ 1 request ~18 KB mỗi sách),
  nối `tags` (nhiều nhãn hơn `category` đơn) với trạng thái theo `creation_status` (do 19 sach: 4 = hoan thanh, 1 = dang viet, 0 = không rõ;
  `is_platform_ongoing` luôn false), `score`, `read_count_all` chia vạn, `serial_count`. Do may ba sach: **8 nhan / 62 ky tu**, **6 / 55**, **5 / 46**.
  **(4)** Số module không đoán: phân bố số nhãn trong `tags` đo trên **24** sách (4 truy vấn × 6 sách) = 1 nhãn **5**, 2 nhãn **7**, 3 nhãn **3**,
  4 nhãn **4**, 5 nhãn **4**, 6 nhãn **1** -> chỉ **12/24** sách có nhãn thứ ba nên chốt **3** module; module thứ tư sẽ rỗng ở ~50% trường hợp.
  Tên tác giả sách nói có hậu tố sau dấu ngoặc toàn góc nên cắt bằng `String.fromCharCode(65288)` (không lọt ký tự cấm vào file);
  nhãn tiếng Việt trong `kind` (`Hoàn thành`, `Đang viết`, `8.5 điểm`) bị chặn khỏi query bằng guard `/[ 0-9]/` - thà module rỗng còn hơn tìm nhầm.
  Harness vòng này: **58/58** (JS) và **63/63** (Python, thêm nhóm check "rule tinh" + truong da do trong khoi `@js:`).
- **Cách sửa (đã chốt trong `legado/books/novel-sound.json`, 45 398 B, 19 khoá, 7 khối `@js:`, 202 phần tử Khám phá):**
  1. Nối rule thay vì ép `result`: `book_id@js:'<goc>/api/v1/books/' + String(result)` — bước trích field dùng
     đường đã chứng minh, khối `@js:` chỉ nối chuỗi. Áp dụng cho `bookUrl`, `tocUrl`, `chapterUrl`, `updateTime`.
  2. `chapterUrl` trỏ URL mồi luôn 200 (`/health?cid=<item_id>`), `ruleContent.content` tự gọi lại tối đa 5 lần;
     với p=~0,18 thì xác suất hỏng sau 5 lần ~0,03%. Regex `[?&#]cid=(\d+)` chịu được cả `?`, `&`, `#`.
  3. Không đặt `checkKeyWord`: từ khoá phải là chữ Hán nên auto-check sẽ báo nguồn chết khi app kia không ở tiền canh.
  4. Khám phá **có**, nhưng là tab từ khóa chứ không phải tab danh sách của app: `exploreUrl` mảng
     **202** phần tử (**197** tab + **5** hàng chia nhóm kiểu `layout_wrapBefore` / `layout_flexBasisPercent: 1`,
     khuôn của `truyendich`), mỗi URL mang sẵn `query=<chữ Hán đã percent-code>` + `offset={{ (page - 1) * 10 }}`.
     **Từ khóa phải lưu dạng `%XX` chứ không lưu chữ Hán**: luật chữ cấm của repo loại mọi ký tự
     U+3000-U+9FFF khỏi dòng thêm mới, mà đây lại chính là từ khóa tìm kiếm. Nhãn tab thì ngược lại,
     viết **tiếng Việt có dấu** (`Huyền Huyễn`, `Xuyên Không`, `Hào Môn`); POST `/saveBookSource`
     **giữ nguyên** cả 202 nhãn đó, khác hẳn §29 (chữ Hán bị thay bằng nhãn suy từ domain). Repo **không** có luật
     giới hạn độ dài `exploreUrl` (đã kiểm lại trong `references/08`), nên 32 060 B là hợp lệ.
  4b. Chi tiết: `kind` là khối `@js:` duy nhất đọc body qua `result`; `relatedBooks` là **mảng JSON tĩnh** 3 module
     dùng `book.kind` / `book.author` + `page`, dài **718 ký tự / 729 byte**. Đừng đổi nó thành `@js:` - app GSON-parse
     nguyên văn văn bản rule. Muốn biết app có trường nào thật thì đọc bảng field trong bundle web của app, đừng đoán tên.
     `ruleExplore` chép nguyên `ruleSearch` vì payload hai đường giống hệt nhau; `enabledExplore: true`.
  5. Năm mốc trên máy 11-12: Search tu khoa Han (ma hoa `%E9%83%BD%E5%B8%82`) -> 10 sach; Info -> ten/tac gia/the
     loai/gioi thieu + `wordCount` "302,2 van chu" + `lastChapter` chuong 1087; Toc 1 086; Content **2 663 ký tự /
     48 dòng**, giống hệt cả ba lần gọi; sach khac `7090084515149810718` -> Toc 3 268, Content 3 965 / 116 dòng.
     DB máy sau vòng đo lên **24** nguồn (**17** dòng `PROBE-DELETE`) -> xoá bằng `POST /deleteBookSources` với
     **mảng object BookSource đầy đủ** -> còn **7 nguồn / 238 592 B** payload GET (dòng `novel-sound` trong DB **45 307 B**).
  6. Chuỗi Khám phá đo đủ ba tab trên máy 12-12 (biểu thức `{{ (page - 1) * 10 }}` được app tính ra
     `offset=0`, tức khối `exploreUrl` đi đúng bộ phân tích URL như `searchUrl`): tab đầu ra **10** sách → Info
     → Toc **963** chương → Content **2 289 ký tự / 40 dòng**; tab Đô Thị **10** sách → Toc **1 086**;
     tab Hoàn Thành **9** sách → sách đầu Toc **1** chương và Content vẫn chạy bình thường, nên rule
     không giả định số chương lớn. Vòng bổ sung 12-12 đo tiếp: 5 tab ở cả 5 nhóm + trang sâu (`Nhan::URL`) ra
     **29** lượt **10** sách và **1** lượt **0**; ba sách mở từ tab chạy đủ **9/9** lượt module liên quan, mỗi lượt **10** sách,
     **0** exception. Trước đó log còn 1 lỗi `relatedBooks`, thủ phạm là nguồn probe cũ nằm lại trong DB - phải xoá probe rồi đo lại.
- **Chắt sang đâu:** `references/01-engine-limits.md` §B (nối rule `field@js:` thay vì parse `result`),
  `references/11-hard-sites.md` §F (bảng chữ ký cổng loopback + read route mở, đính chính §33),
  `references/07-error-codes.md` §E (500 ngẫu nhiên -> URL mồi + retry trong rule), hồ sơ nguồn ở
  `references/09-source-inventory.md` và `docs/legado/books.md`.


## 37. Nguồn đã cài sẵn trong app: sửa tối thiểu từ bản DB, và lấy từ khoá lọc từ chính HTML thay vì đoán (case `banshanren.org`, 13-12-2026)

- **Bối cảnh:** tên gốc của site là ba chữ Hán (đọc là Ban Sơn Nhân), nguồn đã nằm sẵn trong DB máy với tên nguồn
  chữ Hán, nhóm chữ Hán và `exploreUrl` chỉ **16** tab. Yêu cầu là đổi tên nguồn sang chữ Latin và thêm tab,
  không dựng lại rule.
  Bài học §29 (nguồn `twkan`) cho thấy chiều ngược lại mới tốn công: đẩy tên chữ Hán lên thì DB thay bằng nhãn
  suy từ domain, nên lần này đặt tên Latin ngay trong file.
- **Cách lấy bản gốc:** `GET /getBookSource?url=<domain>` trả đúng object đang chạy (**6 774 B**, **23** khoá),
  không phải đoán từ file repo. Đây là đường duy nhất an toàn để sửa nguồn đã cài: giữ nguyên
  `ruleSearch` / `ruleExplore` / `ruleBookInfo` / `ruleToc` / `ruleContent` (trong đó **3** khối `<js>`), chỉ
  thay `bookSourceName`, `bookSourceGroup`, `bookSourceComment`, `exploreUrl`.
- **Số đo (từ khoá lọc thật, lấy từ HTML của chính trang):**
  1. `/list/` có **30** giá trị `genre` (0-29) trong thanh lọc, `status` = `all|ongoing|full`,
     `length` = `all|short|medium|long`. Trang `/list/?view=categories` liệt kê cùng **30** genre, xác nhận
     không còn giá trị nào ẩn.
  2. `order` **chỉ nhận 4 giá trị** `update|new|visit|words`. Đã thử **13** giá trị đoán thêm
     (`hot, rank, goodnum, collect, fav, date, add, post, top, size, comment, views, likes`): **13/13** trả về
     trang giống hệt `order=update` (**40 448 B**, cùng sách đầu `/banshan/5411.html`), tức site âm thầm rơi về
     mặc định chứ không báo lỗi.
  3. `/rank/` có **5** bảng `board` = `new|goodnum|weekvisit|monthvisit|allvisit`, mỗi bảng **60** sách, và form
     lọc trên trang cho phép nối thêm `genre` + `status` (đo `board=allvisit&genre=7&status=full` vẫn **60** sách).
     `monthvisit` và `allvisit` trả **cùng một danh sách 60 id** (hash dãy id trùng nhau) dù số liệu trong thẻ khác.
  4. Phân trang: `/list/` trả **24** thẻ/trang và `page=2` ra tập id khác hẳn; `/rank/` **bỏ qua** tham số
     `page` (`board=new&page=2` trả đúng 60 id đầu như trang 1) nên tab bảng xếp hạng phải để URL tĩnh.
  5. Quy tắc chọn tab: đo từng tổ hợp rồi mới ghi nhãn. Số trang đo được: `genre=0` **183**, `genre=6` **24**,
     `genre=11` **22**, `genre=24` **17**, `genre=2` **1**. Tab thưa nhất: `genre=23` **10** thẻ,
     `genre=21` **13**, `genre=27` **19**, `genre=2` **21**, `genre=8` / `genre=17` / `genre=26` **22**; **23** tab
     còn lại đầy **24**.
  6. Ảnh bìa: `img.cover-art@data-cover-original` là bản gốc `/files/article/image/...jpg`, còn `src` là
     `/static/banshanren/optimized-covers/...webp` - rule cũ đã chọn đúng bản gốc, không đụng tới.
- **Kết quả:** file mới `legado/books/banshanren.json` **13 564 B** (lượt 14-12 sửa một điểm nữa -> **13 568 B**,
  xem thế đằng sau), vẫn **23** khoá, **3** khối `<js>`, **0** byte ngoài ASCII (nhãn tab tiếng Việt và
  chuỗi trong `<js>` đều nằm ở dạng escape `\uXXXX`),
  `bookSourceComment` **1 719** ký tự, `exploreUrl` **6 633** ký tự = **46** phần tử = **41** tab + **5** hàng
  nhãn (`style.layout_wrapBefore` + `layout_flexBasisPercent: 1`). Nhãn tab là tiếng Việt có dấu, không dùng chữ
  Hán, nên cùng một màn Khám phá đọc được mà không vi phạm ràng buộc chữ của repo.
- **Đo máy (đủ năm mốc, 13-12):** `POST /saveBookSource` **200** `isSuccess:true`; mở lại `GET /getBookSource?url=`
  thấy tên **`Banshanren`**, nhóm **`Tiếng Trung; banshanren`**, **46** phần tử Khám phá, hàng DB **12 654 B**;
  cả DB **10** nguồn / **270 882 B** payload. Tìm kiếm từ khoá chữ Hán (mã hoa `%E9%87%8D%E7%94%9F`) trả **20**
  sách; Info `/banshan/85.html` ra đủ tên - bìa - mục lục rồi Toc **122** chương, Content nối sang
  `85/45265_2.html` bằng `nextContentUrl`; `/banshan/4797.html` cùng chuỗi cho Toc **2 048** chương rồi Content
  cũng nối trang kế tiếp;
  Khám phá tab `genre=7` trả **24** sách và Khám phá tab `board=goodnum` trả **60** sách, cả hai chuỗi
  Explore -> Info -> Toc -> Content đều thông.
- **Quyết định có chủ đích:** loại **2** nhóm thể loại liên quan tới trẻ em (`genre=18`, `genre=20`) ra khỏi danh
  sách tab dù site có sẵn; site này là web truyện người lớn nên danh mục lọc của nó không phải bộ lọc vô hại.
- **Chắt sang đâu:** luật "nguồn đã cài thì kéo từ `GET /getBookSource?url=` chứ không tái dựng rule" và luật
  "mọi tham số lọc phải được đo là thật trước khi làm tab" đã ghi lại ở `references/05-explore-search.md` §B và
  `references/09-source-inventory.md`; hồ sơ nguồn ở `docs/legado/books.md` và `legado/books/README.md`.

## 38. URL Khám phá chạy được JS nội tuyến, nên trang có số trang nhưng trang đầu không số vẫn làm được tab `{{page}}` (case `sysu.hawtpmjpx.cc`, 14-12-2026)

- **Bối cảnh:** cần thêm nguồn VIDEO (kiểu 4) cho site phim ngắn chữ Hán `sysu.hawtpmjpx.cc`. Site dựng danh
  sách hoàn toàn phía server nhưng phân trang theo ĐƯỜNG DẪN: trang 1 là `/duanju/`, trang sau là `/duanju/2/`,
  và `/duanju/1/` trả **404**. Khuôn `{{page}}` thông thường (`.../{{page}}/`) sẽ hỏng ngay ở trang đầu -
  đây là kiểu URL mà `references/05` chưa từng ghi cách xử lý.
- **Số đo:**
  1. `?page=` và `?p=` bị BỎ QUA: `/duanju/?page=2` và `/duanju/?p=2` trả đúng ba id đầu của trang 1
     (`993109, 993108, 993098`); `/duanju/2/` trả tập khác (`992926, 992925, 992924`).
  2. `GET /duanju/1/`, `/gv/1/`, `/original/1/`, `/duanju/hot/1/`, `/duanju/tags/urban/1/` đều **404**.
  3. Thay khuôn cũ bằng biểu thức JS nội tuyến trong `exploreUrl`: `{{page==1?'':page+'/'}}`. Cầu nối
     (`Nhan::URL` nguyên văn có biểu thức) báo app fetch **`https://sysu.hawtpmjpx.cc/duanju/`** - tức biểu thức
     được ĐÁNH GIÁ rồi mới gửi request, không gửi nguyên khối `{ ... }` đi. Tab trả **17** sách.
  4. Danh sách: `div.llb-cell`, đúng **17** thẻ/trang trên CẢ 28 tab (đo bs4: tên, href, bìa khớp 17/17 mọi tab).
     Độ sâu phân trang tìm bằng binary search: `duanju` **17** trang, `gv` **146**, `original` **12**;
     `hot`/`random` **17 / 147 / 11**. Thể loại mỏng nhất: `mystery` **4** thẻ, `xianxia` **7**, `rural` **10**.
  5. Tìm kiếm: `GET /search/video/<kw>/` không phân trang (nối `/2/` thành **404**) và chỉ khớp chuỗi trong tiêu
     đề; hai từ pinyin của nhãn lọc ra **0** kết quả, từ khoá đúng chữ Hán ra **17** kết quả = 17 thẻ.
  6. Trang xếp hạng `/ranking/`, `/ranking/week/`, `/ranking/month/` có **0** `div.llb-cell` trong thân trang,
     chỉ **18 / 14 / 11** mục nằm trong khối `ld+json` `ItemList` -> không dùng chung bộ rule với các tab khác
     được nữa, nên bỏ, không viết thêm rule riêng.
  7. Nội dung video: trang xem nhúng `<script id="videoInitialData" type="application/json">` với `epPlaySrcs`
     là từ điển tap -> m3u8, và `videoSrc` TRÙNG KHỚP với `epPlaySrcs` của tập đang xem trên cả ba trang đo
     (`ep=1,2,3`). Tập nằm ở `/video/<id>/ep-<n>/`, tập 1 chính là `/video/<id>/`, số tập lấy từ `data-total`
     trên thẻ `main` (trang một tập: `data-total=1`, gọi `/ep-2/` thành **404**).
  8. URL media có chữ ký: `auth_key` của m3u8 đúng bằng GIỜ SINH trang (delta **0** giây) và vẫn trả **200**
     khi gọi lại sau **496** giây; `auth_key` của ảnh bìa tính theo mốc giờ (**+6 542** giây lúc đo).
     Gọi thẳng m3u8 từ sandbox: **200**, mở đầu `#EXTM3U` kèm `#EXT-X-KEY METHOD=AES-128`; ảnh bìa **200**,
     **197 696 B**. Không cần cookie, không cần đăng nhập.
- **Nguyên nhân thật:** `references/02-rule-syntax.md` đã ghi `{{ ... }}` là "JS nội tuyến" nhưng mọi nguồn trong
  repo chỉ dùng mỗi `{{page}}` và `{{key}}` thô, nên chưa ai thử biểu thức có điều kiện là chạy được. Máy thật xác nhận
  app thế URL bằng JS, vì vậy các site "trang đầu không số" không còn lý do bỏ trắng tab phân trang.
- **Đường vòng đã mất:** thử `?page=2` và `?p=2` (site bỏ qua), thử `/duanju/1/` cho khuôn `{{page}}` cũ (404),
  thử làm tab từ `/ranking/` (thân trang không có thẻ nào), thử tab hai trang `xiaoyuan` và `youth` trước khi loại.
- **Cách sửa:** chốt khuôn `BASE + {{page==1?'':page+'/'}}` cho mọi tab phân trang theo đường dẫn; file mới
  `legado/books/languoduanju.json` **12 881 B**, **23** khoá, **6** khối `<js>`, **0** byte ngoài ASCII
  (**373** escape), `bookSourceComment` **2 866** ký tự, `exploreUrl` **3 652** ký tự = **33** phần tử =
  **28** tab + **5** hàng nhãn. `coverUrl` cắt phần `#fb=` bằng chuỗi `###[\s\S]*###` — **mục này đã bị thay ngày 14-12**, xem §39: bìa giờ do
  rule tự tải và giải mã AES vì CDN trả ciphertext.
- **Quyết định có chủ đích:** loại **2** thể loại `xiaoyuan` và `youth` (hàm ý học đường / trẻ tuổi) khỏi tab dù
  site có sẵn và đo tới **17** thẻ/trang, **24-25** trang; giữ nguyên nhãn pinyin cho **9** thể loại GV vì chưa
  kiểm chứng được nghĩa chữ Hán của từng slug, dịch sang tiếng Việt khi chưa chắc còn hại hơn để nguyên.
- **Đo máy (đủ năm mốc, 14-12):** `POST /saveBookSource` **200** `isSuccess:true` (nguồn chưa cài trước đó,
  `GET /getBookSource?url=` báo "Không tìm thấy nguồn"); Tìm kiếm từ khoá chữ Hán **17** sách rồi Info ->
  Toc **6** chương -> Content ra m3u8; Info `/video/993109/` -> Toc **3** -> Content m3u8; Info
  `/video/993109/ep-2/` resolve ra trang có `data-total=3`; Khám phá `gv/` **17**, khám phá
  `gv/tags/xiaoxianrou/` **17**, khám phá tab có biểu thức `{{page==1?...}}` **17**.
  Lượt đo lại sau khi bỏ `checkKeyWord` (14-12): Save **200**, đọc lại `GET /getBookSource?url=` thấy `customOrder`
  **105**, hàng DB **11 432 B**, **23** khoá, Tìm kiếm **17** sách, Info -> Toc **6** -> Content ra m3u8, Khám phá
  `gv/` **17**, Khám phá tab mang biểu thức thế `{{page==1?...}}` thành `https://sysu.hawtpmjpx.cc/duanju/` **17**.
- **Điều bổ sung 14-12 cho hai nguồn mới:** bốn chữ Hán trong regex của `ruleContent.nextContentUrl` nhà `banshanren`
  ban đầu được lưu bằng escape trong JSON, nhưng `catalog.py build` dump aggregate ra ký tự thật nên `sources.json`
  vẫn lộ **4** chữ Hán ở dòng thêm. Cách sửa: viết escape Unicode **ngay trong regex JS** — trong file JSON là hai dấu
  chéo ngược đứng trước chữ `u`, giải mã xong còn một dấu, QuickJS đọc lại thành chữ Hán cần tìm, còn mọi dòng của
  aggregate thuần ASCII. Đo lại trên máy cùng ngày: Save **200**, Content `/banshan/4797/383844.html` vẫn nối
  `..._2.html` với tổng số trang của chương **2**, hàng DB đọc lại vẫn **12 654 B**, file thành **13 568 B**. Cùng lượt
  đó `languoduanju` bỏ hẳn `checkKeyWord`: giá trị đặt thử là hai chữ Hán mà buộc phải là chữ Hán, vì bốn từ khoá
  ASCII `GV`, `BL`, `18`, `520` đo ngày 14-12 đều trả **0** thẻ `div.llb-cell`. Sau hai sửa đổi, `sources.json` còn
  **621** chữ Hán và **0** trong số đó đến từ hai nguồn mới; **621** còn lại thuộc **7** file cũ (`alicesw` **430**,
  `alicesw-com` **113**, `sto9` **30**, `twkan` **28**, `lcread` **13**, `talebed` **4**, `nmkl` **3**).
- **Chắt sang đâu:** luật "URL trang đầu không số thì dùng `{{page==1?'':page+'/'}}`, đã kiểm chứng bằng cầu
  nối" thêm vào `references/05-explore-search.md` mục B; luật "escape Unicode viết ngay trong regex JS giữ được chữ Hán mà vẫn qua cổng ký tự" thêm vào `references/08-repo-rules.md` mục A; hồ sơ nguồn ở `references/09-source-inventory.md`,
  `docs/legado/books.md`, `legado/books/README.md`.

## 39. Ảnh bìa có thể bị chính CDN mã hoá bằng khoá tĩnh: `data:` URI sinh trong rule là đường duy nhất, và ba cửa lấy byte thô trên máy chỉ còn một cửa mở (case `sysu.hawtpmjpx.cc`, 14-12-2026)

- **Trigger:** user báo nguồn `languoduanju` "các tab không có bìa". Việc đầu tiên là loại rule khỏi danh sách nghi can:
  log cầu nối in `Lấy liên kết ảnh bìa` rồi **đúng URL** trong `data-src`, tức selector và `exploreUrl` đều sống.
- **Nguyên nhân:** `pic.hfdqcn.cn` trả HTTP 200 nhưng `Content-Type: binary/octet-stream` và byte đầu mở đầu bằng
  `fa749cc2` — không phải `RIFF`, không phải JPEG, không phải PNG. Site tự giải mã trong trình duyệt qua
  `static/web/js/plugins/crypto-worker.js` (194 317 B) bằng AES-128-CBC, key `f5d965df75336270` và iv
  `97b60394abc2fbe1` nằm nguyên văn trong worker. `auth_key` không bị chặn (key đã hết hạn vẫn trả cùng từng byte),
  và **bốn biến thể request** (bỏ header, `Accept: image/*`, thêm `Referer`, `Range: bytes=0-63` → 206) **đều ra cùng
  ciphertext**, nên không tồn tại đường lấy plaintext. Ảnh ở màn chi tiết (`coverSrc`) cũng chung số phận: tab không có
  bìa thì chi tiết cũng trống, chỉ khác là không ai gọi nó ra.
- **Ba cửa lấy byte thô, đo trên máy với một URL 20 656 B:**
  1. `java.get(u, h, 20000)` → Response Jsoup thật, nhưng `typeof r.byteBody` ra **undefined** — bản Jsoup app
     mang không hở API byte, mà `String(r.body())` thì Jsoup đã giải mã sang ký tự nên byte gốc mất hẳn.
  2. `new Packages.java.net.URL(u).openConnection()` → sống, `getResponseCode()` **200**, `getContentLength()`
     **20 656**, `getContentType()` `binary/octet-stream`; chết ở bước dựng mảng đệm:
     `Packages.java.lang.reflect.Array.newInstance` ném `TypeError: Cannot call property newInstance in object
     [JavaPackage java.lang.reflect.Array]. It is not a function, it is "object"` — Rhino của app không cho gọi
     static method này qua `Packages`.
  3. `Packages.okhttp3.OkHttpClient` + `Request.Builder` → **cửa duy nhất mở**: `newCall(req).execute().body().bytes()`
     trả đúng 20 656 byte, `Packages.javax.crypto.Cipher` giải ra `RIFF`, `Packages.android.util.Base64.encodeToString(p, 2)`
     đóng gói thành `data:image/webp;base64,...`. Luật rút ra: **muốn byte thô trong rule thì đi okhttp3, đừng đi Jsoup**.
- **Số đo lạnh trên máy cho bản ship** (mỗi lần gọi = 1 ảnh tải + AES + base64, cache đã tắt đọc để đo):
  tab `/gv/` 18 lời gọi (17 thẻ + 1 trang chi tiết) 39/50/69 ms min/avg/max, tổng **900 ms**, **363 456 B** ciphertext,
  **484 886** ký tự data URI, bản lớn nhất 183 643 ký tự; tab `/gv/tags/xiaoxianrou/` 18 lời, 40/63/162 ms,
  tổng **1 142 ms**, 325 360 B, 434 082 ký tự. Cache nóng thì 18 lời chỉ hết **0,40 s**. Chạy lại đúng file trong repo:
  từ `Kích thước danh sách:17` đến `Tổng số sách:17` hết **2,50 s** cho cả tab, thẻ đầu tiên 169 ms, lời gọi ảnh ở
  màn chi tiết trúng cache nên chỉ **15 ms**. Không một dòng exception nào.
- **Byte kiểm chứng ngược từ log máy:** `data:image/webp` 34 555 ký tự giải ra 25 898 B mở đầu `RIFF` + `VP8 `;
  `data:image/jpeg` 263 603 ký tự ra 197 684 B mở đầu `ffd8ffe0`; hai bản khác trong log cùng lượt là 27 815 → 20 844 B
  (`RIFF`) và 183 643 → 137 715 B (`ffd8ffe0`). Nghĩa là chuỗi rule trả ra **là ảnh thật**, không phải garbage.
- **Tiền lệ cũ hoá ra không phải tiền lệ:** từng ghi `ocua-vu` chứng minh `data:` URI chạy được trên máy. Đọc lại file
  thì ô cache của nó cất **URL `https://` thường** lấy từ Supabase, không hề có `data:image` nào. Đừng dựa vào "tiền lệ
  trong repo" khi chưa mở đúng trường ra đọc — kiểm chứng bằng byte, không bằng trí nhớ.
- **Hai cái bẫy nhỏ trả giá bằng một lượt đo:** (1) ghép khối `<js>` bằng script Python rất dễ escape thừa — regex
  `id=\"videoInitialData\"` bị nhân đôi thành `\\"` khiến Rhino báo `invalid flag 'c' after regular expression`; cách
  an toàn là cắt khối có sẵn trong file ra rồi nối đuôi, không gõ lại. (2) Chuỗi JS trong Rhino chỉ có `.length` chứ
  không có `.length()` — gọi kiểu Java sẽ ném `TypeError: Cannot call property length in object https://…` ngay ở
  dòng log, kéo cả rule bìa chết theo dù phần giải mã đã chạy xong.
- **Hình thái rule chốt lại:** `@css:img@data-src<js>` rồi gọi hàm `L()` — cắt phần `#fb=`, bù `https:` cho URL mở đầu
  bằng `//`, cache theo **đường dẫn không tham số** (86 400 s) để `auth_key` quay vòng không làm mất cache, giải AES,
  xét magic chọn `image/webp` / `image/jpeg` / `image/png`, và **nếu bytes không ra ảnh thì trả lại URL gốc** — nhờ
  vậy ngày site bỏ mã hoá thì nguồn tự chạy đúng mà không phải sửa gì. Cùng `L()` lắp vào `ruleExplore`, `ruleSearch`
  và `ruleBookInfo`. Sau khi sửa: file **18 858 B**, vẫn **23** khoá, **8** khối `<js>` (tăng 2), `bookSourceComment`
  **4 929** ký tự, `sources.json` **584 868 B**.
- **Đánh đổi đã báo trước khi làm:** mỗi tab Khám phá phải tải và giải mã khoảng 325–365 KB ảnh rồi giữ 17 chuỗi
  base64 trong bộ nhớ, đổi lại là có bìa. Người dùng chọn hướng này sau khi đã xem số đo.
- **Chắt sang đâu:** cửa byte-thô và luật okhttp3 vào `references/03-fields.md`; khuôn "ảnh mã hoá AES tĩnh → data URI"
  vào `references/04-anti-scraping.md`; việc coverUrl dạng `data:` dùng được ở Khám phá vào `references/05-explore-search.md`;
  hồ sơ nguồn ở `references/09-source-inventory.md`, `docs/legado/books.md`, `legado/books/README.md`.

## 40. Cloudflare khoá **theo đường dẫn**: danh sách, mục lục và ảnh bìa mở hoàn toàn, chỉ trang chương trả 403 — `@webJs:` chạy được nhưng không tự qua thử thách (case `m.baiduo.net`, 14-12-2026)

- **Trigger:** user bảo kiểm tra cầu nối rồi làm nguồn `https://m.baiduo.net`. Site chữ Hán, SSR, không API, không JSON nhúng.
- **Khảo sát bằng số, không phỏng đoán:** trang chủ 200 / 75 229 B với **77** liên kết `/story-N/`, **6** mục `/kind-*/`,
  `/hot/`, `/search.html?q=`; `sitemap.xml` 200 / 4 622 B trỏ 19 sitemap con, `sitemap_1.xml` 819 002 B chứa **5 000**
  mục `/story-<id>/` nên id là số liền. Trang sách 200 / 22 121 B có `og:type=novel` + `og:novel:author|category|status`;
  mục lục `/story-N/list/` 200 / 11 251 B với **28** neo chương; `/kind-ls/` 88 616 B in rõ dòng phân trang mà HTML
  để nguyên chữ Hán, dịch ra là "trang 1 / 50 · tổng 19 229 sách" — luật repo cấm chép chữ Hán vào tài liệu.
- **Chặn đúng một lớp path:** `/story-134639-1.html` trả 403 / 5 269 B, thân trang có `_cf_chl_opt` với
  `cType: 'managed'`, `cTplV: 5`. Đã đo để loại đường vòng: 15 kiểu URL thay thế (`/story-134639-1/`, `/read-…`,
  `/chapter-…`, `/story/…`, `/134639-1.html`, `wap/`, `m/`, `/list/1/`) đều **404 0 B**; `?amp=1` vẫn 403;
  UA Googlebot (5 175 B) và Baiduspider (5 239 B) vẫn 403; `www.baiduo.net` 403, `baiduo.net` 301 về www;
  `/wp-json` 404; không có mirror (`baiduo.cc` bắt tay TLS nhưng chứng chỉ `CN=zmhuaxia.cn`). Ngược lại
  `/list-2/` và `/list-3/` vẫn **200** (27 027 B, 22 589 B) và `/covers/<id>.jpg` vẫn **200** — luật chỉ áp cho
  đuôi `.html` của chương.
- **Đo trên máy qua cầu nối** (`enabledCookieJar: true`): `java.get(chapter, …)` ném `HttpStatusException` **403** ở
  **85 ms / 76 ms / 58 ms** cho ba biến thể header; `java.ajax(chapter)` không ném lỗi mà trả chuỗi mở đầu
  `<!DOCTYPE html>… Just a mom` sau **59 ms**; cookie jar đo `jar_m=0` và `jar_zone=0` — app chưa từng có `cf_clearance`.
- **Phép quyết định — `Mode.WebJs`:** đặt `ruleContent.content = "@webJs:…"`, app **nạp đúng URL chương** vào WebView
  thật và JS của rule chạy thật: bốn chương trả chuỗi sau **1,56 s / 2,39 s / 2,82 s**, **không** chạm trần 10 s.
  Nhưng nội dung nhận về vẫn là trang thử thách (`dom=4 945` lượt đầu, `dom=43 895` lượt sau, `blk=true`), chạy lại sau
  **1 phút** vẫn `blk=true` ⇒ WebView bị chặn ngay lần đầu và không tự giải được managed challenge. `java.evalWebView`
  đã bị loại từ trước vì nạp trang trắng (§E của `references/01`).
- **Việc hợp lệ còn lại:** `references/11` §D cấm giả dấu vân tay TLS và tự bấm ô xác minh; §C2 cho phép dựa vào
  **phiên của chính người dùng**, nên nguồn ship `loginUrl` + hai nút `loginUi` ("Mở web để vượt kiểm tra",
  "Kiểm tra trang") và `ruleContent` trả một câu tiếng Việt rõ ràng thay vì rác HTML. Ba tầng đầu vẫn dựng đủ và đã
  đo trên máy: Khám phá **50 / 31 / 100** sách, Tìm kiếm **6** sách, Mục lục **119** chương / 2 trang và **279**
  chương / 3 trang, bìa đúng id trên cả năm mốc.
- **Ba phát hiện engine rút ra cho mọi nguồn** (đã chép sang `references/01` và `references/03`):
  1. Khối `<js>` **không** chấp nhận `return` ở cấp ngoài cùng — Rhino báo `EvaluatorException: invalid return
     (<Unknown Source>#6)` và cả bước mục lục chết theo dù `chapterList` đã đúng; khuôn an toàn là
     `@js:(function(){…})()`.
  2. Trong `ruleBookInfo`, khi rule bắt đầu bằng `@js:` thì `baseUrl` là **URL sách** (đo `len=34`) còn `result` là
     **toàn văn HTML** (đo `20 202` ký tự).
  3. Selector của danh sách **không** dùng lại được ở trang chi tiết: cùng bộ chọn thẻ trên `m.baiduo.net` trả bìa
     của truyện khác (đo id `3177` cho sách `134639`) vì trang chi tiết cũng có khối "truyện liên quan".
- **Số đo tệp:** `legado/books/baiduo.json` **7 998 B**, **25** khoá, **6** khối JS, **10** phần tử `exploreUrl`
  (**8** tab + **2** hàng nhóm), **604** byte ngoài ASCII (toàn dấu tiếng Việt, **0** chữ Hán). Ảnh bìa suy theo id đo
  **9/9** trả `200 image/jpeg`; **4/9** dài đúng bằng tệp placeholder **10 457 B** — site tự phát ảnh mặc định nên
  không có trường hợp 404.
- **Hai chỗ chưa đo:** biểu thức `{{page>1?'-p'+page:''}}` mới xác nhận trong sandbox (đo `/kind-ls-p2/` **200** /
  **88 446 B**, tập id khác trang 1), **chưa đo** app vuốt ra trang 2 thật; và **chưa đo** container văn bản thật của
  trang chương vì chưa lần nào lấy được trang không bị thử thách — rule nội dung vì thế chỉ chắc chắn ở nhánh báo lỗi.

## 41. Từ điển tên do người dùng đăng đè tên gốc: chương 325 ra "Kagami" thay vì "Tần Thắng" (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng báo "nội dung chương không khớp" ở bộ trong tủ sách của nguồn Sáng Tác Việt (bản Việt),
  chương 325; kèm hai ảnh: web hiện "Tần Thắng", app hiện "Kagami". Sách trong tủ `1046194994` (host `qidian`), mục
  lục **1 018** chương, mục index **330** là chương này, `cid` **878981659**.
- **Đo trên máy qua cầu nối:** `get` trang chương với `sajax=readchapter` trả JSON có các khoá `code,bookname,
  chaptername,data,next,bookid,bookhost,owner,prev,defaultname,via_tl,origin`; `defaultname` dài **0** (site không
  dùng từ điển máy chủ), `data` **94 318** ký tự, **0** lần xuất hiện chuỗi "Kagami" hay "Tần Thắng" trong thô; tên
  nằm ở hai thẻ liền nhau cho từng chữ Hán, chữ thứ nhất `p='nr'` nội dung "Tần", chữ thứ hai `p='v'` nội dung
  "thắng".
- **Nguồn của "Kagami":** `GET /namesys.php?host=qidian&book=1046194994` trả **630 912 B**, **50** hàng, trong đó
  **38** dòng gán cùng tên gốc chữ Hán: **23** dòng "Tần Thắng", **14** dòng "Kagami", **1** dòng "Hữu Hoàng".
  Hàng đầu (cột đầu `1001`, cột cuối `23583`, ngày `2026-12-15 15:29:13`) chính là "Kagami". Đây là danh sách từ
  điển người dùng tự đăng; web **không** tự áp danh sách này — nút "Tải name" mới tải, còn mặc định trang dùng
  `hanviet.js` cộng nội dung đã dịch sẵn trong thẻ.
- **Lỗi trong rule:** khối `ruleContent` của `legado/books/sang-tac-viet.json` tự lấy hàng đầu `namesys.php` (hoặc
  bản cache `ns_<host>_<bookid>` trong `loginInfoMap`), ghép dọc các thẻ liền nhau thành khoá hai chữ rồi thay nội
  dung thẻ bằng từ điển đó; hàng đầu ngày 15-12 có "Kagami" nên mọi chỗ hai thẻ tên bị thay thành "Kagami". Bản
  chữ Hán `sang-tac-viet-cn.json` không gọi `namesys.php` nên chỉ bản Việt bị.
- **Sửa:** bỏ hẳn khối từ điển trong `ruleContent.content` của bản Việt: không gọi `namesys.php`, không đọc/ghi cache
  `ns_...`, không thay thẻ `<i>` — giữ nguyên nội dung thẻ do máy chủ trả, đúng như trang web mặc định. `ruleContent`
  **11 997 → 9 058** ký tự (-**2 939**); file **38 024 → 34 997 B** (-**3 027**); `sources.json` **593 287 → 590 260 B**;
  `legado/books/*.json` **584 728 → 581 701 B**; `legado/` **1 115 870 → 1 112 843 B**; toàn repo **56 065 066 →
  56 059 012 B**. **24** khoá, `exploreUrl` **9 201**, `loginUi` **596**, `loginUrl` **5 734** giữ nguyên.
- **Đo lại trên máy sau `POST /saveBookSource` (`--save`):** cùng chương, nội dung **12 659 → 12 752** ký tự, **30**
  lần "Kagami" còn **0**, thay bằng **30** lần "Tần thắng" (web hiện "Tần Thắng" viết hoa chữ thứ hai do JS trang
  xử lý tên riêng; app để nguyên văn máy chủ trả nên chữ thứ hai viết thường — cùng tên, không còn khác tên),
  chữ Hán **0**.
- **Bẫy công cụ:** `bridge_debug.py --src <file> KEY` **không** ghi nguồn lên máy nếu thiếu `--save`; lần đo đầu
  không có `--save` vẫn chạy bản cũ trong DB và vẫn ra "Kagami" — dễ tưởng sửa sai. Luôn thêm `--save` rồi mới đo.
- **Chắt sang đâu:** `docs/legado/books.md` (lượt v8), `references/09-source-inventory.md`, `legado/README.md`,
  `legado/books/README.md`.

## 42. Web hiện sẵn tên do JS trang tự nhận và lưu trong trình duyệt, app chỉ đọc nguyên văn API (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng gửi ảnh sách `Vững vàng tu tiên: Một phát bắt được, khoảnh khắc phân giải` (host `fanqie`,
  `bookid` `7623805331092540440`, chương 1 `cid` `7623805518884127256`): app hiện "Phương xa"/"Nguyên lai", web hiện
  "Phương Viễn"/"Thì ra". Sau đó người dùng gửi thêm ảnh bảng Name trên web đã có sẵn 5 dòng dạng
  `$<chữ Hán>=<bản Việt>` (tên nhân vật chính ra "Phương Viễn", cùng "Hồng Mộng", "Minh Khí Kiếm", "Hỏa Nguyên
  Công", "Thanh Mộc Công") và nhắc: đọc một bộ là tên hiện sẵn, không phải bấm tải.
- **Đo API qua cầu nối (sau `--save`):** `readchapter` trả các khoá `code,bookname,chaptername,data,next,bookid,
  bookhost,owner,prev,defaultname,via_tl,origin`; `defaultname` dài **0** với ba biến thể header vận chuyển
  (`app` / `web` / không) và vẫn **0** khi gọi kèm truy vấn kiểu web `&ngmar=readc&sty=1&exts=` với chữ ký tính
  theo tham số đã sắp thứ tự (`code 0`, `via_tl` **qt-2019**, `data` **73 110** ký tự); phản hồi **không** có
  header `X-ReqId`. Thô `data` có **1 009** thẻ `<i>`; "Phương" ra từ thẻ `v='phương/nơi nào/mới'`, "xa" ra từ thẻ
  `v='xa/viễn'` — tức API trả nguyên văn từng thẻ, không có sẵn "Phương Viễn".
- **Bảng Name trên web lấy từ đâu:** trang chương (**90 823 B**) không nhúng chữ Hán nào của 5 mục trên, ô
  `namewd` rỗng; `GET /namesys.php?host=fanqie&book=7623805331092540440` trả **200**, **170 660 B** (**113 004**
  ký tự), **19** hàng nhưng **không** hàng nào khớp đúng bộ 5 dòng đó, và "thì ra"/"Thì ra" xuất hiện **0** lần.
  Trong `qtOnline.js` (**383 850 B**), bộ nhận tên tự động (`meanstrategy`) ghi thêm dòng
  `namew.value="$"+na+"="+…` (**2** chỗ) rồi gọi `saveNS()` (**16** chỗ), `saveNS()` lưu vào `localStorage` theo
  khoá `host+book`; lần vẽ sau `excute()` đọc lại khoá này và áp lên các thẻ `<i>`. Chương 1 không có "Hồng Mộng",
  "Minh Khí Kiếm", "Hỏa Nguyên Công", "Thanh Mộc Công" (**0** lần mỗi từ), nên 5 dòng trong ảnh là dữ liệu tích
  trong trình duyệt khi đọc bộ này chứ không phải gói máy chủ trả kèm API.
- **Đường đi trên web:** `chapterfetcher.open('POST','/index.php?bookid=…&h=…&c=…&ngmar=readc&sajax=readchapter&
  sty=1&exts=')`; nếu phản hồi có header `X-ReqId` thì gọi `setContentAiTranslate(reqId)` (luồng
  `/io/aitranslate2/passContext?reqId=`, body `names=` đọc từ ô `namewd`, dịch bằng LLM người dùng cấu hình qua
  `openLlmConfig()`); không có `X-ReqId` thì vẽ `x.data` qua `hanviet.js` và bộ thay từ/cụm của trang
  (`dictionary`, `meanengine`, `nametree`), đồng thời áp danh sách tên trong `localStorage`. Gọi web từ sandbox
  (dù kèm `PHPSESSID`, `_gac`, `_ac`, `_acx`, `cookieenabled=true`) vẫn trả `{"code": 7,"time": 30}`.
- **Kết luận:** app lấy nguyên văn API `qt-2019` nên ra "Phương xa"/"Nguyên lai"; web đổi được thành
  "Phương Viễn" nhờ bộ nhận tên tự động + bảng thay từ phía trình duyệt (và nhánh AI dịch khi có `X-ReqId`), những
  thứ này API app không trả (`defaultname` luôn **0** ở các biến thể đã đo). Không sửa rule; đã cài lại
  `legado/books/sang-tac-viet.json` bằng `--save` và đo lại chương 1 ("Phương xa") — DB máy khớp repo.

## 43. Sửa rule Sáng Tác Việt để gộp tên và chọn nghĩa giống web (case `sang-tac-viet`, 15-12-2026)

- **Đính chính §42:** thử lại bằng Playwright trên trang chương thật (`14.225.254.182`) với POST `readchapter`
  được trả đúng JSON API đo trước đó và chặn mọi request ra ngoài IP này: trang web vẫn tự vẽ "Phương Viễn" **19**
  lần, "Phương xa" **0**, "Thì ra" **1**, "Nguyên lai" **0**; ô `namewd` vẫn rỗng và `localStorage` rỗng. Tức
  phần biến đổi nằm hoàn toàn trong `qtOnline.js` phía trình duyệt (bộ nhận tên theo quy luật + bảng
  `meanstrategy`), không phụ thuộc gói tên máy chủ hay mạng.
- **Cơ chế web:** thẻ thô tách từng chữ Hán (`h='phương'` + `h='viễn'`) được `people2`/`testcommon` gộp khi
  chữ đầu thuộc danh sách họ phổ biến hoặc cặp/triple lặp lại đủ số lần trong chương, rồi đặt
  `titleCase(hanviet)`; riêng chữ hư cuối thẻ hai chữ bị bỏ khi gộp tiền tố; `meanstrategy` đổi một số từ theo
  ngữ cảnh (từ gốc hai chữ Hán của "Nguyên lai" thành "Thì ra" khi đứng đầu đoạn).
- **Sửa rule:** chèn `__stvMergeNames` vào `ruleContent.content` của `legado/books/sang-tac-viet.json` trước bước
  bỏ thẻ `<i>`: đếm cặp/triple thẻ kề nhau, gộp họ + 1-2 chữ theo đúng điều kiện trên, lấy nghĩa Việt từ thuộc
  tính `h` rồi `titleCase`, bỏ phần đuôi của thẻ bị gộp một phần, và đổi "Nguyên lai" thành "Thì ra"/"thì ra"
  theo vị trí dòng. Danh sách họ và hậu tố được nhúng bằng chuỗi thoát `\uXXXX` ASCII nên dòng thêm mới **0**
  chữ Hán; `ruleContent` **9 058 → 22 153** ký tự; file **34 997 → 49 468 B**; `sources.json` **590 260 →
  604 730 B**; `legado/books/*.json` **581 701 → 596 172 B**; vẫn **24** khoá.
- **Đo lại trên máy sau `--save`:** chương 1 sách `7623805331092540440` (fanqie): "Phương Viễn" **19**, "Phương
  xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết" **11**, "Minh Khí Kiếm" **2**, "Thì ra" **1**, "Nguyên lai"
  **0** — khớp số đo web. Chương 325 sách `1046194994` (`cid` `878981659`, qidian): "Kagami" **0**, "Tần Thắng"
  **29** + "Tần thắng" **1** = **30**, chữ Hán **0**.

## 44. Sửa gộp nhầm tiền tố và gộp tên khi thẻ sau có nhiều chữ Hán (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng cài nguồn vào máy rồi báo vẫn lỗi văn bản; ảnh chương cho thấy các cụm "Phương Viễn Thực
  Chỉ" và "Phương Viễn Ý Thức Trung" sai nghĩa.
- **Nguyên nhân gộp nhầm:** nhánh gộp tiền tố thẻ hai chữ kết thúc bằng trợ từ sở hữu đặt `res=[i,i2,'p'+i3]` nên
  kéo luôn cả token kế tiếp vào tên, sinh "Phương Viễn Thực Chỉ" và "Phương Viễn Ý Thức Trung"; sửa thành
  `res=[i,'p'+i2]` chỉ lấy tiền tố, không đụng token sau. Đo chương 1 sau sửa: "Phương Viễn Thực Chỉ" **0**,
  "Phương Viễn Ý Thức" **0**, "Phương Viễn ngón trỏ" **1**, "Phương Viễn" **19**.
- **Nguyên nhân còn sót:** chương 2 còn "Phương xa phi thường hưng phấn" **1** do thẻ tên thứ hai là ba chữ
  Hán (dài **3**, vượt giới hạn ghép **3** ký tự của nhánh hai chữ); chương 3 còn "Phương nhìn từ xa hướng
  hắn" **1** do thẻ tên thứ hai là hai chữ Hán bắt đầu bằng tên riêng nhưng không phải trợ từ sở hữu. Bổ sung
  nhánh xử lý thẻ sau nhiều chữ Hán khi chữ đầu lặp cặp với họ từ **2** lần trở lên: cắt phần dịch của chữ tên
  riêng khỏi nội dung thẻ (kể cả cụm "từ" + nghĩa), ghép họ + chữ tên bằng `titleCase(h)` rồi giữ phần còn lại;
  nếu phần còn lại cùng thẻ kế tiếp tạo thành một thẻ ghép đã có trong chương thì dùng luôn bản dịch của thẻ
  ghép đó. Không sửa trường `t` của thẻ đã gộp để không làm giảm số đếm cặp/triple, tránh bỏ sót lần gộp sau
  (đo trên chương 325: giữ `t` gốc giúp "Tần Thắng" **30** + "Tần thắng" **1** = **31**, thay vì tụt còn
  **29** + **2**).
- **Đo lại trên máy sau `--save`:** chương 1 sách `7623805331092540440` (fanqie) vẫn "Phương Viễn" **19**,
  "Phương xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết" **11**, "Minh Khí Kiếm" **2**, "Thì ra" **1**,
  "Nguyên lai" **0**; chương 2 (`cid` `7624041636418290200`): "Phương Viễn" **16**, "Phương xa" **0**,
  "Phương Viễn phi thường" **1**, "Minh Khí Quyết" **12**; chương 3 (`cid` `7624342729522168344`): "Phương
  Viễn" **32**, "Phương xa" **0**, "Phương Viễn nhìn về phía" **1**, "nhìn từ xa" **0**, "Minh Khí Quyết"
  **6**; chương 325 sách `1046194994` (`cid` `878981659`, qidian): "Kagami" **0**, "Tần Thắng" **30** +
  "Tần thắng" **1** = **31**, chữ Hán **0**. So với HEAD trước sửa, chương 325 thêm **1** chỗ sửa được
  ("Tần mặt thắng" -> "Tần Thắng"), không còn chỗ nào tụt chữ hoa.
- **Kích thước sau sửa:** `ruleContent` **22 153 -> 24 602** ký tự, file `legado/books/sang-tac-viet.json`
  **49 468 -> 51 995 B**, `sources.json` **604 730 -> 607 258 B**, `legado/books/*.json` **596 172 -> 598 699 B**,
  vẫn **24** khoá; `catalog.py build` và `validate` đều **0** lỗi, **0** cảnh báo.

## 45. Tối ưu tốc độ `__stvMergeNames` (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng báo sau khi cài bản sửa thì tải truyện chậm hơn bản cũ.
- **Đo tách giai đoạn trên máy** (chương 2 sách `7623805331092540440`, `cid` `7624041636418290200`, probe tạm
  chèn mốc thời gian vào `ruleContent`, sau `--save`): trước tối ưu `pre` **1 204 ms**, `merge` **5 733 ms**,
  `imgstrip` **1 ms**, `strip2` **7 ms**, `decode` **14 ms**, `tail` **1 ms**; tổng log từ "Lấy thành công" tới
  "Hoàn tất" **7,3 s**. Phần fetch chỉ ~**1,1 s** (probe riêng: grantcontext **303 ms**, evalWebView **95 ms**,
  readchapter **212 ms**); nút thắt nằm trong `__stvMergeNames`.
- **Nguyên nhân:** hàm `gat` tạo `new RegExp` mới cho từng thuộc tính `h/t/v/p` của từng thẻ `<i>` (chương 2 có
  **869** thẻ, **~4 345** lần biên dịch regex trong engine JS của app), cộng `tc2` quét toàn bộ `tok` mỗi lần gọi
  lặp lại nhiều lần. Engine Node không phơi bày chi phí này nên dễ đánh giá thấp.
- **Sửa:** cache regex của `gat` theo khoá thuộc tính (còn **5** lần biên dịch); cache `tc2` theo chuỗi khoá
  (`seq.join('\u0001')`) và xoá cache mỗi khi nhánh gộp cập nhật `nd.t=chi` để giữ đúng số đếm động như bản gốc.
  Giữ nguyên nhánh gộp mới (không đổi `t`), kiểm tra bằng Node trên fixture token: đầu ra khớp từng ký tự với
  bản trước tối ưu ở chương 2 (**59 478** ký tự), chương 3 (**73 741** ký tự), chương 325 (**91 244** ký tự).
- **Đo lại trên máy sau `--save`** (lệnh giống trên): `merge` **5 733 -> 100 ms** (probe chương 2: `pre` **1 247
  ms**, `merge` **100 ms**, `imgstrip` **1 ms**, `strip2` **10 ms**, `decode` **18 ms**, `tail` **1 ms**). Tổng
  thời gian từ "Lấy thành công" tới "Hoàn tất": chương 1 **1,6 s**, chương 2 **1,0 s**, chương 3 **1,1 s**,
  chương 325 **1,4 s** (trước tối ưu **7,7 / 7,3 / 8,6 / 10,6 s**). Văn bản không đổi: chương 1 "Phương Viễn"
  **19**, "Phương xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết" **11**, "Minh Khí Kiếm" **2**, "Thì ra" **1**,
  "Nguyên lai" **0**, "Phương Viễn Thực Chỉ" **0**, "Phương Viễn Ý Thức" **0**, "Phương Viễn ngón trỏ" **1**;
  chương 2 "Phương Viễn" **16**, "Phương Viễn phi thường" **1**, "Minh Khí Quyết" **12**; chương 3 "Phương
  Viễn" **32**, "Phương Viễn nhìn về phía" **1**, "nhìn từ xa" **0**, "Minh Khí Quyết" **6**; chương 325
  (`1046194994`, `cid` `878981659`) "Kagami" **0**, "Tần Thắng" **30** + "Tần thắng" **1** = **31**, chữ Hán
  **0** ở cả bốn chương.
- **Kích thước:** `ruleContent` **24 602 -> 24 767** ký tự, file `legado/books/sang-tac-viet.json` **51 995 ->
  52 166 B**, `sources.json` **607 258 -> 607 428 B**, `legado/books/*.json` **598 699 -> 598 870 B**; vẫn
  **24** khoá, `validate` **0** lỗi **0** cảnh báo.

## 46. Bổ sung cache chapterkey 90 giây cho nguồn Sáng Tác Việt (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng báo sau bản tối ưu vẫn chậm hơn bản cũ và gửi kèm file nguồn cũ `Sáng Tác Việt (VN)`.
- **So sánh:** nguồn cũ (`ruleContent` **13 519** ký tự, không có `__stvMergeNames`, gộp tên bằng bảng
  `namesys.php`) có cache `base|rc|key` trong `source.getVariable()` theo khoá `host#bookid` sống **90 000 ms**,
  nhờ vậy các chương liên tiếp bỏ qua `grantcontext` + `evalWebView` và chỉ gọi `readchapter`. Bản repo đã bỏ
  đoạn cache này nên mỗi chương vẫn trả giá ~**0,5-1,1 s** cho hai bước lấy khoá.
- **Đo trên máy cùng lúc:** nguồn cũ (sau khi đã có cache cho sách): chương 1 **0,54 s**, chương 3 **0,55 s**,
  chương 325 **3,25 s**; bản repo trước khi thêm cache: chương 1 **1,64 s**, chương 3 **1,12 s**, chương 325
  **1,38 s**. Tức phần gộp tên đã nhanh nhưng phần lấy khoá mới là chênh lệch còn lại.
- **Sửa:** port lại khối cache `CK=host#bookid` (lưu `base|rc|key|thoiGian`, hạn **90 000 ms**), đánh dấu
  `__KEY__` bằng nonce `_nz` riêng mỗi lần chạy, lưu cache khi `readchapter` trả `code 0` và `CJKR <= 0.2`,
  xoá cache khi lỗi hoặc trả chữ Hán. Giữ nguyên nhánh gộp tên đã tối ưu và nhánh đọc thẻ nhiều chữ Hán.
- **Đo lại sau `--save`:** chương 1 **0,60 s**, chương 2 **0,40-0,61 s** khi đã ấm cache (lần đầu sau save còn
  **1,73 s** vì phải lấy khoá), chương 3 **0,66 s**, chương 325 **1,35 s** — ngang hoặc nhanh hơn nguồn cũ ở
  cả bốn chương. Văn bản không đổi: chương 1 "Phương Viễn" **19**, "Phương xa" **0**; chương 2 "Phương Viễn"
  **16**, "Phương xa" **0**; chương 3 "Phương Viễn" **32**, "Phương xa" **0**; chương 325 "Tần Thắng" **30** +
  "Tần thắng" **1**; chữ Hán **0** ở cả bốn chương.
- **Kích thước:** `ruleContent` **24 767 -> 26 197** ký tự, file `legado/books/sang-tac-viet.json` **52 166 ->
  53 619 B**, `sources.json` **607 428 -> 608 881 B**, `legado/books/*.json` **598 870 -> 600 323 B**; vẫn
  **24** khoá; `validate` **0** lỗi **0** cảnh báo.

## 47. Tối ưu sâu `__stvMergeNames` nguồn Sáng Tác Việt (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng nhắn bản mới chậm, tải được ~**40** chương trong khi nguồn cũ `Sáng Tác Việt (VN)`
  tải **100** chương cùng thời gian, kèm file nguồn cũ. Nguồn cũ gộp tên bằng bảng `namesys.php` nên vòng gộp
  chỉ tra từ điển, không thể dùng lại vì văn bản kém hơn rõ rệt (sai hoa/thường, "Phương xa" thay vì "Phương
  Viễn", "Nguyên lai" thay vì "Thì ra", chương 325 toàn "Kagami"). Phải giữ thuật toán JS hiện có nhưng hạ chi
  phí gộp tên.
- **Nguyên nhân còn lại:** sau cache chapterkey, chi phí riêng của `__stvMergeNames` vẫn lớn hơn bản cũ nhiều
  lần. Probe chương 4 (`cid` `7624418927266775576`, lặp gộp **5** lần trong `ruleContent` tạm, `--save`, đo
  trên máy): HEAD `fecf087` **576 ms** (**115 ms**/lần). Hàm cũ biên dịch/chạy regex cho cả **4** thuộc tính
  `h/t/v/p` của từng thẻ `<i>`, dựng bảng đếm cho toàn bộ token, gọi `tc2` nhiều lần và tạo chuỗi ở mỗi bước
  kiểm tra khoảng trắng.
- **Sửa:** đổi tách thẻ sang vòng `indexOf` + lấy `t` trực tiếp từ HTML; chỉ đọc lazy `h/v/p` và phần chữ khi
  thật sự dùng; kiểm tra họ bằng `SUR.indexOf` thay vì dựng map mỗi lần; chỉ dựng bảng `si/pa/tr/nx2/nx3` cho
  token một ký tự bắt đầu bằng họ; dùng map lồng thay chuỗi khoá nối bằng `\u0001`; cache `han2`; chỉ tính
  `n3` khi nhánh cần; quét khoảng trắng bằng `charCodeAt` và bỏ nhánh token nhiều ký tự không thể gộp. Vẫn giữ
  cập nhật động `adjP` khi `nd.t` đổi và mọi luật gộp/ngữ cảnh như bản cũ. Kiểm tra bằng Node: đầu ra khớp
  từng ký tự với HEAD trên fixture chương 2 (**59 478** ký tự), chương 3 (**73 741**), chương 325 (**91 244**);
  đo Node 500 lần lặp: HEAD **1,75 / 2,08 / 2,74 ms** xuống **0,46 / 0,52 / 0,62 ms** mỗi lần gộp.
- **Đo lại trên máy:** probe chương 4 cùng cách sau `--save`: **5** lần gộp **205 ms** (**41 ms**/lần), so với
  HEAD **115 ms**/lần (~**2,8x** nhanh hơn, tiệm cận ~**33-40 ms** đo được của nguồn cũ). Sau khi cài lại bản
  repo bằng `--save`, các chương liên tiếp (không save): chương 1 **0,85 s**, chương 2 **0,54-0,80 s**, chương
  3 **0,96 s**, chương 4 **0,52 s**, chương 5 **1,28 s**, chương 325 **1,22 s** (dao động theo mạng/CPU máy).
  Văn bản giữ nguyên: chương 1 "Phương Viễn" **19**, "Phương xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết"
  **11**, "Minh Khí Kiếm" **2**, "Thì ra" **1**, "Nguyên lai" **0**, "Phương Viễn Thực Chỉ" **0**, "Phương
  Viễn Ý Thức" **0**, "Phương Viễn ngón trỏ" **1**; chương 2 "Phương Viễn" **16**, "Phương xa" **0**, "Phương
  Viễn phi thường" **1**, "Minh Khí Quyết" **12**; chương 3 "Phương Viễn" **32**, "Phương xa" **0**, "Phương
  Viễn nhìn về phía" **1**, "nhìn từ xa" **0**, "Minh Khí Quyết" **6**; chương 325 "Kagami" **0**, "Tần
  Thắng" **30** + "Tần thắng" **1** = **31**, chữ Hán **0** ở cả bốn chương.
- **Kích thước:** `ruleContent` **26 197 -> 29 122** ký tự, file `legado/books/sang-tac-viet.json` **53 619 ->
  56 600 B**, `sources.json` **608 881 -> 611 862 B**, `legado/books/*.json` **600 323 -> 603 304 B**; vẫn
  **24** khoá; `catalog.py build` và `validate` **0** lỗi **0** cảnh báo.

## 48. Tối ưu tiếp đường nóng gộp tên Sáng Tác Việt (case `sang-tac-viet`, 15-12-2026)

- **Trigger:** người dùng yêu cầu test/đẩy tốc độ nhanh nhất có thể, sát nguồn cũ hơn nữa.
- **Sửa thêm:** trong vòng chính chỉ xét token có `t` đúng **1** ký tự (bỏ hẳn `SUR.indexOf` cho token nhiều
  ký tự vốn không thể gộp), dùng lại kết quả `SUR.indexOf(t)` cho `iscom`; gom **6** lần gọi `adjP` mỗi lần gộp
  thành **2** lần `adjAll` quét dải `i-2..i`; bỏ chuẩn hoá khoảng trắng lặp lại trong `titleCase` (mọi chỗ gọi
  đã chuẩn hoá trước); chỉ tính lại `seg`/`atH`/`atX` một lần cho mỗi node khi gộp; xuất kết quả chỉ nối các
  đoạn đã đổi thay vì cắt chuỗi cho từng token không đổi; thay regex `ignp` bằng hàm quét ký tự `badp`.
  Không đổi luật gộp hay thứ tự cập nhật; đầu ra khớp từng ký tự với HEAD trên fixture chương 2/3/325
  (**59 478 / 73 741 / 91 244** ký tự).
- **Đo Node 500 lần lặp:** HEAD **1,79 / 2,25 / 2,65 ms** -> bản §47 **0,39 / 0,48 / 0,58 ms** -> bản này
  **0,28 / 0,36 / 0,43 ms** mỗi lần gộp (~**5,6-6,1x** so với HEAD, thêm ~**25%** so với §47).
- **Đo probe máy** (chương 4, **10** vòng gộp, cùng lúc máy đang tải cao): bản §47 **850 / 876 ms**
  (**~86 ms**/lần), bản này **713 / 755 / 760 ms** (**~74 ms**/lần, nhanh hơn ~**15%**); ở lúc máy rảnh bản §47
  đo **41 ms**/lần nên tương ứng bản này khoảng **34 ms**/lần, sát/ngang nguồn cũ **~33-40 ms**. Sau `--save`
  bản repo, thời gian chương 1-5/325 (máy đang tải cao): **1,50 / 0,98 / 0,75 / 1,11 / 0,77 / 1,84 s**; văn bản
  giữ nguyên số đo ở mục 47, chữ Hán **0**.
- **Kích thước:** `ruleContent` **29 122 -> 29 109** ký tự, file `legado/books/sang-tac-viet.json` **56 600 ->
  56 589 B**, `sources.json` **611 862 -> 611 851 B**, `legado/books/*.json` **603 304 -> 603 293 B**; vẫn
  **24** khoá; `catalog.py build` và `validate` **0** lỗi **0** cảnh báo.

## 49. Mã hoá nội dung nguồn (NVS1) khi đưa lên repo công khai (16-12-2026)

- **Bối cảnh:** repo công khai, cần giữ 2 nguồn Sáng Tác Việt để nhập/liệt kê nhưng không lộ rule/script.
  Yêu cầu chốt: chỉ mã hoá nội dung các tab nghiệp vụ, còn metadata cơ bản (tên, URL, nhóm, mô tả, loại,
  cờ bật/tắt, thứ tự, thời gian...) giữ dạng thường để còn nhập và hiển thị.
- **Cách làm:** file nguồn vẫn là `.json`; duyệt đệ quy các trường ngoài allowlist metadata, mã hoá từng
  string lá thành `NVS1:` + Base64(`NVS1` + nonce 12 + AES-256-GCM), giữ nguyên key dict và bool/số.
  `sources.json` vẫn gộp đủ 2 nguồn này mà không lộ nội dung. App cần giải mã string `NVS1:` theo từng
  trường khi parse.
- **Tool:** `tools/encrypt_source.py` có `--partial` (mã hoá từng trường) và kiểu cũ mã hoá cả file `.nvs`.
  Key lấy từ biến môi trường `NVS1_KEY_HEX`, **không lưu trong repo**.
- **Kiểm chứng:** `catalog.py build` + `validate` ra 42 nguồn sách, 0 lỗi; `web_updated.mjs` ra 42 mục;
  `grep` chuỗi rule thật trong file nguồn và `sources.json` ra 0.
- **Chắt sang đâu:** `references/12-source-encryption.md` (định dạng, allowlist, lệnh, lưu ý APK/lịch sử git).

## 50. Đọc chương bằng reader ticket + giải mã RC4, và ba bẫy Rhino/Java khi gọi HTTP (case `alicesw-com`, 18-12-2026)

- **Triệu chứng:** `/api/v1/chapters/<so>` trả `403` JSON `READER_TICKET_REQUIRED`; gọi không có User-Agent
  trình duyệt có thể bị `BOOK_SOURCE_BLOCKED`. Ban đầu rule đọc chương lấy `result` rỗng, sau khi chèn ticket
  vẫn lỗi khi gọi Java từ Rhino.
- **Số đo:** ticket `POST /api/v1/reader/ticket` nhận `{ts, nonce, sig}`; `ts` là giây, `nonce` 16 hex,
  `r=fnv1a("nb-rtk-v1:web-reader-1:"+ts+":"+nonce)`, `l=fnv1a("nb-rtk-v1#:"+nonce+":"+ts+":web-reader-1:"+
  r.toString(16))`, `sig=pad8(r)+pad8(l)`. Response `data.token` sống 1200 giây. GET chương kèm header
  `X-Reader-Token`, `X-Reader-Shield: 1`, `X-Reader-Client: web-reader-1` trả `data.content_encoded` +
  `data.content_nonce`; giải: base64 -> RC4 key `nb-rs-v1:<nonce>:<token>` -> **bỏ 256 vòng PRGA** -> UTF-8.
- **Nguyên nhân thật:** engine Rhino của fork không có `java.util.UUID` (`TypeError: Cannot read property
  "UUID" from undefined`) nên fallback nonce; chuỗi nối JS là `ConsString`, truyền vào `java.post`/
  Jsoup `.header`/`.requestBody` ném `ClassCastException: org.mozilla.javascript.ConsString cannot be cast to
  java.lang.String`; `java.post` trả Response Jsoup chứ không phải body string.
- **Cách sửa:** thêm `ASW_J(x)` = `new Packages.java.lang.String(String(x))`, `ASW_http(...)` dùng
  `Packages.org.jsoup.Jsoup.connect(ASW_J(url))` + `.method(POST/GET)` + `.ignoreContentType(true)` +
  `.ignoreHttpErrors(true)` + `.timeout(15000)` + `.userAgent(...)` + `.header(ASW_J(k), ASW_J(v))` +
  `.requestBody(ASW_J(body))`, trả `String(res.body())`; `ASW_ticket(sv)` cache `rtk`/`rtx` trong
  `source.getVariable()`; `header` của source gắn ticket; `ruleContent` giải mã và có fallback từ `chapter.url`/
  `baseUrl`; jsLib có `ASW_b64`, `ASW_utf8`, `ASW_rc4` (256 vòng warm-up), `ASW_ustr`, `ASW_dec`, `ASW_imul`,
  `ASW_fnv`, `ASW_rtk_sig`.
- **Kiểm chứng:** nguồn tạm `ZZ Alice Test` chạy trong engine thật qua WS `bookSourceDebug` giải đúng nội dung
  chương tiếng Trung; đã xoá nguồn tạm, `getBookSources` còn 3 nguồn gốc; `saveBookSource` 200;
  `catalog.py build` + `validate` OK 55 nguồn. Raw GitHub/pages có cache nên đợi refresh sau khi push.
- **Chắt sang đâu:** `docs/legado/books.md` mục "Đọc chương mã hoá bằng reader ticket"; `docs/project/lessons.md`
  mục "Rhino/Java trong rule Legado". Lưu ý khi debug: WS `bookSourceDebug` nhận `{tag, key}`, nếu bridge bật
  Basic auth thì client WS phải gửi header Authorization; `deleteBookSources` nhận mảng object source, không nhận
  URL string.

## 51. Web nguồn sách/RSS: sửa render debug, xác nhận đổi URL, kiểm tra nguồn (18-12-2026)

- **Bối cảnh:** rà trang Nguồn sách / Nguồn RSS của web app Novela-MD3; đối chiếu với APK mới (debug nguồn sách/RSS, xác nhận đổi URL, bảng Kiểm tra nguồn chỉ đọc). Tài liệu cập nhật đồng thời ở repo `novela-sources` và repo app.
- **Lỗi log debug không cập nhật:** render Vue sinh `createElementBlock` (`p`) thiếu `openBlock` (`r`) làm Fragment có `dynamicChildren` rỗng nên bỏ qua mọi thay đổi con. Vùng SourceDebug phải dùng vnode thường (`g`/`createBaseVNode`) và bỏ `r()`; nơi khác vẫn dùng cặp `r`/`p` chuẩn.
- **Quy ước key:** nguồn sách: Search/Info thô, Explore `Khám phá::URL`, Toc `++URL`, Content `--URL`; nguồn RSS: Search = từ khoá, Sort = `Phân loại::URL`, Content = URL thô hoặc `@js:` (không thêm `--`). Key trống mặc định `Của tôi`. WS `bookSourceDebug`/`rssSourceDebug` trả `source_not_found` nếu thiếu nguồn.
- **Đổi URL nguồn:** cả lưu biểu mẫu lẫn bắt đầu gỡ lỗi phải hỏi xác nhận, sau đó lưu nguồn mới và xoá nguồn cũ theo `{bookSourceUrl}`; huỷ thì không gọi POST/WS.
- **Kiểm tra nguồn:** `GET getSourceHealthSources` (`{id,name,group,enabled}`, id = md5(URL) cắt 24 hex thấp) và `POST checkSourceHealth` (`{id,keyword}` ≤200 ký tự) chạy tuần tự, tổng ≤55s, các bước search/detail/catalog/content (`ok/failed/skipped`, lý do/mẫu), trạng thái ok/slow/failed, lỗi invalidInput/busy/unavailable. UI chọn tối đa 5 nguồn, lưu lịch sử `localStorage` khoá `legado_source_health_v1:<baseURL>`, ẩn tab ở trang RSS.
- **Kiểm chứng:** Playwright pass luồng book/RSS debug, draft + xác nhận đổi URL, health 35 nguồn (phân trang, lọc, tuần tự, lỗi, lịch sử); mock server web-dev có endpoint health tương ứng.
- **Chắt sang đâu:** `creation/SKILL.md`, `creation/reference.md`, `creation/examples.md`, `devtools/SKILL.md`, `references/06-device-bridge.md`.
