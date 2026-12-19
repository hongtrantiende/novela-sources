# 05 — Khám phá, tìm kiếm, phân trang

## A. `exploreUrl`: dùng mảng JSON, đừng dùng chuỗi

Fork này **chuẩn hoá `&&` và xuống dòng thành khoảng trắng** ⇒ chuỗi `Tên::URL&&Tên2::URL2` rất dễ **dính thành một tab**.
Khuôn an toàn (Feixingwen: **15** phần tử = 3 tiêu đề nhóm + 12 tab):

```json
[
  {"title":"Xep hang","url":"","style":{"layout_wrapBefore":true,"layout_flexBasisPercent":1}},
  {"title":"Moi nhat","url":"https://site/rank/0/{{page}}.html"},
  {"title":"Hoan thanh","url":"https://site/category/finish/12/{{page}}.html"}
]
```

- **Thanh ngang phân nhóm** = mục tiêu đề có `style.layout_wrapBefore = true` + `layout_flexBasisPercent = 1`.
  **KHÔNG** dùng `type:"text"` — kiểu đó render thành ô nhập.
- Mục tiêu đề có `url` rỗng: không phải tab, chỉ để ngắt hàng.
- Kiểm tra số đo: mỗi tab phải ra **đúng số thẻ như HTML** (Feixingwen **16** thẻ/tab = 3 `div.book_list_img li`
  + 13 `div.CGsectionTwo-right-content-unit`; 12/12 tab = **192** thẻ, ~6 s).
- **Site (hoặc app) không có route thể loại / bảng xếp hạng** thì tab vẫn dựng được: cho mỗi tab **gọi lại chính
  đường tìm kiếm** với một từ khoá cố định, `ruleExplore` chép nguyên `ruleSearch`. Đo `novel-sound` 12-12: vòng đầu
  tưởng app không có route thể loại nên chỉ đặt **24** từ khoá tự nghĩ; dò lại toàn bộ `api v1` mở trên cổng loopback
  thì tìm thấy `GET /api/v1/category` (**83 708 B**, `data = down_category + rule`, **194** thể loại, mỗi mục có
  `id/name/dim/tag`, `rule.dim` chia **4** nhóm chủ đề / vai trò / tình tiết, `rule.tab` chia nam-nữ), nên dựng lại
  thành **197** tab + **5** hàng nhóm = **202** phần tử, **194/194** tên thể loại đều trả **10** sách (**1 940** sách,
  0 tab rỗng), payload chỉ ~16 KB/tab. Route `recommend/homepage` vẫn bị loại: **655 929 / 447 352 / 314 299 B** cho
  mỗi **16** sách và không có `next_offset` ở mức `data`.
- **Đừng tin "không có route" khi chưa liệt kê hết cổng**: ở đây đúng là không có `/api/v1/rank`,
  `/api/v1/categories`, `/api/v1/books/category` (đều **404**), nhưng `/api/v1/category` thì có, và router khớp theo
  **tiền tố** nên `/api/v1/category/books?...` vẫn trả lại đúng cây thể loại - nghĩa là thử một đường rồi kết luận sẽ
  bỏ sót. Tab kiểu từ khoá **phải** có cả hai số: số sách mỗi tab và phép so sánh trang 1 với trang 2.

## B. Phân trang

- Trang search/explore: `{{page}}` trong URL; trang mục lục: `ruleToc.nextTocUrl`.
- URL API dùng offset thì viết thẳng biểu thức trong ngoặc kép nhọn: `?offset={{ (page - 1) * 10 }}`. Bộ phân
  tích URL chạy cho **cả `searchUrl` lẫn `exploreUrl`** — chứng minh trên máy 12-12 (`novel-sound`): debug một tab
  explore, log in ra `...&offset=0`, tức biểu thức được tính chứ không bị gửi nguyên văn.
- `nextTocUrl` nên **tự giới hạn**: chỉ sinh từ trang 1 (đo: trên trang 1 ra `/catalog/2.html`, trên trang 2 trả `""`)
  để app không tải lặp vô hạn.
- Site có tổng số trang in trong HTML thì parse con số đó rồi sinh danh sách URL, nối bằng `\n` (một chuỗi).
- Tab **không phân trang** (danh sách ngắn): đừng nhét `{{page}}` — sẽ request trang 2 trống và app báo nguồn chết (§15).
- **Phải đo `?page=2` trên chính trang HTML trước khi viết tab.** Site Next.js render SSR nhưng bộ lọc
  `?page` có thể nằm ở tầng client: gửi trang 2 vẫn trả **cùng tập** `bookUrl` với trang 1 (`truyendich.me`
  11-12, cả `/danh-sach/*` lẫn `/the-loai/*`). Harness offline không bắt được ca này vì fixture chỉ có trang 1.
  Cách tìm đường thật: grep chunk JS của trang (`app/the-loai/[slug]/page-*.js`) lấy `baseURL`/`fetch` →
  `/api/lists/...?page=&size=`, `/api/categories/<slug>?page=&size=`. Tab trỏ vào API, rule explore đổi sang JSON.
- Một site có thể dùng **hai họ markup khác nhau** cho hai loại danh sách. `m.baiduo.net` (đo 14-12) đặt thẻ sách thể
  loại trong `li.rbm-booklist__item` nhưng đặt bảng xếp hạng trong `li.rbm-lines__item`; Jsoup nhận bộ chọn gộp dấu
  phẩy `li.rbm-booklist__item, li.rbm-lines__item`, nên một bộ rule chạy cho cả ba tab: **50 / 31 / 100** sách.
- Phân trang **theo đường dẫn** mà trang đầu không mang số thì viết biểu thức nội tuyến trong `exploreUrl`:
  `https://m.baiduo.net/kind-ls{{page>1?'-p'+page:''}}/` (đo `/kind-ls-p2/` 200 / 88 446 B, 50 thẻ khác tập trang 1;
  `?page=2` và `?p=2` trả **cùng tập id** nên bị loại).
- **Trang 1 không có số trong đường dẫn** (`/x/` nhưng `/x/2/` tồn tại, còn `/x/1/` **404**) thì ĐỪNG bỏ tab phân
  trang: `exploreUrl` được app chạy như **JS nội tuyến**, viết `BASE + {{page==1?'':page+'/'}}` là đủ. Chứng minh
  trên máy 14-12 (`sysu.hawtpmjpx.cc`): đưa nguyên văn URL còn khối `{{...}}` vào debug Khám phá, log in ra
  `https://sysu.hawtpmjpx.cc/duanju/` (đã đánh giá, không gửi nguyên khối) và tab trả **17** sách. Cũng đo trên
  chính site đó: `?page=2` và `?p=2` đều bị bỏ qua (**cùng tập id** với trang 1), nên đường dẫn là lối duy nhất.
  Bộ đếm `{{page}}` trong kiểm kê chỉ tính literal `{{page}}`, nên những tab dùng biểu thức thế này KHÔNG hiện lên
  ở con số đó - phải ghi riêng số tab phân trang.

## C. `searchUrl` và `checkKeyWord`

- `checkKeyWord` là từ khoá app dùng khi bấm nút test / kiểm tra nguồn. **Đo** từ khoá ra nhiều thẻ nhất trên HTML thật
  rồi mới chọn: Feixingwen `alpha` = **18** thẻ, tên tác giả `dodo77` = **2** thẻ (site đẩy sách tác giả sang khối khác).
- Từ khoá tiếng Việt / không ASCII: cân nhắc `{{key}}` tự encode; nếu site dùng bảng mã riêng thì encode tay trong
  `@js:` hoặc đặt `charset`.
- **Từ khoá bắt buộc là chữ Hán** (api chỉ nhận tiếng Trung) thì `exploreUrl` vẫn ghi được mà không phạm luật chữ
  cấm của repo: lưu từ khoá ở dạng **percent-code** ngay trong URL (`query=%E7%8E%84%E5%B9%BB`), file nguồn giữ
  **0** byte ngoài ASCII; đổi lại nhãn tab thì viết tiếng Việt có dấu. Cũng đo luôn: `POST /saveBookSource`
  **giữ nguyên** dấu tiếng Việt trong nhãn tab (khác `bookSourceName` chữ Hán của `twkan` bị thay bằng nhãn suy từ
  domain), nên bảng tab dịch được mà không sợ DB viết lại.
- Nhiều endpoint: `searchUrl` có thể nối bằng `&&`.

## D. Rule explore/search cần gì

Tám trường chuẩn: `bookList`, `name`, `bookUrl`, `author`, `kind`, `intro`, `coverUrl`, `lastChapter`.
Quy ước của ta: `ruleExplore` **7 khoá** (không `lastChapter`), `ruleSearch` **8 khoá + checkKeyWord** — giữ nhất quán
giữa các nguồn để cùng một harness đo được hết.

## E. Ảnh bìa trong danh sách

- Đọc attribute lạ bằng `@_src` (Jsoup `attr()`), không phải `@src`.
- Nếu site trả ảnh đệm chung: chặn đúng URL đó để app tự vẽ bìa mặc định (`##^https://<cdn>/book-image\.jpg$##`).
- Muốn bìa nét hơn: đổi path ảnh (ca macthu `/covers-nho/240/` → `/480/`) **bắt buộc** chuyển `coverUrl` sang `@js:`
  vì chuỗi rule thuần không thay được một phần của URL — việc này vẫn còn treo.

- Nếu **CDN ảnh trả ciphertext** (200 nhưng `binary/octet-stream`, magic sai hết) thì không có cách nào qua selector:
  `coverUrl` phải là `<js>` tự tải byte thô bằng okhttp3, giải AES rồi trả `data:` URI, cache theo đường dẫn không
  tham số — khuôn và số đo ở 04 Lớp 8. Đo trên máy `languoduanju` 14-12: 17 thẻ một tab hết **900–1 142 ms** lạnh,
  **0,40 s** khi cache nóng, và **app nhận `data:image/webp;base64,…`** trong `coverUrl` của Khám phá lẫn Tìm kiếm.
