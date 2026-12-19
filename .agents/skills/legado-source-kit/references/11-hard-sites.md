# 11 — Site khó: phân loại đúng cái đang chặn, và chỗ dừng lại

File này trả lời câu "có skill cào web / vượt captcha không". Có hai phần: **công cụ bên ngoài thì nhiều**,
nhưng **cài vào nguồn Legado thì không**, và phần "vượt captcha" mình **cố ý không viết thành luật**. Số đo cụ thể ở dưới.

## A. Vì sao không nhập một "web scraping skill" rời vào folder này

Rule engine chạy **trên điện thoại**, chỉ có OkHttp + Jsoup + Rhino (`references/01`). Không có Python, không có Node,
không có Playwright. Mọi kho cào web bên ngoài đều là thư viện chạy trên máy tính nên **chỉ dùng ở bước khảo sát offline**,
không trở thành rule được. Đo ngày 05-12-2026 qua `api.github.com/repos/...`:

| Repo | Stars | Push lần cuối | Licence |
|---|---|---|---|
| `D4Vinci/Scrapling` | 108 085 | 04-12-2026 | BSD-3-Clause |
| `unclecode/crawl4ai` | 88 504 | 30-11-2026 | Apache-2.0 |
| `FlareSolverr/FlareSolverr` | 16 396 | 24-10-2026 | MIT |
| `VeNoMouS/cloudscraper` | 6 839 | 10-06-2025 (ngủ ~18 tháng) | MIT |

`search/repositories?q="web scraping" skill` = **1 057** repo. Tìm theo file skill + captcha thì **không đo được**:
API trả `Requires authentication` — ghi rõ là chưa đo, không ước con số.

## B. Thấy gì → đang gặp lớp nào → việc được làm

Bảng này chỉ liệt kê những ca **đã xảy ra thật** trong kho 22 file nguồn, mỗi ô đều có số đo.

| Dấu hiệu đo được | Lớp | Việc hợp lệ cần làm |
|---|---|---|
| `403`/`503` kèm header `cf-mitigated: challenge`, cả 6 path HTML (`docln.net`, 04-12) | Cloudflare ra trang thử thách JS | Đừng fetch từ sandbox. Dùng chính máy người dùng qua cầu nối (`references/06`), bật `enabledCookieJar` (`BookSource.kt:59`) + `header` (`:63`) |
| `InterruptedIOException: timeout` sau đúng **60,028 s**, gốc `SSLHandshakeException: connection closed` (`docln.net` trên máy, 05-12) | TLS chết giữa bắt tay | Đổi sang domain phản chiếu cùng nội dung: `docln.sbs` đo **0,649 s / 42 card**. Không sửa một rule nào |
| `Failed to connect to X/127.0.0.1:443` trong khi sandbox resolve ra IP thật | DNS trên máy bị đầu độc (app chặn quảng cáo / VPN / DNS riêng) | Đây là **cấu hình máy**, không phải lỗi rule — báo người dùng, đừng sửa selector |
| `200` nhưng thân trang rỗng | Trang chỉ là vỏ, dữ liệu ở API JSON | Moi API: `lcread` dùng JSONP + `,{"charset":"gbk"}`; `webtruyenchu` gọi thẳng endpoint Next.js; `talebed` lấy `GET /api/tags` (1 000 nhãn + `count`) |
| Chậm dần rồi lỗi sau N request | Chống tần suất | Đặt `concurrentRate` (`BookSource.kt:61`), giảm fan-out, cache theo URL (`references/04` Lớp 1) |
| Trang trả về là ô xác minh người | **CAPTCHA** | Xem §D. Không có đường rule nào cho lớp này |
| `403` **chỉ trên đường dẫn trang chương**, trong khi trang chủ / danh sách / mục lục / ảnh vẫn `200` (`m.baiduo.net`, 14-12) | Cloudflare đặt luật **theo path**, không chặn cả miền | Đừng đoán mirror: đếm sitemap và thử 15 kiểu URL (case này tất cả đều `404 0 B`). `@webJs:` trên máy **vẫn** nhận trang thử thách (đo `dom=43 895`, hai lượt cách nhau 1 phút) ⇒ không có đường tự động; chỉ đọc được chương khi WebView của người dùng đã vượt thử thách, nên nguồn đi theo §C2 (nút mở web trong màn Đăng nhập) và trả lời rõ khi chưa qua |
| Nội dung về đúng **117 byte** (`lcread` chương VIP) | Khoá nội dung theo tài khoản | Đây là **chính sách của site**, không phải bug rule. Nếu site có tài khoản thì dùng đường §C2 |

## C. Ba đường còn lại khi site chặn, theo thứ tự ưu tiên

1. **Endpoint chính thức của site**: `/feed`, `sitemap.xml`, API nội bộ mà chính web gọi. Ưu tiên số một vì nó
   không đổi khi site đổi nhà bảo vệ. Cả `talebed` (37 tab) và `lcread` (JSONP) đều sống nhờ đường này.
2. **Phiên của chính người dùng trên máy**: `loginUrl` (`BookSource.kt:65`) + `loginUi` (`:67`) + `loginCheckJs` (`:69`)
   để người dùng tự đăng nhập trong app, cookie giữ lại qua `enabledCookieJar`; biến theo người dùng thì dùng
   `{{key}}` và giải thích ở `variableComment` (`:75`).
3. **`java.evalWebView(url, js)`** — `JsExtensions.kt:111`: app tự render bằng WebView của nó, **timeout 10 s**
   và trang nạp dạng trắng nếu site cần tương tác. Dùng khi site render client-side, **không** dùng để né chặn.
   Riêng ảnh bìa bị mã hoá thì đã có `coverDecodeJs` (`:71`).

## D. Vùng mình cố ý không viết thành luật

Không viết rule hay script nào: giả chữ ký TLS/UA để trông như máy người thật, gọi dịch vụ bán token giải CAPTCHA,
hay tự động vượt qua ô xác minh mà site dựng để chặn máy thu thập.

Lý do thứ nhất là **thực dụng**, đúng kiểu các ràng buộc khác trong folder: nguồn sống bằng mẹo bảo vệ thì chết ngay
lần site đổi nhà cung cấp, và `lastUpdateTime` không cứu được — cả 22 file trong `.qoder/sources/` chạy được là nhờ
rule đọc HTML/API mà chính site mở. Lý do thứ hai là ranh giới: CAPTCHA và khoá VIP là cách site nói "không mở cho
máy thu thập"; gặp đúng lớp này thì **đổi nguồn**, kho 23 file tồn tại là để làm việc đó, và ghi lại một mục
`experience.md` theo khuôn §0 để lần sau khỏi mất công thử.

## E. Checklist 6 dòng khi gặp site khó

1. Ghi nguyên văn status + header + số byte body (đo, không nhớ mò).
2. Khớp vào bảng §B để gọi đúng tên lớp — dùng mã lỗi ở `references/07`.
3. `curl` **≥ 8** trang, đếm kết quả từng trang bằng Python (bs4), chạy `../../../../tools/devtools/harness_rule.py`.
4. Tìm endpoint chính thức (§C1) — thường nhanh hơn mọi mẹo.
5. Nếu **máy người dùng cũng bị chặn**: báo rõ, đừng đổ cho rule.
6. Nếu chặn là CAPTCHA/VIP: dừng theo §D, ghi `experience.md`, chọn nguồn khác.

## F. Vòng trong máy của một ứng dụng khác (loopback + mã năng lực)

Dấu hiệu nhận lớp này: repo là **ứng dụng** chứ không phải kho nguồn, nhưng tài liệu/`assets/config/*.json`
khai một dịch vụ HTTP binds `127.0.0.1:<cổng>` và mời "phần mềm đọc bên ngoài (ví dụ nguồn sách Legado)".
Ba sự thật phải đo trước khi viết rule (khuôn probe: `references/06` mục G):

- **Cổng có ai nghe không — ba chữ ký, đo 11-12 trên `novel-sound`:** refused sau **3–12 ms** = ứng dụng chưa
  chạy; **timeout** lúc ~4 520 ms (đặt 9 000) và ~20 047 ms (đặt 40 000) = ứng dụng đang chạy nhưng **bị Android
  đóng băng ở hậu cảnh** (socket còn mở, không accept, zero byte); 200 = ứng dụng ở **tiền canh**. Không có trạng
  thái "chặn khách lạ" như kết luận 05-12 đã ghi (đã bác bỏ, xem `experience.md` §33 và §36). Vì vậy luôn ghi rõ
  app nguồn đang ở tiền canh hay hậu cảnh vào bảng số đo, và vẫn phải có cổng đối chứng chết (`18999`, refused
  12 ms) trong cùng lượt.
- **Read route có cần chìa không:** đọc kỹ `DEVELOPMENT.md` của app — nhiều app chia **đường đọc mở cho mọi client
  vòng trong máy**, chỉ **đường ghi** mới cần mã năng lực mỗi lần khởi động (`DEVELOPMENT.md:721`,
  `api_service_page.dart:264-268,800,890` copy URL không kèm `/_session/`). Đừng suy từ comment trong client Rust
  (`api.dart:64-74`) rằng mọi đường đều phải mang mã. Kiểm chứng bằng một phép GET thật khi app ở tiền canh.
- **Nguồn loại này bao giờ cũng kèm điều kiện sống:** nó chỉ chạy khi ứng dụng kia còn chạy ở tiền canh. Ghi
  thẳng vào `bookSourceComment`, đừng để người dùng khác đoán; đây là lý do không đặt `checkKeyWord`.
- **Upstream có chữ ký thiết bị không:** thấy `argus`, `x-ss-stub`, `no device pool key provisioned` trong nhị
  phân, và đo thật trả `invalid client` / 401 sign / 200-rỗng thì **không có đường vòng** — chỉ đúng tiến trình
  của app đó trả được nội dung.

Cách xử lý đúng: giữ `bookSourceUrl` = cổng gốc làm **danh tính**, để trống phần năng lực, ghi điều kiện sống
vào `bookSourceComment` (nguồn "chờ"), và cài vào DB với `customOrder` riêng. Nguồn chết nhưng có số đo và điều
kiện sống vẫn hữu dụng hơn nguồn không tồn tại — nhưng tuyệt đối không ghi "đã kiểm chứng" khi năm mốc đều timeout.
