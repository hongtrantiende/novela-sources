# 09 — Kho nguồn Legado: **31** book source + **2** RSS source (đo thật 05-12-2026, audio + video 06-12, sắp xếp khi tìm kiếm + khám phá `twkan` 07-12, Việt hoá `alicesw-com` + form đăng nhập `sangtacviet` 08-12, tách `sangtacviet` thành nguồn Việt + nguồn chữ Hán 08-12, mirror `sayhentai` từ DB máy 09-12, dựng mới `truyendich` 11-12, dựng mới `novel-sound` 11-12 và thêm tab Khám phá 12-12, sửa nguồn đã cài `banshanren` 13-12, dựng mới video `languoduanju` 14-12, dựng mới `baiduo` 14-12, bỏ từ điển namesys của bản Việt 15-12)

Kho nằm ở lane `legado/` của repo này (`legado/books/` + `legado/rss/`), được **dựng lại toàn bộ** ngày 05-12-2026
lấy từ bản gốc đã kiểm chứng trên điện thoại trong repo `hongtrantiende/novela-md3`, thư mục `.qoder/sources/`.
Bản trước đợt dọn là **10** book source (286 789 B) và **2** RSS source (3 file JSON, 11 299 B), đã xoá ở commit
`622936d`; khôi phục bằng `git checkout backup/pre-cleanup-20261205 -- legado/books legado/rss`.

Số đo của lane sau khi dựng lại (`os.walk`, không tính `README.md`):

| Đường dẫn | File | Byte |
|---|---:|---:|
| `legado/books/*.json` | **31** | **581 701** |
| `legado/rss/` (2 nguồn + `sources.json`) | **3** | **38 125** |
| `sources.json` (aggregate root, sinh bằng `catalog.py build`) | 1 | **590 260** |

Đo trong nội dung JSON: **1314** tab khám phá **tĩnh**, **943** chỗ `{{page}}` (toàn file; **916** nếu chỉ tính trong
`exploreUrl`), **312** khối `@js:` (đếm cả thẻ `<js>`; riêng `@js:` là **295**). Định nghĩa đo chốt lại 09-12 vì bản 08-12 ghi "không tính `<js>`" nhưng con số
**273** khi đó đúng ra là có tính: đếm **cả** chuỗi `@js:` **cả** thẻ `<js>` trong mọi chuỗi của file; đếm riêng `@js:` thì ra
**270** (11-12 là **280**, 12-12 là **289**, 14-12 là **295**); **25/31** nguồn đặt `exploreUrl` dạng mảng JSON (khuôn tab linh hoạt), `damconuong`, `wikicv` và
`sayhentai` dùng khuôn chuỗi `Tên::URL`, còn **ba** nguồn sinh tab bằng `@js:` nên **0** tab tĩnh: `alicesw-com` (chạy thật ra
**50** tab), `sang-tac-viet` và `sang-tac-viet-cn` (cùng một khối: chạy thật ra **67** khi chưa đăng nhập — **66**
tab cũ + **1** chip trạng thái; **68** khi hồ sơ đọc được và có cả chip cảnh giới).

| File | `bookSourceName` | Domain | tab | order | ghi chú quy trình |
|---|---|---|---:|---:|---|
| `ocua-vu.json` | Nhanhocuaduongvu | nhanhocuaduongvu.pages.dev | 20 | -10 | nhiều `@js:` nhất (**29**), nguồn chữ Hán→Việt có bộ từ điển tên |
| `sang-tac-viet.json` | Sáng Tác Việt | **14.225.254.182** (miền gốc, chọn được trong `loginUi`) | 0 tĩnh / **67-68** động | 13 | gương của DB máy (từ 08-12); **luôn là bản dịch tiếng Việt** — ngôn ngữ cố định trong rule, không biến nguồn, không `loginInfoMap['lang']`, không ô chọn (`loginUi` **4** mục, **1** `select` `server`; **25 → 24** khoá). Nội dung qua `java.evalWebView` (`references/04` lớp 7), sắp xếp lúc tìm kiếm qua **`#tag` trong từ khoá** (`experience.md` §28), Khám phá có **chip tên nhân vật + chip cảnh giới**; không đọc được trạng thái (kể cả trang rỗng) thì chỉ một chip "Chưa đăng nhập". Đăng nhập **qua trình duyệt trong app** vì web đòi captcha trước khi kiểm mật khẩu (đo lại 08-12: POST `ajax=login` trả body đúng **7** ký tự `captcha`), nhưng `login()` **không tự mở web** — chỉ báo chưa đăng nhập, người dùng muốn thì bấm nút "Mở web để đăng nhập"; đăng xuất gọi `ajax=logout`. Cookie jar nhiễm `transmode=chinese` **không xoá được** từ rule (`java.clearCookie` thiếu; WebView ≠ jar; header `Cookie:` thua jar) → bản Việt lấy mirror **dns1** trước, trục IP sau, và **tự xoay miền** khi >20% ký tự là chữ Hán; đo 08-12: mirror `len=8003 cjk=0 ap=26` / IP nhiễm `cjk=79-82` (`references/03` luật 6-10, `experience.md` §31). Từ 15-12 **bỏ hẳn khối tự điển `namesys.php` và cache `ns_...`**: đo trên máy chương 325 (sách `1046194994`) cho thấy rule lấy hàng đầu danh sách người dùng đăng nên thay tên gốc thành "Kagami"; `ruleContent` còn **9 058** ký tự (`experience.md` §41) |
| `sang-tac-viet-cn.json` | Sáng Tác Việt (chữ Hán) | **14.225.254.182/zh** (chung trục với nguồn Việt) | 0 tĩnh / **67-68** động | **14** | nguồn em sinh ra vì người dùng báo "chọn tiếng Việt vẫn ra chữ Hán". Cùng rule tìm kiếm / mục lục / Khám phá với nguồn Việt nhưng **cố định chữ Hán**: giữ nhánh `transmode=chinese` (WebView + header) và **bỏ khối lấy từ điển namesys.php** vì bản gốc không áp từ điển (`ruleContent` **10 430** ký tự; từ 15-12 bản Việt đã bỏ khối từ điển nên còn **9 058** ký tự, tức bản Hán lớn hơn **1 372**). Địa chỉ khác một vạch `/zh` là đủ để Legado coi là nguồn riêng (loginInfoMap riêng) mà vẫn **chung cookie** vì chung host. Đo 08-12 trên trục IP `len=2296 cjk=85`, trên mirror jar trống `len=2419 cjk=83` → chữ Hán là do rule bật, không phải ăn may cookie |
| `sto9.json` | Sto9 | sto9.com | 20 | 0 | Cloudflare, 4 lỗi chỉ máy thật lộ (`references/08`) |
| `talebed.json` | Talebed | www.talebed.com | 37 | 0 | tab không phân trang (`experience.md` §15), 26 khối `@js:` |
| `topxx.json` | Topxx | topxx.vip | 28 | 0 | nhóm `Video 18+` |
| `truyenfull.json` | Truyenfull | truyenfull.live | 60 | 0 | bìa mờ → fan-out + memo (`experience.md` §11) |
| `webtruyenchu.json` | Webtruyenchu | webtruyenchu.com | 25 | 0 | Next.js, gọi API JSON sau SSR (`experience.md` §12) |
| `wikicv.json` | Wikicv | wikicv.org | 3 | 0 | khuôn chuỗi `Tên::URL`, **0** khối `@js:` — nguồn đơn giản nhất |
| `xtruyen.json` | Xtruyen | xtruyen.vn | 50 | 0 | `checkKeyWord` = "Thần Đạo Đan Tôn" |
| `twkan.json` | Twkan | twkan.com | **25** | 1 | khám phá mới dựng 07-12; sandbox bị Cloudflare `403` nên khảo sát 100% qua cầu nối máy thật (`experience.md` §29) |
| `docln.json` | Docln | **docln.sbs** | 61 | 3 | đổi domain vì bắt tay TLS chết (`docs/legado/books.md`), decode `xor_shuffle` |
| `manga18fx.json` | Manga18fx | manga18fx.com | 29 | 3 | đi qua `img01` + header `Host` để vòng qua chặn SNI |
| `damconuong.json` | Damconuong | damconuong.cafe | **207** | 10 | nhiều tab nhất, `exploreUrl` nối bằng `&&` |
| `alicesw.json` | Alicesw | www.alicesw.tw | 38 | 15 | API JSON `/api/v1/books?page={{page}}` |
| `alicesw-com.json` | Alicesw - Ái Lệ Thư Ốc | www.alicesw.com | **0 tĩnh / 50 động** | **1** | mirror bản đang cài trong app, đã Việt hoá + gỡ icon 08-12; `jsLib` + `loginUi` (25 mục, 5 khoá ô nhập) + `loginUrl` 14 333 ký tự; khám phá và đăng nhập khớp nhau qua **tên ô nhập** (`experience.md` §30) |
| `feixingwen.json` | Feixingwen | feixingwen.com | 15 | **96** | chuẩn nhất hiện nay: 3 lớp chống thu thập, 2 template, đo đủ 5/5 target |
| `macthu.json` | Macthu | macthu.fun | 40 | **97** | SSR thuần, hai bẫy cú pháp rule |
| `lcread.json` | Lcread | lcread.com | 39 | **98** | GBK + JSONP `?dowhat=query` |
| `nmkl.json` | Nmkl | nmkl.site | 10 | **99** | WordPress, cố ý không đặt `tocUrl` |
| `hentaiz.json` | Hentaiz | hentaiz.bot | 74 | — | còn nợ: sửa `@css:` lặp sau `||` |
| `hentaivietsub.json` | Hentaivietsub | hentaivietsub.com | 74 | — | còn nợ: sửa `@css:` lặp sau `||` |
| `metruyenaudio.json` | Metruyenaudio | metruyenaudio.online | 39 | **100** | **`bookSourceType: 1`** (audio) đầu tiên; Search qua `/api/search` (robots `Disallow: /api/`), còn lại đọc payload Next.js; `ruleContent.content` trả URL `/api/audio/<id>`; badge VIP tính theo `freeAt <= now` (site mở 1 chương/ngày), không theo `coinPrice` |
| `tutienhoi.json` | Tu Tiên Hội | tutienhoi.com | 39 | **101** | **`bookSourceType: 4`** (video) đầu tiên tự dựng; không có API (8 endpoint probe đều 404), đọc payload RSC trong HTML qua `data-tp-tip`; `ruleContent.content` trả khoá `native_hls_url` (TS nguyên chất), không trả `hls_url` (segment giả dạng PNG); thiếu User-Agent là `403` ở cả master lẫn segment |
| `hongguoduanju.json` | HongGuo Duanju | hongguoduanju.com | **44** | **102** | **`bookSourceType: 4`** (video) nguồn ngoài tiếng Việt đầu tiên; Search có API JSON thật `GET /api/search/result/?query=&page=` (10 kết quả, `totalPages` ~22) nhưng site tiếng Trung nên từ khoá Việt chỉ ra kết quả gay; Khám phá đọc SSR `>_ROUTER_DATA = {` (`recommendList` 24/the, `pagination.totalPages` 34) qua bộ đếm ngoặc `{}` biết chuỗi; Mục lục lấy `seriesDetail.vid_list` — **3-5 tap dau** server mo khoa an danh, tap khong khoa khong xuat hien o bat dau trang nao; Noi dung (chat 08-12): `POST /api/video/protected/fallback-play-info` → mp4 tron ven ca tap (`content-length` 18 536 692), roi `legacy_play_info.main_url`, roi `play_info.main_url` (trừ URL `media-video-avc1` vì DASH tách luồng), cuoi cung moi den `/video/public/<item_id>/360p.mp4` — duong kong khai nay do `mvhd` ra **dung 10.0 giay** (ban xem thu) nen kem toast; ca hai endpoint protected chi tra 200 khi chay trong app, goi tu sandbox tra 400; URL het han ~50 phut; da cai vao app + do qua cau noi (Search 10, Explore 3 tab x 24, Toc 5, Content mp4 that); tran 5 tap la cua tai khoan (14/14 phim pay_type 0 van 5 tap) nen bat enabledCookieJar + loginUrl, rule java.* dung chung cookie jar voi app |
| `truyendich.json` | Truyendich | truyendich.me | **27** | **103** | dựng mới 11-12. Next.js App Router + Cloudflare, **không** `__NEXT_DATA__`. Tìm kiếm đọc HTML SSR (`/tim-kiem?q=&page=` phân trang thật, **24** thẻ); Khám phá + Mục lục + Nội dung **bắt buộc đi qua API JSON của chính trang**: `/api/lists/<danh-sach>?page=&size=`, `/api/categories/<the-loai>?page=&size=`, `/api/novels/<slug>/chapters?page=&size=` (size tối đa **200**), `/api/novels/<slug>/chapters/<n>` — lý do: `/danh-sach` và `/the-loai` trong HTML **bỏ qua `?page`** (đo: trang 1 và trang 2 trả lại đúng 10 thẻ đầu), còn trang sách chỉ render **56** link chương. Hai bản dịch (AI và Convert) dùng chung một slug nên `bookUrlPattern` nhận cả `/doc-truyen/cv/`, và `ruleToc.chapterUrl` nối `?edition_type=convert` khi sách mở từ bản Convert. `ruleContent` rơi AI → convert → HTML → trả rỗng; **không** gọi `/api-stream/translate-ai` (endpoint khởi động dịch theo yêu cầu, tốn tiền và có quota). File **12 188 B**, **21** khoá, **10** khối `@js:`, **0** ký tự cấm. Đã đo đủ 5 mốc trên máy 11-12 qua cầu nối: Search `pho la` **24** sách; Info `tu-bao-tien-bon` tên/tác giả/thể loại/giới thiệu + **2153 chữ**; Toc **2454** chương qua **13** trang API; Content chương 1 `co-chan-nhan` bản convert **12 392** ký tự sạch thẻ; Khám phá `kiem-hiep` trang 1 **40** thẻ, trang 2 ra thẻ khác hẳn |
| `sayhentai.json` | Sayhentai | sayhentai.cx | **19** | **10** | **`bookSourceType: 2`** (truyện tranh), nhóm `Tranh 18+,Comic`; **mirror từ DB máy 09-12** — nguồn này chạy trên máy từ trước nhưng **chưa từng có file trong repo** (`experience.md` §31 lặp lại lần ba). `exploreUrl` khuôn chuỗi `Tên::URL`, 19 tab × 1 chỗ `{{page}}`; `ruleToc.chapterList` là `<js>` quét `box-list-chapter` **rồi** gọi tiếp `data-ajax-url="…more-chapters"` bằng `java.ajax` để vượt trần **20** `<li>` của trang danh sách — chứng minh trên máy: `dich-vu-ve-sinh` **91** chương, `ero-cong-chua-khut-phuc` **44**. Mỗi `<img>` phải kèm `,{"headers":{"Referer":"https://sayhentai.cx/"}}` vì ảnh nằm trên CDN `cdn.pubtranxzyzz.store` và gắn token `?token=HS256-…&expires=…`. Sandbox gọi thẳng `sayhentai.cx` thì **403**, nên mọi phép đo phải qua cầu nối. Đã đo trên máy 09-12: search `manhwa` **2** sách → Info → Toc **2** chương → Content **190** thẻ `<img>`; Khám phá `Xem nhiều` **40** sách, `Manhwa` **40**, `Truyện Full` **40**. File **5 838 B**, **23** khoá, **0** CJK / **0** emoji |
| `novel-sound.json` | Novel-Sound Local | **127.0.0.1:18921** (HTTP vòng trong máy của app `ch6vip/novel-sound`) | **197** (+5 hàng nhóm) | **197** | dựng mới 11-12, thêm Khám phá 12-12. Khác toàn bộ phần còn lại của kho: không fetch web mà gọi thẳng api v1 của một app khác đang chạy trên chính cái máy đó, nên **điều kiện sống** là app kia phải ở tiền canh (chưa bật = refused 3-12 ms; ở nền = timeout chết lúc 4 520 ms khi đặt 9 000 và 20 047 ms khi đặt 40 000, tức gần đúng một nửa giá trị đặt vào; tiền canh = 200). Bốn đường đọc mở, không cần mã năng lực. Tìm kiếm và Khám phá **bắt buộc từ khoá chữ Hán** vì api hỏi thẳng trang Fanqie, nên từ khoá lưu trong `exploreUrl` ở dạng **percent-code** (dãy `%XX`) để qua luật chữ cấm của repo, còn nhãn tab viết **tiếng Việt có dấu** và POST `/saveBookSource` **giữ nguyên** cả 202 nhãn đó — ngược hẳn `twkan` bị thay nhãn bằng tên suy từ domain.
   Danh mục thể loại lấy từ `GET /api/v1/category` (**83 708 B**, **194** mục, `rule.dim` chia 4 nhóm, router khớp tiền tố
   nên `.../category/books` cũng trả cây); **194/194** tên đều trả **10** sách nên không phải đoán từ khoá nữa. Mục lục trả **toàn bộ chương trong một request** (đo 1 086 / 3 268 / 4 193 / 3 680) nên không cần `nextTocUrl`; nội dung là văn bản thuần (`crypt_status=2`, `text_type=1`) nên không cần giải mã. Hai bẫy phải trả giá: route chương trả **500 ngẫu nhiên ~16%** ngay trên cùng một id, mà Legado lấy `chapterUrl` trước khi chạy rule, nên `chapterUrl` ở đây là URL mồi luôn 200 (`/health?cid=<item_id>`) và `ruleContent` tự gọi lại tối đa 5 lần — hạ xác suất hỏng xuống ~0,03%; và khối `@js:` **không** nhận item JSON như một chuỗi nên mọi URL động phải nối rule kiểu `field@js:'<gốc>/...' + String(result)`. File **45 398 B**, **19** khoá, **7** khối `@js:` (6 ở đường đọc + 1 cho `kind`), `exploreUrl` **32 060 B**, **0** ký tự cấm. Đo máy 11-12 và 12-12 qua cầu nối: Search `%E9%83%BD%E5%B8%82` **10** sách; Info đủ field, `wordCount` "302,2 vạn chữ", chương mới nhất 1087; Toc **1 086**; Content **2 663 ký tự / 48 dòng**, giống hệt cả ba lần gọi; sách khác `7090084515149810718` Toc **3 268**, Content **3 965 / 116 dòng**; Khám phá **194/194** tab thể loại trả **10** sách, 5 tab chot o ca 5 nhom + trang sâu ra **29** lượt **10** sách và **1** lượt **0**; tab sâu `offset=10` và `offset=20` không trùng trang trước (`same1=false, dup1=false`);
   Chi tiết có khối **Sách liên quan**: `relatedBooks` là **mảng JSON tĩnh** 3 module (`718` ký tự / `729` byte) dùng binding `book` + `page` — để `@js:` thì GSON báo `Expected BEGIN_ARRAY but was STRING`, `baseUrl` trong URL module là **bookSourceUrl** và `result` = `null` (đo ns27-ns34); đo thật **9/9** lượt module trả **10** sách, lọc sách hiện tại còn **9-10**; `kind` ra **8 nhãn/62 ký tự**, **6/55**, **5/46**; route `books/{id}/related` trả **93 B** rỗng nên mới phải dựng module bằng search. chuỗi trọn vẹn tab đầu **10** sách → Info → Toc **963** → Content **2 289 ký tự / 40 dòng**, tab Đô Thị **10** sách → Toc **1 086**, tab Hoàn Thành **9** sách → sách đầu Toc **1** chương mà Content vẫn chạy. Bỏ đường `recommend/homepage` dù nó tồn tại và **có** nhận `category_id`: mỗi trang **655 929 / 447 352 / 314 299 B** mà chỉ **16** sách, sách lồng ba tầng trong `tab_item[7].cell_data`, `tab_type=5` và `8` không có `book_data`, không có `next_offset` ở mức `data`. Không đặt `checkKeyWord` vì từ khoá kiểm phải là chữ Hán. `experience.md` §36 |

| `baiduo.json` | Baiduo | **m.baiduo.net** | **8** (+2 hàng nhóm) | **0** | dựng mới 14-12. Site chỉ mục SSR chữ Hán; một nguồn ôm hai họ markup (`li.rbm-booklist__item` cho thể loại, `li.rbm-lines__item` cho bảng xếp hạng) nên bộ chọn gộp dấu phẩy. Phân trang Khám phá đi theo **đường dẫn** `/kind-ls-p2/` (`?page=` và `?p=` đo ra **cùng 6 id** với trang 1). Bìa theo id: `/covers/<id>.jpg` đo **9/9** `200 image/jpeg`, **4/9** đúng kích thước placeholder **10 457 B**. Mục lục `ul.rbm-chapters--full a[href$='.html']` + `nextTocUrl` suy từ `baseUrl`: đo trên máy **119** chương / 2 trang, **279** / 3 trang, **85**, **27**. **Trang chương bị Cloudflare khoá theo đường dẫn** - xem `references/11` §B và `experience.md` §40. |
| `banshanren.json` | Banshanren | **www.banshanren.org** | **41** (+5 hàng nhóm) | **1** | nguồn **đã cài sẵn trong DB máy**, 13-12 chỉ đổi tên sang Latin, dọn nhóm và mở tab — không dựng lại rule. Kéo bản gốc bằng `GET /getBookSource?url=` (**6 774 B**, **23** khoá). Rule giữ nguyên: Tìm kiếm `/search/?searchkey={{key}}&page={{page}}` bắt `article.ed-book`, Khám phá bắt `article.bl-book, li.bl-book` (trang `/list/` ra `article`, trang `/rank/` ra `li`), Mục lục và `lastChapter` đọc `script#chapter-data` qua khối `<js>` (**677** ký tự, đảo ngược + lọc `available==false` + chống trùng tên chương), `nextContentUrl` là khối `<js>` nối trang `_2.html`. Từ khoá lọc lấy từ HTML của chính trang: `/list/` có **30** `genre` (0-29), `status` `all|ongoing|full`, `length` `all|short|medium|long`, còn `order` **chỉ nhận 4** giá trị `update|new|visit|words` — **13** giá trị đoán thêm đều trả về đúng trang `update` (**40 448 B**, cùng sách đầu). `/rank/` có **5** `board`, mỗi board **60** sách, nhận thêm `genre` + `status`, nhưng **bỏ qua `page`** nên tab bảng xếp hạng để URL tĩnh; `monthvisit` và `allvisit` trùng danh sách id. Đo từng tab: `/list/` **24** thẻ/trang (`page=2` ra tập id khác), `/rank/` **60**; thưa nhất `genre=23` **10**, `genre=21` **13**, `genre=27` **19**, `genre=2` **21**, `genre=8|17|26` **22**; `genre=0` sâu **183** trang. Đã loại **2** nhóm thể loại liên quan trẻ em (`genre=18`, `genre=20`). File **13 568 B**, **23** khoá, **3** khối `<js>`, `exploreUrl` **6 633** ký tự = **46** phần tử, `bookSourceComment` **1 719** ký tự, **0** byte ngoài ASCII. Lượt 14-12 sửa nốt `nextContentUrl`: **4** chữ Hán của regex được viết bằng escape Unicode ngay trong regex JS thay vì escape ở tầng JSON, vì `catalog.py build` dump aggregate ra ký tự thật nên escape tầng JSON vẫn lộ chữ Hán trong `sources.json`; đo lại trên máy cùng ngày vẫn nối `..._2.html` với **2** trang/chương, hàng DB **12 654 B**. Đo máy đủ năm mốc 13-12: `POST /saveBookSource` **200**; Search **20** sách; Info + Toc `/banshan/85.html` **122** chương rồi Content nối `45265_2.html`; `/banshan/4797.html` Toc **2 048** chương rồi Content; Khám phá `genre=7` **24** sách, `board=goodnum` **60** sách. Hàng DB sau save **12 654 B** (đo lại 14-12). `experience.md` §37 |
| `languoduanju.json` | Lan Guo Duanju | **sysu.hawtpmjpx.cc** | **28** (+5 hàng nhóm) | **105** | **`bookSourceType: 4`** (video) thứ ba, dựng mới 14-12. Site chữ Hán, danh sách SSR `div.llb-cell` đúng **17** thẻ/trang trên cả **28** tab; phân trang theo đường dẫn và `/duanju/1/` trả **404**, nên mọi tab dùng biểu thức JS nội tuyến `{{page==1?'':page+'/'}}` (đã xác nhận trên máy). `?page=` bị site bỏ qua. Chi tiết ở đoạn cuối file. |

Hai `RssSource` (`legado/rss/`):
| File | `sourceName` | tab/sort | bytes | ghi chú |
|---|---|---:|---:|---|
| `manga18fx-rss.json` | Manga18fx (RSS) | **27** (`sortUrl`) | 10 875 | `ruleContent` **để trống** để mở WebView, nút "+ Thêm vào kệ" trong `preloadJs` |
| `sang-tac-viet-rss.json` | Sáng Tác Việt (RSS) | **33** (`sortUrl`) | 8 073 | endpoint HTML `/io/searchtp/searchBooks`, `p={{page}}` |

**Luật validate mới (đợt dựng lại 05-12):** `ruleDescription` bắt buộc rỗng, còn `ruleContent` được phép **rỗng có chủ
đích** — để trống thì app mở bài bằng WebView của chính nguồn RSS, nơi `preloadJs` gắn nút thêm vào kệ; nếu có nội
dung thì phải bắt đầu bằng `@js:`. Xem `tools/cli/catalog.py` `validate_rss()`.

**Quy ước đặt tên (đã chốt, đừng bàn lại):** `bookSourceName` = nhãn chính của domain, viết hoa chữ cái đầu, giữ phần
còn lại; thương hiệu thật (kể cả chữ Hán) nằm trong `bookSourceComment`, không nằm ở tên.

**`sang-tac-viet` là gương của DB máy (08-12).** Trước đợt này repo giữ một bản khác: tên `Sangtacviet`,
domain `sangtacviet.com`, `exploreUrl` mảng **66** tab, `loginUi` chỉ có một nút `java.startBrowser`. Bản người dùng
đang thật sự chạy (lấy từ `GET /getBookSource`) lại là build V4: domain `http://14.225.254.182`, `header` là
`@js:` suy miền từ `getLoginInfoMap().get('server')`, `ruleExplore.kind`/`ruleSearch.kind` là `@js:`, `loginUi` có
`select` tên miền. Đối chiếu: **15/25** trường khác nhau. Từ 08-12 file trong repo **là** file trong máy, và mọi
đo đạc ghi trong tài liệu lấy từ máy. Bài học "đọc DB trước khi sửa nguồn người dùng đang chạy" lặp lại lần hai
(`experience.md` §30 → §31).

**Khám phá có dòng trạng thái tài khoản (08-12).** Nguồn không có token, trạng thái nằm trong cookie jar
(`enabledCookieJar: true`), nên chip dựng bằng cách gọi `GET <mien>/user/0/` rồi parse markup:
`span#dsname` = tên nhân vật, dòng **trần** trước `<br>` = cảnh giới, `span.user-culti-speed` = tốc độ tu luyện.
Chip dùng URL rỗng + `layout_wrapBefore` (khuôn `alicesw`), nên không bấm được và cũng không tải gì. Được **68**
tab khi đã có phiên, **67** khi chưa đăng nhập hoặc không đọc được trang. Bẫy phải xử lý: cắt tới
`user-culti-speed` để lại tag hở `<span class="` (phần tử rò markup) — cắt thêm bằng `lastIndexOf("<", cut)`;
biệt hiệu chứa entity kiểu cũ (`L&atilde;o`) — cần bảng giải mã cả tên lẫn số. Fixture lấy từ **hồ sơ công khai**
của người khác (`/user/1/`, `/user/2/`, `/user/100/`), nên kiểm offline được mà không cần tài khoản ai.

**Form đăng nhập nhưng cửa vẫn là captcha (08-12).** `loginUi` giờ có `text` tài khoản + `password` mật khẩu
(app tự lưu vào `getLoginInfoMap()`), nút "Đăng nhập" gọi `POST <mien>/index.php` với
`ajax=login&ngmar=lgin&username=…&psw=…`, nút "Kiểm tra đăng nhập" in tên + cảnh giới, nút "Xoá phiên" gọi
`removeLoginInfo()`. Đo trên máy thật (qua probe `ruleExplore.bookList`, dùng chính credential đã lưu):
`POSTCODE=200`, `POSTBODY=captcha` — web đòi captcha **trước khi** kiểm mật khẩu, nên form không tự đăng nhập được;
nút bấm sẽ báo đúng như vậy rồi mở trình duyệt trong app. Ràng buộc engine học được: `java.post` cần header là
`java.util.HashMap` value đã bọc `String()`, và `java.clearCookie` / `refreshExplore` / `copyToClip` **không tồn tại**
trong fork này.

**Sắp xếp khi tìm kiếm (07-12, đã đính chính):** ba đường đều được đo trên máy thật cho cùng một nhu cầu "chọn
tổng lượt đọc lúc tìm". (1) `searchUrl` nhiều nhãn `Nhan::URL&&…`: app **chỉ chạy URL đầu tiên**, fork không có chỗ
chọn sub-source trong màn hình Tìm kiếm → chữ chết. (2) Biến nguồn (`variableComment` kiểu `radio`) tham chiếu bằng
`{{sortmode}}` trong `searchUrl`: `ReferenceError` ngay cả khi có giá trị mặc định. (3) **Còn sống:** biểu thức
`{{…}}` bên trong `searchUrl` đọc `key`, nên lựa chọn nằm ở **đuôi từ khoá** — `truong sinh#tuan` cắt `#tuan` khỏi
`findinname` và đổi thành `sort=viewweek`. `sang-tac-viet` dùng bảng tag `tong`(view, **mặc định khi không tag**),
`moi`(new), `capnhat`(update), `tuan`(viewweek), `ngay`(viewday), `thich`(like), `theo`(following), `dau`(bookmarked),
`khong`(không sort); tag lạ bị bỏ qua nên từ khoá có `#` không hỏng. Chứng minh bằng cách so **sách đầu tiên** app trả
với sách đầu tiên site trả cho từng sort. Chi tiết `experience.md` §27 (đính chính) và §28.

**Nguồn audio (06-12):** `metruyenaudio` chứng minh khuôn cho `bookSourceType: 1` — khác nguồn chữ ở đúng
một chỗ: `ruleContent.content` phải trả URL media tuyệt đối (fork `AudioPlay.kt:190-197` dùng chính giá trị đó
làm link phát), không trả văn bản. Chi tiết bẫy: `.agents/skills/legado-source-kit/experience.md` §24.

**Nguồn video (06-12):** `tutienhoi` là nguồn `bookSourceType: 4` đầu tiên không có API chống lưng — ba nguồn
`Video 18+` (`topxx`, `hentaiz`, `hentaivietsub`) đều lấy dữ liệu từ JSON endpoint hoặc DOM thuần, còn ở đây mọi
field phải mổ từ payload RSC. Khuôn khác nguồn chữ ở hai chỗ: `ruleContent.content` trả URL playlist tuyệt đối cho
trình phát, và một mục `chapter` là một lần phát (`/xem-phim/…`) chứ không phải một đoạn văn bản. Bẫy nặng nhất là
segment giả dạng ảnh — xem `experience.md` §25 và `docs/legado/books.md`.


**Nguồn video nước ngoài (06-12):** `hongguoduanju` là nguồn `bookSourceType: 4` đầu tiên không phải site tiếng
Việt — nền tảng phim ngắn của Douyin, mở hoàn toàn: không Cloudflare, không đòi User-Agent thật, không chữ ký,
không cookie. Hai chỗ khác mọi nguồn trước đó: search là **API JSON thật trả về theo trang** (`page=`), còn
khám phá thì **không có API** nên phải bóc blob `>_ROUTER_DATA` khỏi SSR bằng bộ đếm ngoặc `{}` biết chuỗi; và
`ruleContent.content` phải **gọi tiếp một API POST khác** ngay lúc mở tap để lấy URL mp4 vừa hết hạn sau ~50 phút.
Ràng buộc thật của nguồn: mỗi phim chỉ mở **3-5 tập đầu** cho khách vãng lai, `accessible_episode_cnt` do server
quyết, tập khoá không lộ ở bất kỳ đâu nên mục lục không bịa tập rỗng — và vì 14/14 phim đo đều `pay_type: 0` nên
đây là **cửa tài khoản chứ không phải paywall**; nguồn bật `enabledCookieJar: true` + `loginUrl` (rule `java.*` dùng
chung cookie jar với app) để người dùng đăng nhập ngay trong app. Bẫy `legacy_play_info` so với
`play_info` (DASH + `kid`) — xem `experience.md` §26.

**Chốt đường giai URL cho `hongguoduanju` (08-12):** thứ tự thật là `fallback-play-info` → `legacy_play_info.main_url`
→ `play_info.main_url` (bỏ URL chứa `media-video-avc1`) → `/video/public/`. Lý do: hai endpoint protected **chỉ sống
trong app** — gọi y nguyên từ sandbox trả `400` (`protected_playback_unavailable` 42 B,
`public_fallback_unavailable` 39 B) vì chúng gắn phiên/IP với cookie jar của app. Ngược lại `/video/public/…/360p.mp4`
ai cũng lấy được (`206 video/mp4`) nhưng `mvhd` `timescale 1000` / `duration 10000` = **10.0 giây** trong khi
`publicVideoSeo.durationSeconds` của cùng tập là **248.756**: đó là bản xem thử, nên để nhánh cuối và kèm toast.
Bản cả tập đo được `content-length` **18 536 692 B**. File nguồn **29 864 B**.

**Việt hoá `alicesw-com` (08-12):** yêu cầu là dịch **bản APK đang cài** (không phải `alicesw.json` trong repo, vốn
trỏ `.tw`). Ba bề mặt phải khớp nhau vì Legado so form đăng nhập với JS theo **tên ô nhập**: `loginUi[i].name` =
khoá `r["..."]` trong `loginUrl` — đo thật khớp **5/5** — và một phần của cặp đó (`ID truyện`) còn là khoá
`so["..."]` mà `ruleBookInfo.init` dùng để điền trước. Dịch một phía là gãy phía kia, app không báo lỗi. Script thay chuỗi bắt buộc mỗi literal cũ xuất hiện đúng số lần dự kiến (sai là dừng) nên không có
chuỗi bị bỏ sót im lặng; sau đó `node --check` toàn bộ `jsLib`, `loginUrl` và mọi khối `@js:`. Từ điển `ASW_vi` mới
nằm trong `jsLib`: dịch tên thể loại / tên bảng mà API trả về, giữ nguyên URL mang `category_id` / block id. Chip
`kind` trong thẻ truyện **cố ý không dịch** — chạm vào chip là app đem chính chuỗi đó đi tìm kiếm, mà site không nhận
từ khoá tiếng Việt. `bookSourceName` có dấu tiếng Việt thì cầu nối **giữ nguyên** (khác §29: chỉ chữ Hán bị thay
nhãn), nên repo ghi `Alicesw - Ái Lệ Thư Ốc` đúng như DB. Số đo sau khi cài: Tìm kiếm **20**, tab động **20**, chuỗi
Info → Toc → Content suốt; `node --check` **17/17** khối đạt. Hai lỗi sửa luôn: `kind` kiểm `publish_status` (API trả
`public` cho mọi sách, trạng thái thật nằm ở `status`) nên truyện nào cũng báo "đang tiếp diễn", và
`/api/v1/search/hot` **404** trên cả ba tuyến nên khối "Nhãn phổ biến" không bao giờ render. Chi tiết
`experience.md` §30.

**Khám phá `twkan` (07-12):** nguồn TWKan (ten goc chu Han, `twkan.com`) có sẵn trên máy từ trước nhưng `enabledExplore: false` và
`exploreUrl` rỗng, nên màn Khám phá không có gì. Sandbox gọi thẳng `twkan.com` thì **`403` vì Cloudflare ở cả năm
User-Agent**, do đó mọi khảo sát phải chạy trên máy thật qua cầu nối 1122/1123 — kỹ thuật đo là tạm biến
`ruleExplore.bookList` thành một khối `@js:` trả `ArrayList` một phần tử chứa **nguyên văn HTML** (`String(result)`),
còn từng field khác lấy một mẩu nhỏ bằng regex; log debug in ra đúng cấu trúc trang. Khuôn URL danh sách gộp lại
thành một khuôn duy nhất `/novels/<loai>_<the loai>_<trang thai>_<trang>.html`: `loai` gồm `newhot` (mới nóng),
`weekvisit` (lượt đọc tuần), `allvote` (đề cử), `ticket` (vé tháng); `the loai` 0 = mọi thể loại, 1..10 theo thứ tự
site liệt kê; `trang thai` 0 = đang tiếp diễn, 1 = hoàn thành; trang bắt đầu từ 1. Mỗi trang danh sách có **30** thẻ
`<li>` (khác trang tìm kiếm: **48**), mỗi thẻ `<img data-src>` bìa, `h3 a` dẫn tới `/book/<id>.html`,
`.labelbox label.0` tác giả, `label.1` trạng thái, `ol` giới thiệu, `.zxzj a` chương mới nhất. Mục lục là
`/ajax_novels/chapterlist/<id>.html`, lấy bằng `tocUrl` đổi `book` → chuỗi ajax trong `ruleBookInfo`. `ruleExplore`
CSS thuần, **0** khối `@js:`, **0** chữ Hán trong nhãn tab. Đã đo qua cầu nối: cả 5 tab xếp hạng và các tab thể loại
đại diện (1, 5, 10 ở cả hai trạng thái) đều ra đủ **30** sách; tab Khủng Bố Linh Dị (7) ra **5** sách — ít truyện
thật chứ không phải rule hỏng. Trang 2 khác trang 1 (sách đầu `128095` so với `128088`), chuỗi Info → Toc → Content
thông (truyện 9486 mục lục **1742** chương), và tìm kiếm bằng từ khoá gốc của site (hai chu Han, nhom truyen
`yu shou`) vẫn ra **20** kết quả sau khi ghi đè nguồn. Một hệ quả ngoài dự kiến của kênh cài: POST `/saveBookSource`
**không giữ** `bookSourceName` có chữ Hán — bản gốc trên máy tên `tai wan xiao shuo wang TWKan` (chu Han), đẩy file
chứa tên đó lên thì DB trả về nhãn suy từ domain (`Twkan`), trong khi `bookSourceGroup` chữ Hán và 25 nhãn tab có dấu
vẫn nguyên; repo vì vậy ghi tên ASCII theo đúng máy. Chi tiết `experience.md` §29.

**Mirror `sayhentai` từ DB máy (09-12):** người dùng báo nguồn này "đã làm rồi", và đúng — `GET /getBookSources` trả
**17** nguồn, trong DB có `Sayhentai | https://sayhentai.cx | bookSourceType 2`, nhưng `legado/books/` **không hề có**
file đó: lane từng bị dọn ngày 05-12 (`622936d`) rồi dựng lại từ `.qoder/sources/` của `novela-md3`, mà bản trên máy thì
không nằm trong đợt dựng lại ấy. Đây là hình thái thứ ba của bài học "đọc DB trước khi tin file repo" — hai lần trước
là lệch *nội dung* trường (`experience.md` §30, §31), lần này là lệch *sự tồn tại* của cả nguồn. Cách kiểm tra rẻ nhất:
`GET /getBookSources` rồi đối chiếu `bookSourceUrl` với `bookSourceUrl` của từng `<slug>.json`, thay vì đếm file.
Đã lấy nguyên bản DB (`GET /getBookSource?url=https://sayhentai.cx` → **6 832 B**, **23** khoá) về gương hoá thành
`legado/books/sayhentai.json` (**5 838 B**, `indent=1`, không CJK không emoji), đo lại qua cầu nối: tìm kiếm `manhwa`
ra **2** sách, mở `truyen-tro-ly-manhwa.html` → mục lục **2** chương → Content **190** thẻ `<img>` thật trên CDN
`cdn.pubtranxzyzz.store` (mỗi URL kèm `token=HS256-…&expires=…` và header `Referer`); tab `Xem nhiều`
và `Manhwa` mỗi tab **40** sách; tab `Truyện Full` **40** sách và truyện `dich-vu-ve-sinh` giai được **91** chương —
tức nhánh `more-chapters` trong `ruleToc` sống thật, không phải chữ chết.

**Nguồn vòng trong máy `novel-sound` (11-12, Khám phá 12-12).** Đây là nguồn đầu tiên không đọc web mà đọc HTTP API của một ứng dụng khác chạy ngay trên thiết bị (`ch6vip/novel-sound`, cổng `127.0.0.1:18921`, đường dẫn `/api/v1/*`), nên cả khảo sát lẫn đo đạc đều phải qua cầu nối và đều có một ràng buộc mà không nguồn nào khác trong kho phải chịu: **app kia phải ở tiền canh**. Ba chữ ký cổng phân biệt ba trạng thái (refused 3-12 ms = chưa bật, timeout ~4,5 s/~20 s = bị Android đóng băng khi ở nền, 200 = tiền canh) đã được ghi vào `references/11-hard-sites.md` §F. Route khám phá thật của app (`recommend/homepage`) bị loại sau hai vòng đo: payload 296 179-702 352 ký tự cho mỗi trang, sách nằm lồng ba tầng, hai `tab_type` không có block sách nào, và không có cursor phân trang ở mức `data`. Thay vào đó Khám phá dùng **197 tab thể loại** lấy từ chính danh mục thật `api v1 category` (**194** tên + 3 tab lọc) trỏ lại đường `search/fanqie` mà Tìm kiếm đã dùng, với `offset={{ (page - 1) * 10 }}` — vừa nhẹ (~16 KB/tab) vừa phân trang thật. Hai chi tiết chỉ có nguồn này mới đụng tới: **(1)** từ khoá thể loại là chữ Hán, mà luật chữ cấm của repo (`references/08`) không cho phép chữ Hán trong dòng thêm mới, nên toàn bộ keyword nằm trong URL ở dạng percent-code; nhãn tab thì dùng tiếng Việt có dấu, và khác với `bookSourceName` chữ Hán của `twkan`, /saveBookSource` giữ nguyên cả 202 nhãn (kích thước `exploreUrl` **32 060 B**, repo không giới hạn trường này). **(2)** nguồn loopback không có `checkKeyWord` tự động, vì nếu bật thì mỗi lần app kia không ở tiền canh là Legado báo nguồn chết. `experience.md` §36.

**Sửa nguồn đã cài sẵn `banshanren` (13-12).** Ba nguồn trước (`twkan`, `alicesw-com`, `sayhentai`) cũng xuất phát
từ DB máy, nhưng đây là lần đầu phạm vi sửa chỉ gồm **hai trường nhãn + `exploreUrl`**: kéo object đang chạy bằng
`GET /getBookSource?url=https://www.banshanren.org` (**6 774 B**, **23** khoá), đổi `bookSourceName` thành
`Banshanren`, đổi `bookSourceGroup` thành `Tiếng Trung; banshanren`, rồi mở `exploreUrl` từ **16** tab lên **46**
phần tử (**41** tab + **5** hàng nhãn). Đi ngược hướng `twkan` ở chỗ nhãn Latin là lựa chọn chủ động nên
`POST /saveBookSource` giữ nguyên cả tên lẫn nhóm có dấu (đo lại: hàng DB **12 654 B**, DB **10** nguồn /
**270 882 B**). Toàn bộ tham số lọc lấy từ HTML của chính trang, không đoán: thanh lọc `/list/` khai **30** `genre`
(0-29), **3** `status`, **4** `length`; `/rank/` khai **5** `board`. Hai chỗ chỉ đo mới thấy: `order` **từ chối
mọi giá trị ngoài** `update|new|visit|words` (**13/13** giá trị thử đều trả nguyên trang mặc định, **40 448 B**,
cùng sách đầu), và `/rank/` **bỏ qua `page`** — nối `{{page}}` vào tab bảng xếp hạng là vuốt mãi ra đúng 60 sách,
nên năm bảng xếp hạng để URL tĩnh. Tab thưa vẫn giữ (`genre=23` **10** sách, `genre=21` **13**, `genre=27` **19**)
vì đó là dữ liệu site chứ không phải tab rỗng; riêng **2** nhóm liên quan tới trẻ em (`genre=18`, `genre=20`) bị loại
khỏi danh mục. Năm mốc đo trên máy 13-12, chi tiết `experience.md` §37.

**Nguồn video mới `languoduanju` (14-12).** Dựng từ đầu cho `https://sysu.hawtpmjpx.cc` — site chữ Hán, mảng phim
ngắn BL và video 18+, kiểu nguồn thứ **4**. Toàn bộ danh sách là SSR: `div.llb-cell`, đúng **17** thẻ/trang trên cả
**28** tab (đo bs4, tên/href/bìa khớp **17/17** mọi tab). Ba thứ chỉ đo mới thấy: (1) `?page=2` và `?p=2` trả **cùng
tập id** với trang 1 trong khi `/duanju/2/` trả tập khác — phân trang chỉ đi theo đường dẫn; (2) `/duanju/1/` trả
**404**, nên khuôn `{{page}}` cũ hỏng ngay trang đầu, phải viết `{{page==1?'':page+'/'}}` — cầu nối xác nhận app fetch
URL **đã đánh giá** (`/duanju/`, **17** sách), tức `exploreUrl` chạy được JS nội tuyến chứ không chỉ thế số; (3) ba
trang `/ranking/`, `/ranking/week/`, `/ranking/month/` có **0** `div.llb-cell`, chỉ **18/14/11** mục trong khối
`ld+json ItemList` nên không ăn chung bộ rule, bỏ. Độ sâu tìm bằng binary search: `duanju` **17**, `gv` **146**,
`original` **12** trang; thể loại mỏng nhất `mystery` **4** thẻ, `xianxia` **7**, `rural` **10** — vẫn giữ vì là dữ
liệu thật của site. Loại **2** thể loại `xiaoyuan` và `youth` (hàm ý học đường / trẻ tuổi) dù site có sẵn.
Tìm kiếm `GET /search/video/<kw>/` **không** phân trang (`/2/` thành **404**) và chỉ khớp chuỗi trong tiêu đề, nên từ
khoá tiếng Việt trả **0**; `checkKeyWord` lưu dạng escape, đo ra **17** kết quả. Nội dung xem lấy từ khối
`<script id="videoInitialData" type="application/json">`: `videoSrc` trùng `epPlaySrcs[tập đang xem]` trên cả ba
trang đo, tập nằm ở `/video/<id>/ep-<n>/` (tập 1 là đường dẫn gốc), số tập đọc `data-total` trên thẻ `main`. URL media
có chữ ký: `auth_key` của m3u8 đúng bằng giờ sinh trang và vẫn **200** sau **496** giây, `auth_key` của bìa tính theo
mốc giờ (**+6 542** giây). Không cookie, không đăng nhập. File **18 858 B**, **23** khoá, **8** khối `<js>`, **1 584** byte
ngoài ASCII (toàn bộ là dấu tiếng Việt, **0** chữ Hán), `bookSourceComment` **4 929** ký tự, `exploreUrl` **3 652** ký tự = **33** phần tử.
Không đặt `checkKeyWord`: từ khoá khớp buộc là chữ Hán (bốn từ khoá ASCII `GV`, `BL`, `18`, `520` đo 14-12 đều
trả **0** thẻ), để chữ Hán thì aggregate lộ ký tự cấm. Năm mốc đo trên máy 14-12, đo lại sau khi bỏ `checkKeyWord`
vẫn đủ: Save **200**, `customOrder` đọc về **105**, hàng DB **11 432 B**, Tìm kiếm **17**, Info -> Toc **6** -> m3u8,
Khám phá `gv/` **17**, Khám phá tab biểu thức **17**. Xem `experience.md` §38.

**Bìa (sửa 14-12).** User báo các tab không có bìa; nguyên nhân không nằm ở rule mà ở chỗ `pic.hfdqcn.cn` trả ảnh **đã mã hoá AES-128-CBC** (200, `binary/octet-stream`, byte đầu `fa749cc2`, `auth_key` không bị chặn), site tự giải trong `plugins/crypto-worker.js` **194 317 B** với key `f5d965df75336270` và iv `97b60394abc2fbe1`. Bốn biến thể request (bỏ header, `Accept: image/*`, `Referer`, `Range: bytes=0-63` → 206) đều ra cùng ciphertext nên rule phải tự tải byte thô bằng okhttp3, giải mã rồi trả `data:` URI — Jsoup trên máy không có `byteBody`. Cùng một hàm `L()` lắp vào `ruleExplore`, `ruleSearch`, `ruleBookInfo`, cache theo đường dẫn không tham số 86 400 s. Đo lại trên máy với đúng file này: hàng DB đọc về **18 699 B** (từ **11 432 B**), `customOrder` **105**, **23** khoá, ba `coverUrl` khớp từng byte với file repo, `ruleContent` chỉ hơn mỗi trường `themeAware: false` do app tự thêm. Đo lạnh: một ảnh lạnh 39/50/69 ms, tab `/gv/` 18 lời gọi **900 ms** / **363 456 B** / **484 886** ký tự URI, tab `/gv/tags/xiaoxianrou/` **1 142 ms** / **325 360 B**, cache nóng 18 lời **0,40 s**; cả tab Khám phá từ lúc có 17 thẻ đến lúc ra sách hết **2,50 s**. Đã giải ngược byte từ log máy: webp 34 555 ký tự → 25 898 B `RIFF`+`VP8 `, jpeg 263 603 ký tự → 197 684 B `ffd8ffe0`. Xem `experience.md` §39 và `references/04` Lớp 8.
