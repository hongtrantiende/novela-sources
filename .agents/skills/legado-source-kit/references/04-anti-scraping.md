# 04 — Chống thu thập: bảy lớp đã gặp và cách vượt (kèm số đo)

## Lớp 1 — Xáo trộn dữ liệu ngay trong HTML (case Feixingwen, 05-12)

Mục lục **bị trộn thứ tự**, `href` là mồi trỏ ngược về trang sách; dữ liệu thật nằm trong attribute:
`số thứ tự = data-coeb8b84`, `tên chương = data-co4a3ecd`, `đường dẫn thật (base64) = data-co4cb913`.
Chính script của site gọi `sort(parseInt(coeb8b84))`.

Cách vượt: `ruleToc.chapterList = @js:` — tách khối theo marker `BCsectionTwo-top-chapter`, đọc ba attribute,
`java.base64Decode`, sắp theo số, nối `host` từ `baseUrl`, trả **`Packages.java.util.ArrayList`** chứa chuỗi HTML
`<a href="...">tên</a>`. Đo: trang 1 = **100** mục, trang 2 = **47** mục.
Khuôn sẵn: [templates/snippets/js-toc-shuffled.js](../../../../templates/snippets/js-toc-shuffled.js).

## Lớp 2 — Nội dung bị mã hoá (case Feixingwen)

HTML trang chương chỉ có ~**640–674** ký tự trần rồi tới ~14 đoạn mồi "Loading"; toàn bộ văn bản nằm trong blob
`d(base64, hex32)` mà site giải bằng CryptoJS. Khoá: `md5 = MD5(hex32)`, **16 ký tự đầu = IV**, **16 ký tự sau = key**,
`AES/CBC/PKCS5Padding`.

Cách vượt: giải **ngay trong `@js:`** bằng JDK (`Packages.javax.crypto.Cipher` + `Packages.android.util.Base64` +
`Packages.java.security.MessageDigest`) — **không WebView**. Đo: chương 444005078278214 ra **4 130 B HTML / 3 850 ký tự thô
→ 2 674 sau lọc**; chương 444005078822983 ra **3 568 B / 3 057 ký tự**.
Khuôn sẵn: [templates/snippets/js-content-aes.js](../../../../templates/snippets/js-content-aes.js).

## Lớp 3 — Watermark nằm **sau** lớp giải mã (chính ca này làm lộ bug chậm nhất)

Watermark là ký tự chiều rộng 0, gắn **theo chương** chứ không theo truyện: blob chương 444005078278214 chứa
**192** lượt ở **dạng entity** (`&#8204;` — 7 ký tự ASCII cho một ký tự vô hình), blob chương khác = **0** lượt.
Vì `content` trả HTML đã qua `@js:` nên **`##` của rule không với tới**.

Cách vượt: một hàm `cl()` viết ngay trong `@js:`, quét **cả entity lẫn ký tự thật**, và gọi ở **mọi nhánh `return`**
(kể cả nhánh fallback). Đo lại: **0** ký tự vô hình, **0** entity.

## Lớp 4 — Site chặn thẳng máy chủ thu thập

Phân loại theo dấu hiệu đo được (status, header, thời gian bắt tay TLS) và đường xử lý hợp lệ: xem
[references/11-hard-sites.md](11-hard-sites.md). Riêng lớp captcha/khoá VIP: mục D của file đó.

| Case | Triệu chứng | Cách xử lý đã đo |
|---|---|---|
| `sto9.com` (26-11) | Cloudflare, sandbox nhận 403/503 | đổi UA + `enabledCookieJar` + `concurrentRate`; 4 lỗi chỉ máy thật mới lộ |
| `docln.net` (04-12) | điện thoại **bắt tay TLS không xong** với domain cũ | đổi sang `docln.sbs` — nguồn chạy, không đổi rule |
| `docln.net` (trước đó) | sandbox bị chặn **tuyệt đối** | biến **điện thoại thành proxy fetch**, moi HTML từ ngoại lệ Rhino (§14 experience) |
| `truyenfull.live` (26-11) | bìa danh sách mờ | fan-out có kiểm soát + memo theo URL (§11) |
| Ảnh đệm | cùng một URL bìa chung cho mọi sách | chặn bằng cặp `##`: đo `area52.mitecdn.com/book-image.jpg` = **1 291 B** so với bìa thật **42 809 B** |

## Lớp 5 — Template lẫn lộn và meta không ổn định

Feixingwen có **hai** template trang sách: `og:novel:*` chỉ xuất hiện ở **3/8** truyện (8 thẻ), **5/8** = 0 thẻ.
Quy trình bắt buộc: **`curl` ≥ 8 trang sách, đếm `meta[property^="og:novel:"]` từng trang** rồi mới chốt `ruleBookInfo`;
khối CSS chung (`div.BGsectionOne-top-right` với `p.title` / `p.author span a` / `p.category a[href^="/category/"]` /
`p.newestChapter span a`, `p.BGsectionTwo-bottom`, `div.BGsectionOne-top-left img@_src`) làm nhánh đầu, meta để sau `||`.

## Lớp 6 — Thẻ chết của chính site

`TocEmptyException` **không chắc** do rule: `curl /book/<id>/` và `curl /book/<id>/catalog/` — cả hai **404** ⇒ thẻ chết.
Đo: `108335933136965` chết, **8/8** thẻ khác cùng tab còn `/catalog/`. Kết luận: **không thêm fallback**, ghi rõ vào
`bookSourceComment`.

## Lớp 7 — JS nặng/obfuscate (case Sáng Tác Việt)

`chapterkey` tính bằng script obfuscate, Rhino quá chậm ⇒ dùng cầu nối **`java.evalWebView(url, js)`** (WebView Chromium
thật). HTTP vẫn làm bằng `java.get`/`java.post` (**không CORS**, gọi được cả host khác origin; hai tầng đệm sau
Jsoup vẫn soi ra cả `org.jsoup.*` lẫn `java.net.SocketTimeoutException`, nên đừng chắc là một engine duy nhất —
và nhớ `java.get` chỉ gọi HTTP từ **hai** tham số, xem 03 §H mục 5); chỉ đẩy phần `eval` sang WebView.
Đây là ngoại lệ **có chủ đích**, không phải mặc định — xem 01 §E để biết khi nào WebView **không** giúp.

## Lớp 8 — Ảnh bìa bị CDN mã hoá bằng khoá tĩnh (case Lan Guo Duanju `sysu.hawtpmjpx.cc`, 14-12-2026)

Dấu hiệu nhận: ảnh trả **HTTP 200** nhưng `Content-Type: binary/octet-stream` và magic byte đầu không phải
`RIFF`/`FFD8FF`/`89504E47` (ca này là `fa749cc2`), nên Glide/Coil vẽ ra ô trống. Site không hề hỏng — nó tự giải mã
trong trình duyệt bằng worker riêng (`static/web/js/plugins/crypto-worker.js`, **194 317 B**), key `f5d965df75336270`
và iv `97b60394abc2fbe1` chép nguyên văn trong worker, AES-128-CBC. `auth_key` chỉ là chữ ký trang trí: key hết hạn
vẫn trả **200** với đúng từng byte.

Trước khi viết rule, phải loại khả năng "có biến thể plaintext": bốn phép thử **bỏ hẳn header**, **`Accept: image/*`**,
**thêm `Referer`**, **`Range: bytes=0-63`** (máy chủ trả **206**) cho ra **cùng một ciphertext** ⇒ không đường nào khác.
Chính video mới là thứ không bị mã hoá (`videoSrc` trên host khác trả `#EXTM3U` rõ), nên triệu chứng dễ bị đọc nhầm
thành "nguồn chỉ có danh sách mà không có bìa".

Khuôn sửa: `coverUrl` = selector lấy URL + `<js>` gọi hàm `L()` — `Packages.okhttp3.OkHttpClient` đọc `body().bytes()`
(**Jsoup không có `byteBody` trên máy**, xem 03 §H mục 12), `Packages.javax.crypto.Cipher` `AES/CBC/PKCS5Padding`,
xét magic để chọn `image/webp` / `image/jpeg` / `image/png`, đóng `data:` URI bằng
`Packages.android.util.Base64.encodeToString(p, 2)`, và `cache.put` theo **đường dẫn không tham số** trong 86 400 s.
Nếu bytes không ra ảnh thì **trả lại URL gốc**, để ngày site bỏ mã hoá nguồn tự chạy đúng.

Giá phải trả (đo trên máy, cache tắt để đo lạnh): mỗi thẻ một lời gọi tải + giải mã, tab `/gv/` 18 lời **900 ms** cho
**363 456 B** và **484 886** ký tự data URI; tab `/gv/tags/xiaoxianrou/` **1 142 ms**, **325 360 B**, **434 082** ký tự.
Cache nóng: 18 lời **0,40 s**. Số chi tiết và hai cái bẫy Rhino nằm ở `experience.md` §39.
