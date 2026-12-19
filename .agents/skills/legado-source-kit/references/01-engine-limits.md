# 01 — Trần của rule engine (đọc code Kotlin, không đoán)

Mọi thiết kế rule ở folder này đều suy ra từ 5 chỗ trong `app/src/main/java/io/legado/app/data/entities/rule/`
và `app/src/main/java/io/legado/app/model/analyzeRule/`. Đây là lý do một số cách viết "trông hợp lý" nhưng **chết im lặng**.

## A. Cách một chuỗi rule bị cắt

- `RuleAnalyzer.splitRule("&&", "||", "%%")` cắt theo toán tử nhưng **cân bằng `[]` và dấu nháy**.
  Hệ quả: `a[href^="/category/"]@text||meta[property="og:novel:category"]@content` an toàn — dấu `||` bên trong
  `[...]` không bị coi là toán tử. Nhưng chuỗi chứa `[` lẻ (selector viết sai) sẽ cắt loạn.
- `AnalyzeByJSoup.normalizeCssBranch` (`AnalyzeByJSoup.kt:147-156`) cắt tiền tố `@CSS:` **cho từng nhánh** sau khi
  `RuleAnalyzer` tách `||` / `&&`, đồng thời cắt cả dấu `@` còn sót của chuỗi nối tiếp; vòng lặp nhánh nằm ở
  `getElements:184-191`. **Từ bản `.112`**, `@CSS:a@title||@CSS:h3@text` chạy đúng cả hai nhánh (trước đó nhánh thứ hai
  mang nguyên `@css:` vào `element.select()` nên chỉ sinh `InvalidSelectorException`). Vẫn nên viết gọn
  `@CSS:a@title||h3@text`; cả hai cách engine đều chấp nhận, nguồn cũ viết lặp không cần sửa lại.
- `AnalyzeByJSoup.getStringList`: `if (sourceRule.isCss) { lastIndex = ruleStrX.lastIndexOf('@'); getResultLast(element.select(part0), part1) }`
  ⇒ với rule CSS, phần **`@` cuối cùng** tách selector khỏi tên thuộc tính; selector chứa `@` trong attribute value sẽ gãy.
  Đường tách đó nay nằm ở `getCssResultList:139-141`, và nhánh **không có** `@` đuôi thì engine lấy `text` mặc định
  (trước `.112` `substring(0, -1)` ném `StringIndexOutOfBoundsException`).
- `selectOrNull` (`:159-168`) bao mỗi lần `element.select()` bằng `runCatching`: selector sai chỉ làm mất **đúng nhánh**
  của nó và log **một lần cho mỗi tài liệu** `[CSS] Selector khong hop le: "..."` (bộ nhớ đệm tên selector đã log ở
  `:27`), các nhánh còn lại vẫn chạy. Không còn kiểu cả rule rỗng mà im lặng.
- `if (ruleAnalyzes.elementsType == "||") break` ngay sau nhánh không rỗng ⇒ **nhánh đầu tiên không rỗng thắng**,
  không có chuyện "gộp nhiều nhánh". Muốn fallback thật sự: đặt selector chắc chắn nhất lên **trước**.
- `AnalyzeRule.SourceRule.makeUpRule`: `rule.split("##")` → `[0]` rule, `[1]` regex, `[2]` thay thế; `size > 3` rơi vào
  `replaceFirst`. ⇒ **một rule chỉ có đúng MỘT cặp `##` dùng được làm replaceAll**; muốn chắn hai thứ
  (ví dụ nhãn rác + watermark) thì **gom vào CÙNG một cặp** bằng phép tuyển: `^(?:chan-rac)|(?:watermark)`.
- `AnalyzeRule.replaceRegex:491`: `compileRegexCache` → `result.replace(regex, replacement)` với `regex = pattern.toRegex()`.
  Java `Pattern` hỗ trợ `\uXXXX`, nên **viết ký tự vô hình dưới dạng escape là hợp lệ** và giữ file thuần ASCII.

## B. Kiểu dữ liệu mà `@js:` phải trả

| Chỗ gọi | Ép kiểu trong code | Phải trả | Nếu sai |
|---|---|---|---|
| `AnalyzeRule.getElements` (rule list, vd `chapterList`, `bookList`) | kết thúc bằng `it as List<Any>` | `new Packages.java.util.ArrayList()` rồi `.add(chuoiHTML)` | mảng JS thuần / chuỗi nối → **0 mục**, không exception |
| `AnalyzeRule.getString` (rule chuỗi) | segment **đầu tiên** mang `@js:` nhận **toàn văn HTML** làm `result`; binding `src` cũng chính là nội dung đó | chuỗi | chỉ cần `@js:` một bước, đừng `@html` rồi `@all` |
| `AnalyzeRule.getStringList` (`nextTocUrl`) | `if (result is String) result = result.split("\n")` | **một chuỗi** nối `\n` | trả List cũng chạy nhưng khó đoán thứ tự |
| URL chương | `model/webBook/BookChapterList.kt:238` gọi `getString(urlRule)` **không bật** `isUrl` | **URL tuyệt đối** | URL tương đối → chương rỗng |

**Giá trị lấy từ JSON khi vào `@js:` có thể là `java.util.List`, không phải chuỗi.** Khi rule nguồn là dạng JSON
(`$.status`) và engine đưa `result` vào `@js:`, một mảng JSON sang Rhino là **danh sách Java**: in ra `[ongoing]`,
`typeof` là `object` (đo trên máy, `truyendich` 11-12 — cùng item đó rule `intro` vẫn trả `string`). Mọi phép so
sánh chuỗi với nó sai im lặng. Viết `if (result && typeof result.size === 'function') x = String(result.get(0));`
rồi mới dùng; đừng tin `String(result)` cho mảng một phần tử.

**Item JSON cũng không phải chuỗi JSON.** Khi rule list là JSONPath (`$.data.ret_data[*]`) và rule con viết
`@js:JSON.parse(String(result)).book_id`, Rhino nhận **object Java** chứ không phải văn bản JSON: parse ném lỗi,
`try/catch` nuốt, rule trả rỗng — Legado lặng lẽ rơi về `baseUrl` nên `bookUrl` in ra chính URL tìm kiếm
(đo 11-12, `novel-sound`). Cách đúng là **nối rule**, để bước trích field dùng đường JSONPath đã chứng minh rồi
mới sang JS: `book_id@js:'<goc>/api/v1/books/' + String(result)`. JS chỉ làm mỗi việc nối chuỗi, không đụng tới
kiểu dữ liệu của item. Cùng khuôn cho `tocUrl`, `chapterUrl`, `updateTime`.

## C. Thuộc tính tuỳ biến

`AnalyzeByJSoup.getResultLast` (`AnalyzeByJSoup.kt:271`): mọi attribute tuỳ biến rơi vào nhánh `else` (`:312`)
rồi đi qua `element.attr(lastRule)` (`:314`)
⇒ đọc được `_src`, `content`, `href`, và cả `data-*`. Giá trị rỗng bị loại ở `:316`
(`if (url.isBlank() || textS.contains(url)) continue`, coi như không khớp).
Đo thật: `@css:div.BGsectionOne-top-left img@_src`, `@css:meta[property="og:image"]@content`.

## D. `lastChapter` và nhãn rác

`lastChapter` **không** bị mục lục ghi đè (không có dòng gán `lastChapter =` trong luồng Toc) ⇒ nếu rule bắt trúng
thẻ `<a>` chứa cả nhãn nút (bốn cụm chữ Trung Quốc in trên khối chương mới nhất) thì chuỗi rác đó **đi thẳng vào UI**. Phải chắn bằng
nhánh `^(?:...)` trong cặp `##` duy nhất.

## E. Giới hạn JS: tại sao không dùng WebView

- `JsExtensions` **không có** md5/AES ⇒ phải gọi thẳng JDK qua `Packages.*`:
  `Packages.java.security.MessageDigest`, `Packages.javax.crypto.Cipher`, `Packages.android.util.Base64`.
- `java.evalWebView(url, js)` → `BackstageWebView` `loadDataWithBaseURL(url, html = <empty>)`: nạp **trang trắng**,
  script nội bộ của site không chạy ⇒ không với tới `CryptoJS` của site.
- `Mode.WebJs` (`@webJs:`) nạp đủ body và chạy script site nhưng **timeout 10 s** và vẫn phải viết JS ngoài.
- Đo 14-12 trên `m.baiduo.net`: `ruleContent.content` bắt đầu `@webJs:` **có** chạy trong WebView thật của app và
  trả chuỗi thẳng vào `Nội dung` - bốn chương đo được hoàn tất sau **1,56 s / 2,39 s / 2,82 s**, **không** chạm trần
  10 s, **không** exception. Cùng một rule vì thế vừa lấy chữ vừa báo được trạng thái ("trang đang bị chặn").
- `baseUrl` khi rule `@js:` chạy ở tầng `ruleBookInfo` là **URL sách** (đo `len=34`), còn `result` là **toàn văn HTML**
  (đo `20 202` ký tự) ⇒ muốn suy đường dẫn theo id của chính cuốn đang mở thì đọc `baseUrl`, đừng đọc `result`.
- Khối `<js>` **không** cho phép `return` ở cấp ngoài cùng: Rhino ném `EvaluatorException: invalid return
  (<Unknown Source>#6)`, biểu hiện ra log là bước mục lục chết dù `chapterList` đã đúng. Dùng
  `@js:(function(){…})()` thay cho khuôn `<js>… return …</js>`.
- Rhino **không** có `Array.prototype.flat`, `String.prototype.matchAll` hạn chế; `new Packages...getInstance(...)` là
  lỗi điển hình (static factory không dùng `new`). Quên unescape `\/` trong base64 là lỗi kinh điển thứ hai.

## F. Harness offline mô phỏng đúng engine (dùng trước khi chạm máy)

- Python + bs4 tái hiện: `splitRule` ngoài `[...]`, `getResultLast` (attr), `makeUpRule` (một cặp `##`, `replaceFirst`
  khi size > 3). Khuôn: `.qoder/skills/legado-source-kit/templates/harness_rule.py` (lấy từ `/tmp/verify_info.py`).
- Node + shim `Packages.*` để chạy nguyên chuỗi `@js:` trích từ JSON, không viết lại tay.
- **Harness không thay được máy thật**: nó đã bỏ sót watermark dạng entity và ca hai template. Luôn chạy đủ 5 mốc.
- Hop dong CSS da khoa bang unit test: `app/src/test/java/io/legado/app/model/analyzeRule/AnalyzeByJSoupCssBranchTest.kt`
  (11 case, chay `./gradlew :app:testAppComicDebugUnitTest --tests "*AnalyzeByJSoupCssBranchTest"`).
