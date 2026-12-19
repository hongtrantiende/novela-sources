# 02 — Cú pháp rule, bản tra cứu nhanh

## A. Tiền tố kiểu (mode)

| Viết | Engine | Ghi chú |
|---|---|---|
| `@CSS:` (hoặc không ghi gì) | Jsoup selector | mặc định |
| `@XPath:` | XPath | chậm hơn CSS, dùng khi cần theo text |
| `@Json:` hoặc chuỗi bắt đầu `$` | JsonPath | cho API JSON |
| `@Regex:` hoặc chuỗi bắt đầu `:` | regex thô trên toàn văn | |
| `@Default:` | Jsoup default | |
| `@js:` | Rhino JS, **toàn bộ rule là JS** | binding: `result`, `src`, `baseUrl`, `java`, `Packages` |
| `<js>...</js>` | JS chèn giữa rule | dùng khi debug `java.log()` |
| `@put:` / `get('k')` | lưu / đọc biến trung gian | |

**Từ `.112` tiền tố được cắt riêng cho từng nhánh** (`AnalyzeByJSoup.normalizeCssBranch:147`, gọi ở `getCssResultList:136`
và `:186`) ⇒ `@CSS:a@title||@CSS:h3@text` chạy đúng cả hai nhánh, nhưng **chỉ cần viết một lần**: sau dấu `||` cứ để selector
trần, phần tử nối tiếp không cần lặp `@css:`. Nguồn cũ còn lặp thì vô hại, không phải sửa lại.

## B. Toán tử

| Toán tử | Nghĩa | Đo / ràng buộc |
|---|---|---|
| `\|\|` | dự phòng, **nhánh đầu không rỗng thắng** | `break` ngay sau nhánh khớp (`AnalyzeByJSoup.getStringList`) |
| `&&` | nối bước / chọn lồng | |
| `%%` | (RuleAnalyzer hỗ trợ) | ít dùng, tránh nhầm |
| `##` | replaceAll regex | **chỉ MỘT cặp mỗi rule**; `size>3` → `replaceFirst` |
| `<` | giá trị mặc định khi rỗng | |
| `$` | JsonPath | |
| `{{ ... }}` | JS nội tuyến | |

**Khuôn `##` chuẩn cho "chắn nhiều thứ một lúc"** (đã đo trên máy, Feixingwen):

```
@css:div.BGsectionOne-top-right p.newestChapter span a@text||meta[property="og:novel:lastest_chapter_name"]@content##(?:^<prefix-rac>\s\S*\s)|(?:&#820[4-7];|&#x200[b-fB-F];|&zwnj;|&zwj;|&lrm;|&rlm;|[\\u200b-\\u200f\\u2060-\\u2064\ufeff])##
```

- Một cặp `##`, bên trong là phép tuyển `(?:A)|(?:B)`.
- Watermark viết **cả hai dạng**: entity (`&#8204;`, `&#x200b;`, `&zwnj;`...) và ký tự thật qua escape `\uXXXX`
  — Java `Pattern` hiểu `\uXXXX`, file vẫn thuần ASCII.
- Muốn thế chuỗi chứ không xoá: `##pattern##chuoi-thay##`.

## C. JS nội tuyến — quy tắc sống còn

- Luôn `String(x)` trước khi nối chuỗi; Rhino trả `ConsString` → `ClassCastException` khi đưa vào hàm `java.*`.
- **Header map là chỗ ConsString nổ đắt nhất.** Giá trị header nối bằng `+` đưa vào `java.get(u, h)` sẽ bị ném
  ngay lúc app nhét vào `Map<String,String>` của Jsoup. Nếu cú gọi nằm trong `try/catch` của một chuỗi rơi thì
  **cả nhánh chết im lặng** — UI chỉ báo "nội dung rỗng", không có dấu vết JS (đo trên máy, `truyendich` 11-12:
  bản convert có 12 392 ký tự nhưng app trả rỗng). Hai luật kèm: bọc `String()` **từng giá trị** trong object
  header, và `java.log('catch ' + String(e))` trong **mọi** `catch` để lần sau đọc ra ngay.
- `chapterList` **phải** trả `Packages.java.util.ArrayList`.
- escaping trong JSON: `\\/` cho dấu `/` trong regex, `'` trong chuỗi JS → `\'` — nên sinh file bằng
  Python `json.dump` (như `/tmp/gen_fxw.py`) thay vì sửa tay.
- Check danh sách API có thật: chỉ dùng `java.*` có trong `JsExtensions.kt` (`get`, `post`, `md5Encode`,
  `base64Decode`, `evalWebView`, `log`, `put`, `get`, `cancel`, `toast`...), thứ khác phải qua `Packages.*`.
- Từ `.112` có thêm AES một bước: `java.aesEncrypt(data, key[, iv[, mode]])` và `java.aesDecrypt(...)`
  (`JsExtensions.kt:726-765`), mã ra Base64 một dòng. Khoá/iv là UTF-8, **nhưng** chuỗi đúng 16 hoặc 32 ký tự
  hex sẽ bị hiểu là hex; `iv` rỗng -> ECB, có `iv` -> CBC; lỗi thì trả về **chuỗi stack trace** chứ không ném —
  nên nếu kết quả chứa `Exception` là nguồn sai khoá, không phải mạng.
- Nhóm hàm AES cũ **tránh ra**: `java.aesEncodeToString` từ trước `.113` có thân gọi nhầm hàm *giải mã* nên chưa
  từng trả kết quả đúng (nay đã sửa, nhưng nó trả byte mã hoá đọc theo UTF-8 nên mo phạm ký tự), còn
  `java.aesDecodeToString` thì đòi chuỗi Base64. Muốn gọn một bước cứ dùng `java.aesEncrypt` / `java.aesDecrypt`.
- **Đo live 09-12 trên máy `.113`** bằng một nguồn probe tạm (đã xoá sau khi đo): `P` 19 ký tự có dấu,
  `K`/`IV` mỗi cái 16 ký tự, `AES/CBC/PKCS5Padding` —
  `aesEncodeToBase64String(P,K,T,IV)` trả `QZB/u60BZapGOPEmor3Dv3BwV0QJFENvqRkcFPTSBqc=`, **trùng khít** với
  ciphertext tính riêng bằng thư viện `cryptography` của Python ⇒ đường khoá/iv/transformation khớp nhau.
  `aesEncodeToString(P,K,T,IV)` trả **31** ký tự (`P` dài 19) và khác hẳn `P` — đúng hành vi mã hoá đã vá.
  Chiều ngược vẫn thông: `aesBase64DecodeToString(b64,K,T,IV)` dựng lại đúng `P`.
- **Bẫy Rhino khi kiểm tra kết quả crypto**: `hostObj === 'chuoi'` trả **false** kể cả khi nội dung giống hệt nhau
  (đo cùng lượt: `back === P` ra `false` nhưng so từng ký tự bằng `length` + `charAt` thì khớp).
  Muốn so trong rule phải bọc `String(x)` rồi so bằng `length`/`charAt`, hoặc dùng `.equals(...)`.

## D. URL và phân trang

- `searchUrl`: `{{key}}` từ khoá, `{{page}}` trang; nối nhiều URL bằng `&&` nếu site có nhiều endpoint.
- `exploreUrl`: `Nhãn::URL` (dạng chuỗi) **hoặc mảng JSON** `[{"title","url"}]` — fork này chuẩn hoá `&&`/xuống dòng
  thành khoảng trắng nên chuỗi dễ **dính thành 1 tab**; mảng JSON là chắc ăn.
- `{{bookUrl}}`, `{{bookName}}`, `{{key}}`, `{{page}}`, `<column>`, `{{chapterUrl}}`, `{{result}}` dùng được trong rule.
- URL tương đối app tự nối theo `baseUrl` của trang đang đọc — **trừ** `ruleToc.chapterUrl` (không bật `isUrl`).
