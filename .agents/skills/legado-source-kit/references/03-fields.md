# 03 — Trường JSON của một nguồn và 6 khối rule

Tên trường là khoá thật, khớp `data/entities/BookSource.kt` + `data/entities/rule/*.kt`.

## A. Cấp nguồn (top-level)

| Trường | Ý nghĩa | Ràng buộc đã đo |
|---|---|---|
| `bookSourceUrl` | **khoá chính**, upsert theo field này | phải có scheme |
| `bookSourceName` | tên hiển thị | **lấy nhãn chính của domain, viết hoa chữ đầu**: `docln.sbs`→`Docln`, `macthu.fun`→`Macthu`, `feixingwen.com`→`Feixingwen`. KHÔNG lấy từ `<title>`/`og:site_name`, KHÔNG dịch, KHÔNG latin hoá, KHÔNG thêm "Truyện/Đọc" |
| `bookSourceComment` | ghi chú | đây là nơi **duy nhất** được để thương hiệu thật (kể cả chữ Hán) — nhưng dòng thêm mới vào repo vẫn **cấm CJK**, nên mô tả bằng tiếng Việt |
| `bookSourceGroup` | nhóm/tag | phân cách `,` hoặc `;` kể cả dạng ký tự rộng (`constant/AppPattern.kt:39` `splitGroupRegex`) |
| `bookSourceType` | 0 văn bản, 1 âm, 2 ảnh, 3 file, 4 video | thường 0 |
| `bookUrlPattern` | regex nhận diện trang chi tiết | dùng cho mở sách từ ngoài |
| `customOrder` | thứ tự hiển thị | Feixingwen 96, Macthu 97, Lcread 98, Nmkl 99 |
| `enabled` / `enabledExplore` | bật nguồn / bật tab khám phá | |
| `header` | JSON header | `User-Agent`, `Referer`, `Accept` |
| `jsLib` | thư viện JS nạp thêm | |
| `enabledCookieJar` | tự lưu cookie | |
| `concurrentRate` | giới hạn tốc độ, vd `0/1000` | |
| `loginUrl` / `loginUi` / `loginCheckJs` | đăng nhập | |
| `coverDecodeJs` | giải mã ảnh bìa | |
| `variableComment` | mô tả biến tuỳ chỉnh | |
| `searchUrl` + `ruleSearch` | tìm kiếm | |
| `exploreUrl` + `ruleExplore` | khám phá | |
| `lastUpdateTime` | mốc cập nhật (ms) | so sánh khi đối chiếu DB với file |

File nguồn còn có **22 khoá** top-level; DB máy lưu **24** khoá (app bơm thêm `customButton`, `eventListener`).

## B. `ruleSearch`
`bookList`, `name`, `bookUrl`, `author`, `kind`, `intro`, `coverUrl`, `wordCount`, `lastChapter`, `updateTime`,
`checkKeyWord` (**bắt buộc** — từ khoá dùng cho nút test; chọn từ khoá **ra nhiều thẻ nhất**, đo trên HTML thật:
Feixingwen chọn `alpha` = **18** thẻ, trong khi tên tác giả `dodo77` chỉ **2** thẻ).

## C. `ruleExplore`
Giống Search nhưng **không có** `checkKeyWord`; chúng ta dùng 7 khoá chuẩn
(`bookList`, `name`, `bookUrl`, `coverUrl`, `kind`, `author`, `intro`) — tổng **15** phần tử `exploreUrl`.
`pageParam` (tên tham số trang, mặc định `page`) nằm cùng nhóm khám phá; `homepageModules` là khoá **cấp nguồn**,
không nằm trong `ruleExplore` dù ở cạnh `exploreUrl` trong danh sách.

## D. `ruleBookInfo`
`init`, `name`, `author`, `intro`, `kind`, `lastChapter`, `updateTime`, `coverUrl`, **`tocUrl`**, `wordCount`,
`canReName`, `downloadUrls`, `relatedBooks`, `checkKeyWord` (không dùng ở đây).
Khuôn an toàn: **khối CSS chung làm nhánh đầu**, `meta og:*` làm nhánh `||` sau cùng.

**`relatedBooks` phải là MẢNG JSON TĨNH, không phải rule động.** App đọc trường này bằng GSON ngay trên văn bản
rule, nên để `@js:` thì debug báo `Phân tích cấu hình sách liên quan relatedBooks thất bại - Expected BEGIN_ARRAY
but was STRING at line 1 column 1` (đo máy 12-12, hai biến thể trả chuỗi JSON và trả mảng JS đều chết như nhau).
Mỗi phần tử là `{key, title, url}`; biểu thức `{{ }}` trong `url` **có** được tính, nhưng lúc đó bối cảnh JS chỉ còn
`book` (object) và `page` (number) - do nguyên văn trong cùng vòng đo, `baseUrl` ở đây là **bookSourceUrl** chứ không
phải URL trang chi tiết, còn `result` = `null`, vì vậy mọi giá trị phải lấy từ `book.kind` / `book.author`.
URL trong module được phân tích theo **ruleExplore** của nguồn, và sách hiện tại tự bị loại khỏi danh sách (đo: mỗi
module **10** cuốn, lọc xong còn **9-10**).

## E. `ruleToc`
`chapterList` (kiểu danh sách — xem 01 §B), `chapterName`, `chapterUrl` (**tuyệt đối**), `isVolume`, `nextTocUrl`,
`formatJs`, `preUpdateJs`, `isVip`, `isPay`, `updateTime`.

## F. `ruleContent`
`content`, `title`, `subContent`, `nextContentUrl`, `replaceRegex`, `webJs`, `sourceRegex`, `imageStyle`,
`imageDecode`, `payAction`, `callBackJs`, `themeAware`.
`themeAware` là **Boolean thật** (`data/entities/rule/ContentRule.kt:25`): bật thì ảnh trong chương và bản
Chapter Cache gắn theo chủ đề màu của trang đọc (`help/book/ChapterCacheTheme.kt:50`, `model/ImageProvider.kt:335`),
nên đổi chủ đề phải đọc lại chương. Từ lượt `.112` nó là **công tắc thật trong tab Nội dung** của màn sửa nguồn
và có mục `type: 'Boolean'` trong bảng field web. Lưu ý vẫn còn thật: vì là `Boolean` không hộp trong entity,
mỗi lần ghi DB app vẫn cất kèm `"themeAware": false` — đối chiếu file với DB vẫn phải trừ ba khoá app tự thêm.

## G. `ruleReview` — khối chết ở fork này
`reviewContent`, `reviewList`, `nextReviewUrl`, `postNewBookUrl`, `postNewReviewUrl`: getter trong
`data/entities/BookSource.kt:171-174` bị chú thích hoá và converter `:328` luôn trả `null`, nên **không có route
nào đọc** các trường này. Từ `.112` chúng bị bỏ khỏi cả màn sửa nguồn app lẫn bảng field web. Nguồn cũ còn giữ
các khoá này thì vô hại, nhưng **đừng viết thêm** và cũng đừng hứa tính năng bình luận theo đoạn cho người dùng.

## H. Bộ ba đăng nhập (`loginUrl` + `loginUi` + `loginCheckJs`)
`loginUi` là **chuỗi JSON** chứa mảng mục `{type, name, action, viewName, chars, default, style}`;
`type` đã kiểm chứng trên máy: `text`, `password`, `button`, **`select`** (`select` cần `chars` là mảng chuỗi +
`default`). `viewName` là **biểu thức JS**, nên nhãn phải viết lồng nháy: `"'Tài khoản'"`. `action` của nút là JS
trần (`"STV_browser()"` — dạng đang nằm trong DB); nguồn khác viết `"@js:..."` cũng chạy. `loginUrl` có thể là URL
trang web **hoặc** một khối JS thuần định nghĩa các hàm mà app gọi (`init` / `login` / `register` …). Chín luật:

1. **Nhãn ô nhập là khoá, không phải chữ hiển thị.** App nối ô nhập với code theo đúng chuỗi `name`, nên
   `set(loginUi[type=text|password].name) == set(r["..."] mà loginUrl đọc)` và mọi `so["..."]` mà
   `ruleBookInfo.init` ghi qua `source.putLoginInfo()` nên nằm trong tập đó (lệch một ký tự là form trống mà
   **không có lỗi nào** được báo). Nhãn `button` thì tự do đổi chữ.
2. **Đọc ô nhập bằng `result`**: thử `result.get(k)` trước rồi `result[String(k)]`, vì hai kiểu binding đều gặp
   ngoài thực địa. Giá trị ô nhập **tự được app lưu** vào `source.getLoginInfoMap()` (đo: sau khi người dùng điền
   form thì `keys=server,user,psw`), nên muốn ghi đè/xoá thì dùng `putLoginInfo` / `removeLoginInfo`.
   Mật khẩu lưu **thuần văn bản** trong DB app — nói rõ cho người dùng.
3. **`ruleBookInfo.init` là chỗ duy nhất điền trước được dữ liệu** (muốn có ID truyện sẵn trong form thì phải
   `source.getLoginInfoMap()` → sửa bản đồ → `putLoginInfo(JSON.stringify(...))`, bọc `try/catch`). Đừng mong app
   tự điền.
4. **`POST /saveBookSource` giữ tên có dấu tiếng Việt** nhưng **thay** tên chứa chữ Hán bằng nhãn suy từ domain.
   Mirror một nguồn từ máy về repo vì thế phải lấy nguyên `bookSourceName` mà DB đang giữ.
5. **`java.post(url, body, header)` không nhận object JS** — header phải là
   `new Packages.java.util.HashMap()` và mỗi giá trị phải bọc `String()` (chuỗi nối của Rhino là `ConsString`,
   Java ép kiểu sang `String` sẽ `ClassCastException`). Cùng họ bẫy: `bookList`/`chapterList` dạng `@js:` phải trả
   **ArrayList thật**.
   Khác kiểu trả về — **đo lại 09-12 bằng probe `java.get` trên máy, xem `experience.md` §34**: `java.post` và
   `java.get(url, headers)` cho **Response object của Jsoup** (`org.jsoup.helper.HttpConnection$Response`, phải
   `.statusCode()` / `String(.body())`), còn `java.ajax(url)` và **`java.get(url)` một tham số** cho chuỗi —
   `String(r)` của post ra `[object Object]`, nên so khớp `success` im lặng fail. Chính xác hơn về `java.get`:
   **số tham số đổi luôn kiểu trả về**. `java.get(url)` không gọi HTTP, chỉ đọc ô nhớ của lượt phân tích nên trả
   **chuỗi rỗng** (`len=0`, t=2 ms) và **không ném lỗi** kể cả URL 404. `java.get(url, headers)` với headers là
   object literal JS *hay* `java.util.HashMap` đều được, trả Response; `java.get(url, headers, ms)` tồn tại và
   tham số thứ ba là trần timeout (đo trên `/delay/1`: truyền 1 200 chết ở 604 ms, truyền 300 chết ở 155 ms —
   luôn bằng nửa giá trị truyền, chưa giải thích được). Không có bản `(string,boolean)` hay `(string,string)`:
   gọi thử nhận `InternalError: Can't find method io.legado.app.model.analyzeRule.AnalyzeRule.get(...)`, tức lớp
   nhận lời gọi là `AnalyzeRule` chứ không phải `JsExtensions`, và `java.getClass()` trả `null` nên **không liệt
   kê được overload bằng reflection**. Quan trọng nhất: **non-2xx ném `org.jsoup.HttpStatusException` ngay ở cú
   gọi**, nên không bao giờ đọc được `statusCode()` của trang lỗi — muốn phân loại mã lỗi phải `try/catch` rồi parse
   `String(e)` lấy chuỗi `Status=NNN`.
6. **`source.putLoginInfo` chỉ nhận ĐÚNG một chuỗi JSON.** Đo trên máy: `putLoginInfo(k, v)` →
   `InternalError: Can't find method BookSource.putLoginInfo(string,string)`; `putLoginInfo(HashMap)` **không ném lỗi
   nhưng để lại bản đồ rỗng**; `putLoginInfo(JSON.stringify({server:…, lang:…}))` thì chạy và **sống qua lần mở sau**.
   Hệ quả: cú gọi đó **thay cả bản đồ**, nên muốn giữ khoá cũ phải dựng lại đủ trong cùng một JSON.
7. **`getLoginInfoMap()` trả bản copy.** `m.put('lang','x')` không ném lỗi nhưng đọc lại vẫn `null` — muốn ghi thì
   phải qua luật 6. Giá trị của ô nhập và `select` thì **app tự lưu** khi người dùng bấm nút mặc định của màn hình
   (đo: map có `server`, rồi có `lang`), nên JS chỉ cần ghi thêm khi muốn lưu tức thì.
8. **`java.put(k, v)` / `java.get(k)` một tham số là ô nhớ tạm của lượt phân tích**, không phải HTTP
   (`java.get('http://…' )` trả chuỗi rỗng — xác nhận bằng số đo 09-12: `len=0`, t=2 ms, **không ném lỗi** dù URL
   là trang 404, tức không thể dùng nó để "thăm" một site) và **không sống qua hai lượt**: viết trong rule rồi chạy lại lượt sau đọc
   ra `''`. Muốn tuỳ chọn của người dùng còn nguyên thì dùng `loginInfoMap` (luật 6). Cũng nhớ `removeLoginInfo()`
   **không có overload một tham số** — nó xoá sạch map, nên sau khi "Đăng xuất" phải ghi lại `{server, lang}`.
9. **`style` của mục `loginUi` được áp thật, nhưng hai mục `layout_flexBasisPercent: 0.5` không bao giờ chung một
   hàng.** Màn đăng nhập là `FlexboxLayout` (`row` + `wrap`, `padding=3dp`, divider `middle` 8dp) và mỗi mục nút có
   `layout_margin=3dp`; Flexbox cắt hàng theo basis + margin **trước** khi grow/shrink nên `0.5 + 0.5` + margin +
   divider luôn tràn. Muốn song song: bỏ basis, đặt `layout_flexGrow: 1` để hàng dựng theo bề rộng nội dung; muốn
   trọn hàng thì `layout_flexBasisPercent: 1` + `layout_wrapBefore: true` (đứng một mình nên `flexShrink: 1` co lại
   vừa khít). Số đo + suy luận: `docs/legado/books.md`, `experience.md` §31.
10. **Cookie jar của app lưu theo HOST và rule không có cách nào xoá một cookie.** Đo 08-12 trên `sangtacviet`, khi
    jar đã nhiễm `transmode=chinese`: (a) `java.clearCookie` không tồn tại; (b) đặt
    `document.cookie='transmode=;path=/;max-age=0'` trong `java.evalWebView` xong đọc lại `java.getCookie(mien)` thì
    **vẫn nguyên** — `java.getCookie` đọc cookie jar của app, còn `document.cookie` là kho của WebView: hai chỗ khác
    nhau (bằng chứng ngược: WebView có `PHPSESSID`/`_ac` nhưng **không** có `transmode` mà jar thì có); (c) tự gửi
    header `Cookie: … transmode=;` thì **thua**, vì app nối cookie của jar vào **sau** header nên server thấy giá trị
    của jar cuối cùng (đo: tỉ lệ chữ Hán 79% giữ nguyên). Thứ duy nhất rule vặn được là **đổi host**: mirror khác có
    jar riêng, trống (cùng chương: mirror `cjk=0`, trục nhiễm `cjk=79-82`).
11. **Muốn một site thành hai nguồn độc lập thì chỉ cần hai `bookSourceUrl` khác nhau**, kể cả khi cái thứ hai chỉ
    thêm một vạch đường dẫn (`http://14.225.254.182` và `…/zh`). `bookSourceUrl` là khoá của nguồn trong DB nên
    Legado coi là hai nguồn thật: `loginInfoMap`, `variable`, cookie-tag và kệ sách tách hẳn, còn cookie jar **vẫn
    chung** vì cùng host — tức người dùng không phải đăng nhập lại. Điều kiện: mọi URL trong rule phải là tuyệt đối
    (hoặc tự dựng từ `loginInfoMap`), vì `bookSourceUrl` không còn là gốc để phân giải tương đối nữa.

12. **Không dùng lại selector của danh sách ở `ruleBookInfo`.** Trang chi tiết của `m.baiduo.net` (đo 14-12) cũng chứa
    đúng bộ lớp `rbm-cardbook` / `rbm-line` cho khối "truyện liên quan", nên `coverUrl` copy nguyên từ Khám phá trả ảnh
    của cuốn khác (đo: id `3177` trong khi sách đang mở là `134639`). Ở tầng Info phải neo vào `meta[property='og:url']`
    rồi suy tiếp (đo lại ra `134639.jpg`, khớp trên hai sách khác nhau).

**Chức năng có thật trong `java` / `source` (đo `typeof` trên máy, 08-12):**
`java`: `ajax, get, post, put, getCookie, log, toast, longToast, notify, readFile, startBrowser,
getVerificationCode, …`. **Không có**: `clearCookie`, `refreshExplore`, `refreshContent`, `refreshBookInfo`,
`copyToClip`, `getResponseHeader`. `source`: `getLoginInfoMap, getLoginInfo, putLoginInfo, removeLoginInfo,
removeLoginHeader, putLoginHeader, getVariable, getBookSourceUrl`. Gọi hàm không tồn tại trong `try/catch` thì
**im lặng chết** — đừng dựa vào đó để "làm mới màn hình", hãy bảo người dùng tải lại.

**Captcha là cửa thật, và khi nó chắn thì bỏ luôn form tài khoản:** site có form đăng nhập nhưng server trả `captcha` **trước khi**
kiểm mật khẩu (đo **hai lần** trên máy thật với đúng credential người dùng lưu trong form, thêm sandbox, cả hai miền
của `sangtacviet`) thì đường đăng nhập thuần HTTP từ form là không dùng được. Khuôn đúng (người dùng `sangtacviet` chốt sau khi xem số đo): **đừng giữ ô tài
khoản / mật khẩu làm ngỏ vào** — màn hình đăng nhập chỉ cần nút "Mở web để đăng nhập" gọi
`java.startBrowser(mien + '/')`, nút "Kiểm tra đăng nhập" đọc trang cá nhân, còn `login()` (nút mặc định của màn
hình) **chỉ kiểm tra phiên rồi báo, không tự mở web**: mở WebView hộ người dùng là đẩy họ thẳng vào màn captcha mà
họ không gọi. Đo 08-12: `POST /index.php` thân `ajax=login&ngmar=lgin&username=&psw=` kèm
`Content-Type: application/x-www-form-urlencoded` trả body đúng **7** ký tự `captcha` — server đòi token trước khi
chạm mật khẩu. Không có đường nhúng nguyên widget
captcha vào màn form: thứ `loginUrl` với tới chỉ là `java.startBrowser` (cửa sổ trình duyệt riêng) và `java.evalWebView`
(WebView ẩn, `loadDataWithBaseURL` trang trắng, timeout 10 s), mà reCAPTCHA / Turnstile thì cần người thật bấm trong
trang thật. Cũng không viết script tự giải ô xác minh — xem `references/11` §D.

**Nút "Đăng xuất" chỉ đăng xuất thật khi tìm ra endpoint của site.** `java.clearCookie` không tồn tại trong fork này,
nên `source.removeLoginInfo()` chỉ sạch phần form, còn phiên trong cookie jar vẫn sống — mọi trạng thái dựa vào cookie
(như chip Khám phá của `sangtacviet`) vẫn báo "đã đăng nhập". Của `sangtacviet` là `POST <mien>/index.php` thân
`ajax=logout` (đo từ sandbox: trả đúng `success`, cả GET lẫn POST, cả khi không có phiên); gọi xong thì trang cá nhân
mất `id="dsname"` nên trạng thái quay về chưa đăng nhập. Cách tìm cho nguồn khác: đọc JS trang chủ lấy chuỗi body,
hoặc thử thẳng `?ajax=logout` rồi xem response. Mẹo đọc thêm: sau đăng xuất, jar còn nguyên bộ cookie
`PHPSESSID=deleted` / `access=deleted`, và site kiểu PHP cũ trả **`200` với `Content-Length: 0`** cho trang cá nhân
— `java.ajax` cho chuỗi rỗng chứ không ném lỗi, nên luật hiển thị phải là "không đọc được trạng thái = chưa đăng
nhập".

Số đo và ca hỏng thật: `experience.md` §30 (`alicesw.com`), §31 (`sangtacviet` — form, captcha, logout, chip).

12. **Muốn byte thô trong rule thì chỉ okhttp3 sống.** Đo 14-12 trên `sysu.hawtpmjpx.cc` với một ảnh 20 656 B:
    `java.get(u, h, 20000)` trả `org.jsoup.helper.HttpConnection$Response` nhưng `typeof r.byteBody` là **undefined**
    (bản Jsoup app mang không hở API byte), còn `String(r.body())` thì Jsoup đã giải mã sang ký tự nên mất byte gốc;
    `new Packages.java.net.URL(u).openConnection()` gọi được (`getResponseCode()` **200**, `getContentLength()`
    **20 656**) nhưng không dựng được mảng đệm vì `Packages.java.lang.reflect.Array.newInstance` ném
    `TypeError: Cannot call property newInstance in object [JavaPackage java.lang.reflect.Array]. It is not a
    function, it is "object"`; duy nhất `new Packages.okhttp3.OkHttpClient.Builder()…build().newCall(req).execute()
    .body().bytes()` trả đủ byte, rồi `Packages.javax.crypto.Cipher` + `Packages.android.util.Base64.encodeToString(p, 2)`
    là đóng được `data:` URI. Lưu ý kiểu Rhino: chuỗi JS dùng `.length` chứ **không** có `.length()` — gọi nhầm là
    `TypeError` làm chết cả rule ngay dòng log. Số đo: 39/50/69 ms cho một ảnh (min/avg/max), 18 ảnh một tab **900 ms**.
