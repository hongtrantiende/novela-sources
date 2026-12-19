# Book source Legado

## Trạng thái (đo 14-12-2026, sau khi dựng mới `languoduanju` — nguồn thứ **30**, video kiểu **4**, **28** tab
Khám phá; lượt 13-12 sửa nguồn đã cài `banshanren` lên **41** tab, lượt 12-12 dựng lại `novel-sound` **197** tab + khối Sách liên quan)

Lane `legado/` được dựng lại **toàn bộ** từ bản đã kiểm chứng trên điện thoại trong repo
`hongtrantiende/novela-md3` (thư mục `.qoder/sources/`). Số đo thật:

| Chỉ số | Số đo |
|---|---|
| Book source hợp lệ | **31** (`catalog.py validate` → `OK: 0 errors, 0 warning(s)`) |
| Byte JSON `legado/books/*.json` | **581 701 B** |
| Aggregate `sources.json` (root) | **590 260 B**, **31** phần tử |
| RSS source | **2** (+ aggregate 19 177 B) |
| Tab khám phá cộng dồn (tĩnh trong file) | **1314** (đếm phần tử mảng `exploreUrl`; nguồn dùng chuỗi thì đếm mục tách theo dòng và `&&`) |
| Chỗ `{{page}}` trong `exploreUrl` | **916** (toàn bộ file JSON: **943**) |
| Khối `@js:` | **312** (đếm cả chuỗi `@js:` lẫn thẻ `<js>` trong mọi chuỗi của file; đếm riêng `@js:` thì ra **295**) |
| Nguồn dùng `exploreUrl` mảng JSON | **25/31** (ba nguồn dùng chuỗi `Tên::URL`: `damconuong`, `wikicv`, `sayhentai`; ba nguồn chuyển sang `@js:`: `alicesw-com`, `sang-tac-viet`, `sang-tac-viet-cn`) |

Bảng chi tiết từng nguồn (domain, số tab, `customOrder`, cái bẫy của nó):
`.agents/skills/legado-source-kit/references/09-source-inventory.md`.

Số **1314** là tab tĩnh đếm trong file. Hai nguồn không còn tab tĩnh: `alicesw-com` (khối `@js:` dựng **50** tab
từ API — danh mục, bảng xếp hạng, nhãn tự chọn) và `sang-tac-viet` (khối `@js:` dựng **67-68** tab = **66** tab cũ
chuyển nguyên khối vào mảng `STATIC` bên trong JS, cộng **1** chip trạng thái khi chưa đăng nhập, **2** chip khi đã
đăng nhập). Với hai nguồn này,
mỗi lần màn Khám phá tải là một lần chạy JS, nên số tab **không** đếm được bằng cách đọc file.

## Vị trí

```text
legado/books/<slug>.json     source đang dùng (28 file)
legado/rss/<slug>.json       RSS source (2 file) + rss/sources.json
sources.json                 aggregate book source ở root repo
legado/books/skipped/        nguồn chờ, không đưa vào aggregate
```

## Danh sách theo nhóm

| Nhóm | Nguồn |
|---|---|
| `Tiếng Việt` (8) | damconuong, macthu, nmkl, truyenfull, webtruyenchu, wikicv, xtruyen, **truyendich** — `Tiếng Việt; truyendich`, dựng mới 11-12, Khám phá + Mục lục + Nội dung đi qua API JSON (`experience.md` §35) |
| `Nội bộ` (1) | **novel-sound** — `Nội bộ; novel-sound`, dựng mới 11-12, mở Khám phá + Chi tiết 12-12; nguồn duy nhất không có domain: gọi HTTP API vòng trong máy `127.0.0.1:18921` của app đọc truyện `ch6vip/novel-sound`, sống được là nhờ app đó ở tiền canh (`experience.md` §36) |
| `Tiếng Trung` (5) | feixingwen, lcread, sto9, talebed, **banshanren** — `Tiếng Trung; banshanren`, nguồn đã cài sẵn trong APK, 13-12 đổi tên sang Latin + mở Khám phá lên **41** tab (`experience.md` §37) |
| `Video 18+` (3) | hentaiz, hentaivietsub, topxx |
| `Light Novel` (1) | docln (domain mới `docln.sbs`) |
| `Tranh 18+, Comic` (2) | manga18fx, **sayhentai** — `bookSourceType: 2` (truyện tranh), gương DB máy 09-12 |
| `Truyện Việt` (1) | ocua-vu (Nhanhocuaduongvu) |
| `Tiếng Việt;Audio` (1) | **metruyenaudio** — `bookSourceType: 1` (audio), nguồn nói đầu tiên |
| `Tiếng Việt;Video` (1) | **tutienhoi** — `bookSourceType: 4` (video), phim tu tiên thuyết minh / lồng tiếng |
| `Video` (1) | **hongguoduanju** — `bookSourceType: 4` (video), phim ngắn Douyin, tiếng Trung, khách chỉ xem 3-5 tập đầu; bật cookie jar + `loginUrl` để đăng nhập trong app |
| `Tự chế` (1) | **alicesw-com** — bản `www.alicesw.com` đa luồng đang chạy trong app, đã Việt hoá toàn bộ nhãn + màn đăng nhập (08-12) |
| `Zi Zhi` (1, chu Han, nghia "tu che") | **twkan** — tên nguồn `Twkan` (app không giữ tên chữ Hán qua cầu nối), truyện chữ Hán, khám phá dựng mới 07-12 (25 tab) |
| bỏ trống (3) | alicesw (bản `.tw` cũ của repo), **sang-tac-viet** (bản dịch tiếng Việt), **sang-tac-viet-cn** (chữ Hán gốc) — hai nguồn sangtacviet chung một trục nên chung phiên đăng nhập, nhưng mỗi nguồn một `loginInfoMap` nên không đè ngôn ngữ của nhau được nữa |

Lịch sử: **10** nguồn cũ (286 789 B: damconuong, dualeotruyenkf, gongzicp, jjwxc, manga18fx, mangaball,
novel-archive, novela, sang-tac-viet, wikicv) bị xoá ngày 05-12 ở commit `622936d` cùng đợt dọn. Bản dựng lại có
**19** nguồn (**284 812 B**): giữ **4** nguồn trùng tên, thêm mới **15**. Ngày 06-12 thêm **metruyenaudio**
(**27 815 B**, `bookSourceType: 1`) rồi thêm **tutienhoi** (**33 818 B**, `bookSourceType: 4`) rồi thêm **hongguoduanju** (**27 885 B**,
`bookSourceType: 4`) — lane có **22** nguồn (**375 462 B**). Ngày 07-12 sửa `sang-tac-viet.json` (**19 446 → 20 578 B**)
để đổi cách sắp xếp khi tìm kiếm sang cơ chế `#tag` trong từ khoá, rồi tách `twkan.json` (**6 997 B**) từ chính nguồn
đang chạy trên máy để thêm Khám phá — lane có **23** nguồn (**382 459 B**). Ngày 08-12 tách `alicesw-com.json`
(**44 448 B**) từ đúng bản đang cài trong app rồi Việt hoá toàn bộ nhãn và màn đăng nhập, gỡ hết biểu tượng — lane có
**24** nguồn (**444 414 B**). Cùng ngày, người dùng báo "đặt tiếng Việt vẫn có lúc ra chữ Hán" nên tách tiếp
`sang-tac-viet-cn.json` (**34 528 B**, `customOrder` **14**, địa chỉ `/zh`) và viết lại `sang-tac-viet.json`
(**38 085 → 38 004 B**, `ruleContent` **12 327 → 11 997** ký tự) — lane có **25** nguồn (**478 861 B**). Ngày **09-12**
mirror `sayhentai.json` (**5 838 B**, `customOrder` **10**, `bookSourceType` **2**) từ DB máy — nguồn đã chạy trên máy từ
trước nhưng **chưa từng có file trong repo** — lane có **26** nguồn, JSON **486 718 B** (đo lại từ
`git ls-tree -r -l 8d7d710`). Ngày **11-12** thêm `truyendich.json` (**12 188 B**) rồi ngày **12-12** thêm
`novel-sound.json` (**45 398 B**) — lane có **28** nguồn, JSON **544 304 B**. Ngày **13-12** gương tiếp
`banshanren.json` từ DB máy (**6 774 B** kéo về -> **13 564 B** sau khi đổi tên/nhóm và mở tab, **13 568 B**
sau cú sửa escape ngày **14-12**) — lane có **29** nguồn, JSON **557 868 B**. Ngày **14-12** dựng mới
`languoduanju.json` (**18 858 B**, `bookSourceType` **4**, **28** tab Khám phá + **5** hàng nhóm) — lane có **30**
nguồn, JSON **576 730 B**. Cũng ngày **14-12** dựng thêm `baiduo.json` (**7 998 B**, **25** khoá, **6** khối JS,
**8** tab Khám phá + **2** hàng nhóm) cho `https://m.baiduo.net` — lane có **31** nguồn, JSON **584 728 B**. Ba tầng
danh sách / thông tin / mục lục đã đo trên máy; trang chương thì Cloudflare trả 403 kèm thử thách nên nguồn kèm hai
nút mở web và kiểm tra ở màn Đăng nhập.

## Hợp đồng dữ liệu

Mỗi file active là một **object** book source. Trường tối thiểu theo validator:

```json
{
  "bookSourceUrl": "https://example.com",
  "bookSourceName": "Example",
  "bookSourceGroup": "Tiếng Việt",
  "enabled": true,
  "ruleSearch": {},
  "ruleToc": {},
  "ruleContent": {}
}
```

Validator chỉ bắt `bookSourceName`, `bookSourceUrl`, và ít nhất một trong `ruleSearch`/`ruleToc`/`ruleContent` có nội
dung; `bookSourceType` và `enabled` không bị bắt nhưng app cần để hiện đúng. **Không đổi `bookSourceUrl`** của nguồn
đang dùng nếu không có lý do — Legado dùng URL làm định danh (`BookSourceDao` khớp theo `bookSourceUrl`), đổi URL là
mất toàn bộ truyện đã lưu trên kệ và gãy cả nút thêm từ nguồn RSS.

### Nguồn audio (`bookSourceType: 1`)

`metruyenaudio.json` là nguồn nói đầu tiên, khác nguồn chữ ở đúng **một** chỗ: fork phát nhạc bằng
`AudioPlay`, và `AudioPlay.kt:190-197` lấy **kết quả của `ruleContent.content` làm URL file nghe** (rỗng là app
báo "chưa lấy được liên kết tài nguyên"), không có trường riêng cho audio. Vì vậy `ruleContent.content` phải trả
URL media tuyệt đối (`https://…/api/audio/<id>`), không trả văn bản. `ruleToc.chapterUrl` trỏ trang nghe từng
chương, `ruleToc.isVip` bật badge cho chương `coinPrice > 0`, còn `ruleBookInfo` + `ruleSearch`/`ruleExplore` giữ
nguyên khuôn 8/7 khoá như nguồn chữ.

### Nguồn video (`bookSourceType: 4`)

Ba nguồn `Video 18+` lấy từ API công khai hoặc DOM. `tutienhoi.json` là nguồn video đầu tiên **không có API**:
site Next.js render server-side, mọi dữ liệu nằm trong payload RSC nhúng trong HTML. Khác biệt với nguồn chữ:

- `ruleContent.content` phải trả **URL playlist tuyệt đối**, không phải văn bản — cùng cơ chế fork dùng cho audio.
  Với video, app đưa thẳng chuỗi đó cho trình phát, nên có thể nối header bằng phẩy:
  `URL,{"headers":{"Referer":"…"}}`. `tutienhoi` không cần vì server không đòi Referer.
- `ruleToc.chapterUrl` là trang xem (`/xem-phim/…`), `bookUrl` là trang chi tiết (`/chi-tiet-phim/…`) — hai trang
  khác nhau vì chỉ trang xem mới có object `playback`, còn `series_parts` lại nằm ở trang chi tiết.
- Trang không có payload danh sách (`/bang-xep-hang`, `/lich-phat-song`) thì `bookList` phải có đường lùi đọc
  DOM, và ảnh bìa nằm ở **element anh em** của đường link chứ không bên trong `a`, nên phải quét theo hộp chứa.

**Bẫy disguise segment** (đây là chỗ dễ chết nhất): cùng một luồng nhưng site phát bốn khoá
(`hls_url`, `direct_hls_url`, `wrapped_hls_url`, `native_hls_url`). Ba khoá đầu cho playlist có segment tên
`0.css`, `1.js`, `5.webp`, `6.png` và thân file mở đầu bằng PNG header `89 50 4E 47`; MPEG-TS thật bắt đầu ở
**byte 95**. Khoá `native_hls_url` mới là TS nguyên chất: byte đầu `0x47`, độ dài chia hết `188`. Kiểm chứng đã
cắt đúng: bỏ 95 byte đầu thì đọc ra PAT, PMT, chương trình 1, luồng video `0x1b` (H.264) PID 256, luồng audio
`0x0f` (AAC). Vì vậy rule luôn ưu tiên `native_hls_url`, chỉ rơi xuống các khoá kia khi trang đổi.
HHTQ (`references/09`) gặp cùng kiểu nhưng offset 271.

Server chặn request **không có User-Agent** (thiếu UA thì master, media playlist lẫn segment đều `403 text/plain`)
nhưng không đòi cookie lẫn Referer — giữ UA Chrome Android trong `header` là đủ.

### Nguồn video nước ngoài (`hongguoduanju.com`)

`hongguoduanju.json` là nguồn `bookSourceType: 4` đầu tiên **không phải site tiếng Việt** và cũng là nguồn đầu tiên
test giả thuyết "dịch ngược ra cách APK tải phim" ( installer VnttsDownload 1.2.6 / VietsubProMax 2.0.14, bóc
`app.asar` rồi đọc `backend/vntts-backend.exe`). Toàn bộ đo thật 06-12-2026:

- **Không có lớp chặn nào**: `hongguoduanju.com` trả `200` cả khi gửi `okhttp/4.12.0` lẫn khi **không gửi
  User-Agent**; CDN `v11-/v26-/v3-hgweb.qznovelvod.com` cũng vậy, `Accept-Ranges: bytes`, không Referer, không
  cookie, không chữ ký. Khác hẳn `downloads.vntts.site` (Cloudflare, phải giả lập TLS Chrome) và `tutienhoi.com`
  (thiếu UA là `403`).
- **Search là API JSON**: `GET /api/search/result/?query=<kw>&page=<n>` → `searchList` 10 kết quả,
  `totalCount` ~215, `totalPages` 22, `page=` phân trang thật. Nhưng máy chủ tiếng Trung nên từ khoá Việt/ASCII
  không khớp tên nào — server vẫn trả ~200 kết quả **gợi ý** (`đọc truyen`, `tu tien` đều có kết quả). Vì vậy
  nguồn này sống bằng tab Khám phá, không sống bằng Tìm kiếm.
- **Khám phá không có API**: dữ liệu nằm trong blob `>_ROUTER_DATA = {"loaderData":...}` của SSR. Rule tach blob
  bằng bộ đếm ngoặc `{}` có bỏ qua chuỗi (regex `.*?` tới `</script>` **chết** vì sau blob còn JS
  `Object.assign(_ROUTER_DATA.loaderData[e],r)`). `/category/real-drama`, `/category/ai-drama`,
  `/category/comic-drama`, `/category/comic` + 24 slug thể loại, `recommendList` 24 thẻ/trang,
  `pagination.totalPages` 34. `/category/comic/romance` → `404` (nhánh comic không có slug thể loại) nên tab
  truyện tranh để trần.
- **Mục lục chỉ có tập đã mở**: `seriesDetail.vid_list` = danh sách `item_id` xem được, `accessible_episode_cnt`
  đo được **3-5/100** và **3-5/1000** (con số này đổi theo thời điểm: cùng một phim đo buổi sáng ra 3, buổi chiều
  ra 5). Tập chưa mở **không xuất hiện ở bất kỳ đâu** trong `/detail`, `/player`, `/category`, `/api/search`
  — nên rule liệt kê đúng số tập xem được, không bịa tập rỗng.
- **Nội dung phải giai URL lúc mở tập**: `POST /api/video/protected/play-info {series_id, item_id, definition}`
  trả một trong hai dạng. `legacy_play_info.main_url` = **mp4 tiến độ** thật (`ftyp isom`, 720x1280,
  `Content-Range bytes 0-63/14015836`); `play_info` = **DASH tách luồng** (`media-video-avc1` +
  `media-audio-und-mp4a`, có `kid`, `player_access_key`, `init_range`/`index_range`) — Legado không ghép được hai
  luồng và nguồn không đụng vào lớp mã hoá, nên rule **bỏ hẳn `play_info`** và rơi sang
  `POST /api/video/protected/fallback-play-info {item_id}`: endpoint này trả `main_url` **mp4 trọn vẹn một tập**
  (`moov` faststart, 2 trak `avc1` + `mp4a`, `mvhd` = 178.86 s trên 11.7 MB, 360x640) chứ không phải đoạn 10 giây
  quảng cáo — phân biệt bằng cách loại URL chứa `/video/public/`.
- **Hạn URL**: `url_expire - server_time` đo được **2979-3716 s** (~50 phút), nên giá trị trả về chỉ dùng ngay,
  không lưu.
- `definition` duy nhất có hàng là `720p` (`480p`/`360p` cho DASH, `540p`/`1080p`/`270p`/`raw` → `400`
  `protected_playback_unavailable`; sai `series_id` kèm `item_id` → `403`).
- **Trần 5 tập là cửa tài khoản, không phải paywall — nguồn đã bật đường đăng nhập:** đo 14 series thì **14/14**
  có `pay_type: 0` (miễn phí) mà vẫn `accessible_episode_cnt = 5`, tức server giới hạn theo **phiên khách**, không
  theo giá tập. Item khoá cũng **không thể liệt kê vô danh**: 9 endpoint đoán đều `404`, sitemap không có URL
  `/player/` nào, `videoList` của trang player rỗng. Cách mở hợp lệ duy nhất là mang cookie đăng nhập — và fork này
  cho đi đường tắt: nghiệm trên máy cho thấy `java.get`/`java.post` của rule **dùng chung cookie jar với app**
  (app gọi `httpbin.org/cookies/set?hgtest=1` xong `java.get('https://httpbin.org/cookies')` thấy `hgtest=1`), nên
  nguồn bật `enabledCookieJar: true` và đặt `loginUrl = https://hongguoduanju.com/` (site không có route `/login`,
  form đăng nhập là modal trên trang chủ) — người dùng đăng nhập một lần trong app là các request sau của rule tự
  mang cookie. Đường biến nguồn (`{{hgcookie}}`) đã thử và bỏ: scope `@js:` không có `app`/`api`/`getVar`/`getCookie`,
  `{{var}}` chưa khai báo thì `ReferenceError`, mà `POST /saveBookSource` lại **lặng lẽ bỏ** `bookSourceVariable`,
  `variables`, `loginCheckUrl`. Sau khi bật jar, chạy lại cầu nối không thấy hồi quy: Search **10**, Khám phá
  `real-drama` **24**, Info + Toc **5**, Content vẫn ra `mime_type=video_mp4`. **Chưa đo được sau đăng nhập** — trần
  tập khi có tài khoản sẽ xác nhận ở lần đo kế.

Harness offline (`/tmp/hg/h.mjs`) chạy trên fixture đã lưu: **65/65 đỗ** (Search 10 thẻ + 8 field, Explore
5 fixture × 24 thẻ, Info 8 field × 2 phim, Toc 5 tập, Content 5/5 ra URL `qznovelvod.com` và range `206
video/mp4`). Nguồn đã được **cài vào app** qua cầu nối (`POST /saveBookSource`) và đo lại bằng
`bridge_debug.py`: Search `drama` **10** sách, Khám phá `real-drama`/`comic`/`ai-drama` mỗi tab **24** sách,
Info + Toc **5** tập, Content trả URL `v11/v3-hgweb.qznovelvod.com/...` (`mime_type=video_mp4`), tập thuộc series
truyện tranh (server từ chối với khách) thì trả `[KHO CHAY]`. Máy thật lộ một lỗi mà offline không thấy:
`java.post` từ chối `ConsString` của Rhino — phải flatten bằng `String(x).toString()` (`experience.md` §26).
Chưa xác nhận: người dùng bấm play thật trong app.

### Lượt 08-12: registry vBook đóng toàn bộ script — không giải mã, dựng nguồn Legado thay

Người dùng đưa `https://www.vbookext.me/api/registry/vbook-dfa74854.json` và xin "tải về giải mã … làm nguồn video
bằng nguồn này". Tải thật: registry **735 B** trỏ tới plugin.zip tên `hongguo` (**258 074 B**). Bên trong chỉ có
**1 348 B** `plugin.json` là đọc được — metadata thuần: `type: video`, `encrypt: true`, `regexp` cho
`/player/<digits>/<id>` và `detail?series_id=`, thang chất lượng `1080p,720p,540p,480p,360p,Cao nhất,Tiết kiệm`,
`DANMAKU_DEFAULT`. Còn lại **30 file `src/*.js`** là ciphertext, dấu vết duy nhất là bảng token `x0P1Xx/+`,
`x0P2Xx//`, `x0P3Xx/=`.

Đi tìm key qua ba nguồn công khai (đo bằng `raw.githubusercontent.com`, 08-12): bản sao `duongden/vbook` chỉ chứa
đúng `plugin.zip` đó, không có code giải mã; `faea726/vbook-extension-maker` **không có bất kỳ từ khoá crypto nào**
(công cụ chỉ đóng gói); `vbook-rule-tester-0.4.0.vsix` (`extension.js` **33 446 B**) cũng vậy. Pipeline thật nằm ở
`xycvip/HongGuoAPI`: `index.json` **557 B** khai `encoding "br+aes-256-cbc"`, `cipherSha256 17a65c06…`,
`plainSha256 e83741ff…`, version `v1.0.31`; `output/main.br` **216 053 B**, magic `HGJS`, byte phiên bản `1`, IV =
bytes 5..21; và workflow `decrypt.yml` / `pack.yml` ghi rõ **`key = SHA256(SCRIPT_KEY)`**, `SCRIPT_KEY` là **mã PIN
9 chữ số nằm trong GitHub secret riêng**. Không có key thì không có gì để giải, và dò 10^9 mã PIN là việc không làm.

Cửa thứ hai còn chắc hơn: định dạng không tương thích. Plugin vBook là JavaScript chạy trong engine của vBook —
`function execute(url,page)` trả `Response.success(...)` (theo `duongden/vbook/README.md` **9 383 B**, có sẵn
`fetch`, `Html.parse`, `Engine.newBrowser`, `load`, `sleep`), trong khi Legado chỉ chạy chuỗi rule + khối `@js:` Rhino
và **không có API Response nào**. Một registry do đó không convert trực tiếp thành `BookSource` được — phải viết lại.

Hướng đã chọn: dựng lại chính catalog đó bằng nguồn Legado sẵn có cho cùng site (`hongguoduanju`), đo thật từng
endpoint trên máy — xem mục dưới. Kiến trúc tham chiếu còn lại của vBook (nếu sau này cần): `duongden/HongGuoTV`
(Kotlin, 207 blob) có `ScriptUpdate.kt` chỉ kênh tải script, `JsScriptUpdater.kt`, `VendorConstants.kt`, và
`MediaCrypto.kt` **48 862 B**.

### Lượt 08-12: đường `/video/public/` chỉ là 10 giây, và thứ tự giai URL lại

Quy tắc cũ **loại** mọi URL chứa `/video/public/`. Hôm nay đi ngược lại một bước rồi mới thấy vì sao: khi thử
dựng nguồn từ registry vBook, `POST /api/video/protected/play-info` và `.../fallback-play-info` gọi từ sandbox trả
`400` với body `{"error":"protected_playback_unavailable"}` / `{"error":"public_fallback_unavailable"}` (42 và 39 byte),
nên tưởng là hết đường. Cùng hai cú POST đó chạy **trên máy** (qua cầu nối, `java.post` của rule, chung cookie jar với
app) lại trả `200`. Hai endpoint gắn phiên/IP — nguồn này chỉ sống trong app.

Trong lúc đó trang player lộ ra một đường không cần phiên: `/video/public/<item_id>/360p.mp4`, xuất hiện **3 lần**
trong HTML (`contentUrl` JSON-LD, `<video src>`, `<noscript><a>`) và mọi request đều thật — 3 series × tập đầu:
`206 video/mp4`, `bytes 0-1/1306240`, `574439`, `1011501`; `moov` ở byte **36** (faststart), `avc1` + 2 `trak`.
Nhưng mở rộng `mvhd` thì `timescale 1000`, `duration 10000` = **đúng 10.0 giây**, trong khi `publicVideoSeo.durationSeconds`
của cùng tập là **248.756**. Đó là bản xem thử. Đo thêm 5 tập của một phim: cả 5 đều có `360p.mp4` (206) nhưng
`540p`/`720p` → `404`, và `publicVideoSeo.available` chỉ `true` ở **tập đầu** — vậy không được dựa vào cờ đó.

Thứ tự giai URL chốt lại (đo đủ từng nhánh trên máy): `fallback-play-info` → `legacy_play_info.main_url` →
`play_info.main_url` (trừ URL chứa `media-video-avc1` vì DASH tách luồng) → **cuối cùng** mới tới `/video/public/`
và kèm toast báo "chỉ bản xem thử ~10 giây". Bằng chứng nhánh một là cả tập: `content-length` **18 536 692**,
`content-type video/mp4`, `accept-ranges bytes` — phải đọc **header**, vì `java.get` của app cắt body ở
~2 001 150 byte nên đếm độ dài chuỗi sẽ nhầm là file nhỏ.

Rule dính lại chính cái bẫy `ConsString` đã ghi ở §26: bản viết mới truyền thẳng chuỗi nối vào `java.get`/`java.post`
( kể cả giá trị trong map header), Rhino ném `java.lang.ClassCastException: org.mozilla.javascript.ConsString cannot
be cast to java.lang.String`, `catch` ăn mất, và rule **rơi sang nhánh lỗi trong 0 ms** — nhìn như "server từ chối"
chứ không phải lỗi code. Probe tách từng kiểu gọi mới lộ: `java.get(url, object-literal)` **206**,
`java.get(url, HashMap)` **206**, `java.get(url)` một tham số → **`Cannot find function statusCode`** (trả chuỗi), và §34 đo tiếp cho thấy chuỗi đó
**rỗng** (`len=0`, 2 ms, không lỗi) — tức bản một tham số không phải HTTP, dùng để "thăm" URL là luôn ra kết quả giả,
`java.ajax(url)` tải **1 306 240 byte** (đừng dùng để thăm hỏi), `java.post` với cả hai kiểu header đều **200**.
Vì vậy hàm `SS()` giờ bọc **mọi** chuỗi đi vào Java, kể cả trong `HM()`.

Chạy lại cầu nối với bản chốt: Search `drama` **10** sách, Info (phim 103 tập, mở miễn phí 5 tập, nhãn phụ
`103 tap / mo mien phi 5 tap`, mục cuối `Tap 1-5 / 103`), Toc **5** tập, và cả 5 tập đều trả URL
`v3-/v11-/v26-hgweb.qznovelvod.com/…&mime_type=video_mp4`; tập không tồn tại trả `[KHO CHAY]`.
File **27 885 → 29 864 B**, `ruleContent` 2 111 → **2 621** ký tự,
`bookSourceComment` 2 177 → **3 635**, `exploreUrl` **4 559** không đổi.

### Chọn kiểu sắp xếp khi tìm kiếm (`sangtacviet`, 07-12)

Site `sangtacviet.com` có dropdown sắp xếp trong form tìm kiếm (mới nhất, mới cập nhật, **lượt đọc tổng**, lượt đọc
tuần, lượt đọc ngày, lượt thích, lượt theo dõi, lượt đánh dấu). Nguồn cũ ghim một URL không `sort`, nên trong app kết
quả luôn ra theo thứ tự "vừa có chương mới" và người dùng không chọn lại được.

Đo 07-12: endpoint `/io/searchtp/searchBooks` nhận `sort` **đồng thời** với `findinname`; với cùng một từ khoá, cả 9
kiểu đều trả **48** card nhưng sách đầu tiên và kích thước đáp án khác nhau — sort có hiệu lực thật.

Ba cách nối từ sort vào app, cả ba đều thử trên máy thật:

| Cách | Kết quả trên APK |
|---|---|
| `searchUrl` nhiều nhãn `Nhan::URL&&…` | **Chết.** App chỉ chạy URL đầu tiên; fork không có chỗ chọn sub-source trong màn hình Tìm kiếm. Debug bridge parse được chuỗi nhãn nên log không lộ lỗi này. |
| Biến nguồn (`variableComment` kiểu `radio`) + `{{sortmode}}` trong URL | **Chết.** `ReferenceError: "sortmode" is not defined`, kể cả khi đã khai báo giá trị mặc định. |
| Biểu thức `{{…}}` đọc `key` ngay trong `searchUrl` | **Sống.** Lựa chọn nằm ở đuôi từ khoá. |

Cơ chế đang dùng: gõ `truong sinh#tuan` → `#tuan` bị cắt khỏi `findinname` và thành `sort=viewweek`. Không ghi gì =
**`sort=view` (tổng lượt đọc)** — tức thứ tự mặc định của nguồn này đã đổi theo yêu cầu của người dùng; muốn như cũ thì
gõ `#khong`. Bảng tag: `tong` · `moi` · `capnhat` · `tuan` · `ngay` · `thich` · `theo` · `dau` · `khong`; tag lạ bị bỏ
qua nên từ khoá có dấu `#` không hỏng tìm kiếm.

Kiểm chứng (07-12, cầu nối + site đối chiếu từng cặp): `truong sinh` → "Bắt đầu trường sinh vạn cổ…" = site
`sort=view`; `truong sinh#tuan` → "Trường sinh tu tiên, từ vẽ phù bắt đầu" = `sort=viewweek`; `truong sinh#khong` →
"Nguyệt tìm táng Aigues lệ…" = không sort; `tu tien#moi` → "Tu tiên: Ta dựa vào thu về phế phẩm thành Thánh" =
`sort=new`. Save 200, đọc lại DB: `searchUrl` 719 ký tự, không còn `::`/`&&`, 66 tab khám phá nguyên vẹn,
`customOrder: 11`. `catalog.py validate` → `OK: 0 errors, 0 warning(s)`. Chưa xác nhận: cú gõ `#tag` bằng bàn phím
thật của người dùng. Chi tiết `.agents/skills/legado-source-kit/experience.md` §27 (đính chính) và §28.

### Khám phá cho nguồn đã cài sẵn (`twkan`, 07-12)

`twkan.com` (Tai Wan Xiao Shuo Wang, truyện chữ tiếng Hán) **đã có trên máy từ trước** và chạy được Tìm kiếm / Đọc, nhưng
`enabledExplore: false` kèm `exploreUrl` rỗng — nghĩa là màn Khám phá của nguồn này trống. Việc cần làm chỉ là dựng
tab, không phải viết lại rule.

Trở ngại lớn nhất: **sandbox không tới được site**. Năm User-Agent khác nhau gửi straight đều nhận `403` từ
Cloudflare, nên mọi khảo sát phải chạy trên máy thật qua cầu nối debug (`experience.md` §29 mô tả kỹ thuật đo).

Khuôn danh sách rút về **một** pattern: `https://twkan.com/novels/<loai>_<the loai>_<trang thai>_<trang>.html`

| Tham số | Giá trị đo được |
|---|---|
| `loai` | `newhot` (mới nóng), `weekvisit` (lượt đọc tuần), `allvote` (đề cử), `ticket` (vé tháng) |
| `the loai` | `0` = mọi thể loại, `1`..`10` theo menu của site (huyền huyễn, võ hiệp, đô thị, lịch sử, khoa huyễn, game, linh dị, ngôn tình, đồng nhân, khác) |
| `trang thai` | `0` = đang tiếp diễn, `1` = hoàn thành |
| `trang` | từ `1`, mỗi trang **30** thẻ `<li>` (trang tìm kiếm là **48**) |

`ruleExplore` vì thế là CSS thuần — `#article_list_content li` cho danh sách, `h3@text` tên, `h3 a@href` link,
`.labelbox@label.0@text` tác giả, `.labelbox@label.1@text` trạng thái, `.zxzj a@text` chương mới, `img@data-src||img@src`
bìa, `ol@text` giới thiệu; **0** khối `@js:`. `exploreUrl` dựng dạng mảng 25 object `{title,url,style}` với
`layout_wrapBefore` ở tab đầu mỗi nhóm để app vỡ ra ba hàng.

Đo trên máy sau khi `--save` (07-12): 5 tab xếp hạng + tab thể loại 1/5/10 (hai trạng thái) đều **30** sách; tab
linh dị (7) **5** sách vì đúng số truyện site có; `newhot_1_0_1.html` mở đầu bằng `128095` còn `_2.html` mở đầu bằng
`128088` nên `{{page}}` phân trang thật; chuỗi Info → Toc → Content thông suốt (truyện `9486` mục lục **1742**
chương, lấy được đoạn văn thật); tìm kiếm từ khoá gốc của site vẫn **20** kết quả, không hồi quy.

Một tác dụng phụ phải nói rõ: **cầu nối HTTP không giữ `bookSourceName` có chữ Hán**. Bản đang chạy trên máy có tên
gốc là chữ Hán; đẩy file chứa tên đó lên thì `POST /saveBookSource` vẫn báo `200` nhưng DB trả về nhãn suy từ domain
(`Twkan`), trong khi `bookSourceGroup` chữ Hán và 25 nhãn tab có dấu vẫn nguyên. File trong repo vì thế ghi `Twkan`
đúng như máy; muốn hiển thị tên gốc thì đổi tay trong app (đừng đẩy lại qua cầu nối). Chi tiết `experience.md` §29.

### Việt hoá nguồn đang cài trong app (`alicesw-com`, 08-12)

Yêu cầu: dịch nguồn `www.alicesw.com` **bản mà APK đang cài** sang tiếng Việt, kể cả màn đăng nhập. Bản này **không**
phải `alicesw.json` trong repo — file đó lấy từ `novela-md3`, trỏ domain `.tw`, 24 trường, không có `jsLib` / `loginUi`.
Bản trên máy là giống "luồng" (đa domain + tự đổi tuyến) với `jsLib` 3 510 ký tự, `loginUrl` 13 730 ký tự,
`loginUi` 25 mục, tổng 28 trường. Hai nguồn cùng tồn tại nên repo giữ cả hai: `alicesw.json` (`.tw`, nguyên trạng) và
`alicesw-com.json` (`.com`, mirror của máy, đã Việt hoá).

Cách làm: script thay chuỗi **có kiểm soát** — mỗi literal cũ phải tồn tại đúng số lần dự kiến, sai là dừng, nên không
có chuyện "dịch hụt" âm thầm. Số cặp đã áp dụng: `bookSourceComment` 12, `variableComment` 1, `jsLib` 2,
`exploreUrl` 31, `loginUi` 25 nhãn, `loginUrl` 61, `ruleBookInfo` 27, `ruleContent` 3, `ruleToc` 3, `ruleSearch` 1,
`ruleExplore` 1. Kết quả: **0** chữ Hán ngoài `jsLib` (còn **110**, tất cả nằm ở **khoá tra** của từ điển
`ASW_vi` — xoá là mất khả năng dịch tên thể loại lấy từ API).

Ba chỗ phải **trùng chuỗi tuyệt đối** vì màn đăng nhập khớp theo tên ô nhập, không khớp theo thứ tự cũng không
báo lỗi khi lệch:

```text
loginUi[i].name (type text/password)  ==  r["<ten>"] trong loginUrl      -> khop het 5/5
                                 so["<ten>"] trong ruleBookInfo.init -> chi 1 khoa: ID truyen
```

Đủ **5** khoá (`Trang công bố URL…`, `Tên đăng nhập / Email`, `Mật khẩu`, `ID truyện`, `Nhãn tự chọn ở Khám phá…`) —
năm cái này xuất hiện y hệt ở `loginUi` và `loginUrl`; riêng `init` chỉ ghi một khoá (`ID truyện`) vào bản đồ thông tin
đăng nhập để điền trước. Sửa chữ ở một phía là phía bên kia đọc ra rỗng: form mất dữ liệu, hoặc mất luôn phần điền
trước ID truyện.

Biểu tượng bị gỡ theo bảng ký tự (emoji + ký hiệu + variation selector) áp cho `exploreUrl`, `loginUi`, `loginUrl` và
mọi rule. Chỉ giữ ký tự có chức năng: dấu phẩy rộng `U+FF0C` trong `split` nhãn tự chọn, dấu `·` nối thể loại, hai ký
tự cây `U+250C` / `U+2514` của khối bình luận. Dấu hiệu "tuyến đang dùng" trên nút nguồn chuyển từ `U+2714` sang `*`.

Tab Khám phá dịch bằng từ điển `ASW_vi` thêm vào `jsLib`: **nhãn** đổi sang tiếng Việt còn **URL** vẫn mang
`category_id` / block id / tag gốc, nên bấm tab không đổi hành vi. Ngược lại **có ý không dịch** chip `kind` trong
thẻ truyện: chạm vào chip là app gửi đúng chuỗi đó đi tìm kiếm, mà từ khoá tiếng Việt thì site trả **0** kết quả
(đã đo). Đây là lựa chọn, không phải sót.

Lỗi bắt được khi đọc lại rule: `kind` kiểm `d.publish_status === "completed"` trong khi API trả `publish_status` luôn
là `public` và trạng thái truyện nằm ở `d.status` — mọi truyện đều bị ghi "đang tiếp diễn". Đã sửa thành kiểm cả hai
trường; đo lại trên máy: truyện `50684` ra "Đã hoàn thành", truyện `30330` vẫn "Đang tiếp diễn".

Cũng đo được `/api/v1/search/hot` trả `404 page not found` trên **cả ba** tuyến, nên khối "Nhãn phổ biến" không bao
giờ render — lỗi có sẵn của nguồn (được `try/catch` nuốt), không do đợt dịch.

Đo trên máy sau khi `--save` (08-12): `POST /saveBookSource → 200`; Tìm kiếm từ khoá gốc của site **20** sách; tab xếp
hạng động **20** sách; tab kho sách **20**; chuỗi Info → Toc (**13-14** chương) → Content ra đoạn văn thật;
`node --check` **17/17** khối JS sạch. `bookSourceName` có dấu tiếng Việt **sống sót** qua cầu nối (khác §29 — chỗ đó
chỉ chữ Hán bị thay), nên repo ghi `Alicesw - Ái Lệ Thư Ốc` đúng như DB.

### Màn đăng nhập có ô tài khoản + dòng trạng thái ở Khám phá (`sang-tac-viet`, 08-12)

Người dùng muốn `sangtacviet` làm được hai việc: **màn đăng nhập có ô tài khoản / mật khẩu** rồi bấm Đăng nhập,
và **Khám phá hiện tên nhân vật + cảnh giới** khi đã có phiên (kiểu mà `alicesw` đang làm).

**Bài học đầu tiên của đợt này là về base, không phải về JS.** Repo đang giữ một bản `sangtacviet` khác hẳn bản
trong APK: `bookSourceUrl` là `https://sangtacviet.com` trong khi máy chạy `http://14.225.254.182` (miền gốc,
và cũng là giá trị `select` trong `loginUi`). Đối chiếu từng trường: **15/25** trường khác nhau (`header`,
`ruleExplore`, `ruleSearch`, `ruleToc`, `ruleContent`, `ruleBookInfo`, `searchUrl`, `loginUi`, `variableComment`,
`bookSourceComment`, `customOrder`, `lastUpdateTime`…), tức bản trong repo **không** phải bản người dùng đang đọc — đúng cái bẫy §30 ("khi người dùng nói nguồn trong app, đọc DB trước"). Đợt trước `705d90f` dựng lại lane từ file
miền `sangtacviet.com` nên build V4 (IP + `server select` + từ điển tên) bị mất khỏi repo. Vì vậy:
**`legado/books/sang-tac-viet.json` giờ là gương của DB máy** (20 578 B → 38 085 B), mọi sửa đổi làm trên bản đó.

### Đăng nhập: form dựng xong, rồi bỏ vì web chặn bằng captcha

`POST <mien>/index.php` với thân `ajax=login&ngmar=lgin&username=<tk>&psw=<mk>` và
`Content-Type: application/x-www-form-urlencoded` (đọc thẳng từ `loginstv()` trong trang chủ). web trả một trong
ba dạng: `success`, `captcha`, hoặc **câu chữ tiếng Việt** giải thích lý do. Trang web chỉ mở modal
`href='#' onclick='openloginmodal()'` — không có trang `/login` riêng (`/login` và `/dang-nhap` đều `404`).

Đo trên máy thật (key Khám phá, `java.post` chạy trong app, đúng mạng của người dùng, dùng chính credential đã
nhập vào form): **`POSTCODE=200` + `POSTBODY=captcha`**. Sandbox cũng ra `captcha` trên cả hai miền. Nghĩa là web
đòi captcha **trước cả khi kiểm mật khẩu**, nên không có đường đăng nhập thuần HTTP từ form. Kết luận thiết kế:

Chốt thiết kế (người dùng quyết sau khi thấy captcha): **bỏ hẳn ô tài khoản / mật khẩu và nút Đăng nhập**, vì
đường đó không bao giờ đi tới `success`. Màn đăng nhập hiện tại là **4 mục** (từ lượt tách hai nguồn 08-12, ô
"Ngôn ngữ đọc" đã bỏ — xem mục "Tách nguồn" bên dưới):

| Mục | Kiểu | Vai trò |
|---|---|---|
| Mở web để đăng nhập | `button` (cả hàng) | `java.startBrowser(mien + '/')` — trang web hiện ra **trong app**, người dùng tự điền tk/mk và tick ô captcha ở đó; cookie rơi thẳng vào jar của app nên các rule đọc được luôn |
| Kiểm tra đăng nhập | `button` (2 nút 1 hàng) | gọi `GET <mien>/user/0/`, in tên nhân vật + cảnh giới + miền ra toast |
| Đăng xuất | `button` (2 nút 1 hàng) | `POST <mien>/index.php` thân `ajax=logout` (server trả đúng `success`) rồi `source.removeLoginInfo()` |
| Tên miền | `select` | giá trị `server` mà `header` và `exploreUrl` đọc để dựng URL |

Nút "Đăng nhập" **mặc định của màn hình** (cái app sinh ra khi lưu form) là chỗ duy nhất lưu `select`: nó chạy
`login()` = `SETL(LV())` (ghi ngôn ngữ cố định + miền đang chọn xuống DB) rồi `STV_check(false)` — đang có phiên thì
báo tên + cảnh giới + ngôn ngữ, chưa có thì **chỉ báo**, không tự mở web nữa (lượt v7, xem mục "Tắt việc tự mở
trình duyệt" bên dưới). Muốn mở web thì bấm hẳn vào nút "Mở web để đăng nhập".

Hai thứ phải giữ lại từ bản form: `java.post` vẫn cần header `HashMap` cho cú `ajax=logout`, và **không** có
`java.clearCookie` nên nếu bỏ cú logout đó thì phiên vẫn sống y nguyên trong cookie jar dù form đã sạch.

### Xếp hàng trong màn đăng nhập: hai mục 50% không bao giờ chung một hàng

Người dùng yêu cầu "Kiểm tra đăng nhập" và "Đăng xuất" nằm song song. Bản trước đặt
`style.layout_flexBasisPercent: 0.5` cho cả hai — trên máy chúng vẫn thành hai hàng. Lý do nằm ở mã màn
đăng nhập (bản Legado công khai cùng khuôn với fork đang cài: `SourceLoginDialog.kt`, `dialog_login.xml`,
`item_fillet_text.xml`, `FlexChildStyle.kt`):

- Container là `FlexboxLayout` với `flexDirection=row`, `flexWrap=wrap`, `padding=3dp`,
  `showDivider=middle` và divider **8dp**; mỗi mục nút mang `layout_margin=3dp`.
- `style` của `loginUi` được áp **thật**: `FlexChildStyle.apply(view)` ghi `flexGrow`, `flexShrink`,
  `alignSelf`, `flexBasisPercent`, `isWrapBefore` vào `FlexboxLayout.LayoutParams`.
- Nhưng Flexbox cắt hàng theo **kích thước giả định** (basis + margin) **trước** khi grow/shrink:
  `0.5 + 0.5` đã chiếm hết chiều ngang, cộng thêm margin của hai nút và một divider 8dp ⇒ luôn tràn
  ⇒ mục thứ hai bị đẩy xuống hàng mới. Hai mục chung hàng thì tổng basis phải **dưới** 100% trừ chỗ
  cho margin + divider.

Bản chốt bỏ `layout_flexBasisPercent` ở hai nút, chỉ giữ `layout_flexGrow: 1` (nút đầu thêm
`layout_wrapBefore` để tự xuống hàng sau nút "Mở web để đăng nhập"). Hàng dựng theo **bề rộng nội dung**:
"Kiểm tra đăng nhập" ~156dp và "Đăng xuất" ~93dp, tổng ~269dp + 20dp margin/divider vẫn nhỏ hơn ~322dp khả
dụng trên màn 360dp, nên hai chip cạnh nhau và `flexGrow` chia nốt phần dư; tăng cỡ chữ cũng không bị cắt
như khi nhét percent cố định. Mục cần **trọn hàng** (nút mở web, hai `select`) giữ `layout_flexBasisPercent: 1`
+ `layout_wrapBefore`: đứng một mình nên `flexShrink: 1` co lại vừa khít, không tràn.

Độ tin cậy: phần trên suy từ mã bố cục + số dp và từ quan sát của chính người dùng (hai nút vẫn chồng nhau
dù đã đặt 0.5/0.5), chưa có ảnh màn hình sau khi sửa — bước chốt là người dùng nhìn lại trên máy.

### Chọn ngôn ngữ đọc: một `select`, và kênh lưu thật là `loginInfoMap`

Bản cũ có hai nút ("Đọc chữ Hán gốc" / "Đọc tiếng Việt"). Theo yêu cầu của người dùng, hai nút đó thành **một
`select`** tên `lang` (`chars: ["Tiếng Việt", "Tiếng Trung (chữ Hán)"]`, mặc định tiếng Việt). Ba ràng buộc đo trên
máy trong lượt này quyết định thiết kế:

| Đo được | Hệ quả |
|---|---|
| `source.putLoginInfo(JSON.stringify({...}))` **chạy được và ghi xuống DB thật** (lần sau mở vẫn thấy), còn `putLoginInfo(k, v)` hai tham số thì `InternalError: Can't find method ...putLoginInfo(string,string)` và `putLoginInfo(HashMap)` **thành công nhưng ra map rỗng** | muốn ghi phải dùng đúng dạng chuỗi JSON, và nó **thay cả bản đồ** — phải ghi đủ `{server, lang}` một lần |
| `getLoginInfoMap()` trả **bản copy**: `m.put('lang','x')` không ném lỗi nhưng lần đọc lại vẫn `null` | sửa tại chỗ vô nghĩa, phải ghi qua `putLoginInfo` |
| `java.put(k, v)` / `java.get(k)` **có thật** (`java.get(url)` một tham số trả chuỗi rỗng, tức đây không phải HTTP) nhưng **không sống qua hai lượt phân tích**: viết trong rule thì lượt sau đọc `''` | hai nút ngày trước chỉ ghi được vào vùng nhớ tạm của màn hình đăng nhập — muốn chắc chắn thì ghi cả `loginInfoMap` |
| `source.removeLoginInfo()` xoá **sạch** map (không có overload một tham số — `removeLoginInfo('psw')` là `InternalError`) | nút "Đăng xuất" phải đọc `server` + `lang` **trước** khi xoá rồi ghi lại, nếu không người dùng mất cả tên miền lẫn ngôn ngữ đã chọn |

Thứ tự ưu tiên mà `ruleContent` dùng ở bản v5 (`STV_lang`/`LV()` trong `loginUrl` giống hệt): **biến nguồn**
(`source.getVariable()`, nhập tay `"zh"`) → **`select` `lang`** → **`java.get('stv_lang')`** (di sản) → tiếng Việt.
Nhãn được khớp theo chuỗi con `trung` / `hán` / `zh` / `chinese` sau khi lowercase, nên `Tiếng Trung (chữ Hán)` rơi
vào nhánh chữ Hán. **Chính thứ tự này là chỗ gây ra lỗi người dùng báo** — xem mục "Tách nguồn" bên dưới.

Chứng minh cuối-to-end trên máy, cùng một chương (`/truyen/uukanshu/1/140970/73874`), chỉ đổi giá trị trong map:
`lang=Tiếng Trung (chữ Hán)` → rule log `v=[Tiếng Trung (chữ Hán)]` và chữ trong chương ra nguyên chữ Hán; đổi về
`lang=Tiếng Việt` → cùng chương đó ra bản dịch. Probe: `references/06`, file sinh `/tmp/stv_p17.py`.

### Cache từ điển tên riêng: vì sao mỗi chương không đáng phải tải lại 180 KB

Lượt đo tải ("test xem độ tải ổn định rồi thiết kế cho nguồn") cho thấy phần nặng nhất của một chương **không phải**
trang chương mà là **bảng từ điển** `namesys.php?host=&book=`: **180 344 B** thô, **13 269 B** sau khi
`JSON.stringify`, **704** mục — trong khi thân chương chỉ vài KB. Nghĩa là đọc 10 chương của cùng một truyện là 10 lần
chở lại nguyên bộ từ điển. Thiết kế chốt (đang nằm trong `ruleContent` của `sang-tac-viet.json`):

| Yếu tố | Giá trị đã đo / chốt | Lý do |
|---|---|---|
| Chỗ chứa | `loginInfoMap`, khoá `ns_<host>_<bookid>` | đây là map duy nhất rule vừa đọc vừa ghi được và **sống qua hai lượt phân tích** (`java.put` thì chết — xem mục trên) |
| Định dạng | `"<timestamp>|<json>"` một chuỗi | `putLoginInfo` chỉ nhận chuỗi JSON của **cả** map, không có bản hai tham số |
| TTL | **43 200 000 ms** (12 giờ) | từ điển tên riêng của một truyện gần như không đổi; 12 giờ là đủ một buổi đọc dài |
| Nhận cache | `typeof` từng giá trị, **đếm xong mới nhận**, ngưỡng `_nk>32` | payload hỏng/không phải object/khoá chứa `\|` mà nhận bừa thì văn bản ra lộn xộn còn chết hơn là gọi lại |
| Tường lửa thời gian | `OVER(9000)` chặn cú gọi từ điển, `att<3` cho vòng thử lại base | nguồn không bao giờ treo cả chục giây chỉ để lấy từ điển |
| Ghi lại | copy mọi khoá **không** đầu `ns_` rồi mới `putLoginInfo` | cú ghi thay cả bản đồ; ghi thiếu là mất `server` của người dùng |
| `concurrentRate` | **để trống** (khoá không tồn tại trong file) | đặt giá trị khác rỗng là fork tự nhịp ~1,5 s cho **mọi** request (đo trên máy), tức chậm cả cụm nguồn |

Kết quả đo trên máy: khi cache HIT, văn bản **giống hệt** bản không cache (`OUT len` và hash FNV như nhau trên cả nhánh
Việt lẫn nhánh Hán) và mỗi chương **bớt một request ~180 KB**. Một cái bẫy Rhino chỉ máy thật mới lộ: `return` ở cấp
cao nhất của khối `@js:` nổ `EvaluatorException: invalid return` ngay lúc compile, còn `new Function` của Node thì im
lặng — khối này phải để biểu thức cuối làm giá trị hoàn thành. Chi tiết lượt đo: `../.agents/skills/legado-source-kit/experience.md`
§31 Vòng 5.

### Tách thành hai nguồn: vì sao `select` không đủ, và cookie jar mới là thủ phạm

Người dùng báo: "lâu lâu tôi đặt tiếng Việt mà nó vẫn hiển thị tiếng Trung". Đo trên máy 08-12 qua cầu nối, cùng
một chương (`/truyen/fanqie/1/7590221243043826712/7590221427400262168/`), bằng bản rule có log tỉ lệ chữ Hán:

| Đo được | Hệ quả |
|---|---|
| `java.getCookie('http://14.225.254.182')` trả `transmode=chinese; mac_tt=true; …` — jar của app **đang nhiễm** bản gốc | sau một lần đọc chữ Hán, mọi request tiếng Việt trên cùng miền vẫn nhận chữ Hán |
| Viết `document.cookie='transmode=;max-age=0'` trong `java.evalWebView` rồi đọc lại jar: **vẫn nguyên** `transmode=chinese` | WebView và cookie jar là **hai kho riêng**; luật cũ "cookie rơi từ WebView về jar" là sai, WebView không chảy ngược |
| Gửi tay header `Cookie: … lang=vi; transmode=;` cho cú `sajax=readchapter`: tỉ lệ chữ Hán **79% → không giảm** (log `zifix none 79`) | app **nối cookie của jar vào SAU** header của rule nên jar thắng; không có cách nào ghi đè từ rule |
| `java.clearCookie` **không tồn tại** (đã ghi ở trên), `settransmode(mode)` trong trang chỉ là JS client-side (`document.cookie=…`, hết trang là xong) | rule **không xoá được** cookie gây nhiễm |
| Cùng chương đó trên mirror `https://dns1.stv-appdomain-00000001.org` (jar **trống**): `OUT len=8003 h=4216467092 cjk=0 ap=26` | host khác = jar khác. Đây là cái van duy nhất rule vặn được |

Vì cookie jar lưu theo **host** chứ không theo nguồn, nên hai nguồn chung một miền sẽ **chung cả vết nhiễm**;
`loginInfoMap` riêng chỉ giải quyết được phần nhãn. Thiết kế chốt:

- **Hai nguồn, hai ngôn ngữ cố định.** `sang-tac-viet.json` luôn bản dịch, `sang-tac-viet-cn.json` luôn chữ Hán.
  Bỏ hết kênh đoán ngôn ngữ: không `source.getVariable()`, không `loginInfoMap['lang']`, không `java.get('stv_lang')`,
  không ô chọn trong `loginUi`, bỏ luôn `variableComment` (25 → **24** khoá). Nhầm ngôn ngữ bây giờ chỉ còn cách
  chọn sai nguồn, và app hiện rõ tên nguồn trên kệ.
- **Bản Việt ưu tiên mirror sạch** (`dns1` rồi mới tới trục IP), và **tự xoay miền**: mỗi lần đọc xong rule đếm tỉ lệ
  chữ Hán trong văn bản thô (`CJKR`), >20% là đánh dấu miền đó vào `_bad` rồi thử miền kế tiếp; hết miền thì giữ kết
  quả ít chữ Hán nhất (`_best`) thay vì báo lỗi, nên truyện chưa dịch vẫn đọc được.
- **Bản Hán** giữ nguyên nhánh `transmode=chinese` (WebView + header) và **bỏ khối lấy từ điển** vì bản gốc không áp
  từ điển. (Lượt v8 ngày 15-12 bản Việt cũng bỏ khối này: hiện `ruleContent` bản Việt **9 058** ký tự, bản Hán
  **10 430** ký tự — bản Hán lớn hơn **1 372** do còn bước ghép thẻ lấy chữ Hán.)

Chạy thật trên máy (probe `/tmp/stv_p34.json` = bản Việt, `/tmp/stv_p42.json` = bản Việt ép trục IP nhiễm trước,
`/tmp/stv_p35.json` + `/tmp/stv_p43.json` = bản Hán):

| Probe | Kết quả |
|---|---|
| Việt, mirror đứng đầu | `len=8003 h=4216467092 cjk=0 cjkRaw=0 nk=252 ap=26 t=1881ms`, log xoay miền **rỗng** |
| Việt, ép trục IP nhiễm đứng đầu | `len=8003 h=4216467092 cjk=0 ap=26 t=3623ms dbg=zh 79 @4.225.254.182` — **hash và độ dài y hệt** bản kia, tức xoay miền cứu được đúng bản sạch |
| Hán, trục IP | `len=2296 cjk=85 cjkRaw=82 nk=0 ap=0` |
| Hán, chỉ mirror (jar trống) | `len=2419 cjk=83 cjkRaw=80 nk=0 ap=0` — bản Hán tự bật chữ Hán, **không ăn may** từ cookie |
| Hồi quy | Tìm kiếm `trường sinh` → **48** sách; Toc qua `index.php?ngmar=chapterlist` → **1147** chương, chương đầu "Thứ 1 chương Liều nó cái thiên hoang địa lão!"; chuỗi Info → Toc → Content chạy suốt; Khám phá (`Mới::…searchBooks?sort=new`) → **48** sách |

Cài cả hai nguồn vào máy qua `POST /saveBookSource`, xác minh `GET /getBookSource` cho từng địa chỉ: **DB khớp file
từng khoá** (24/24). Dọn **9** hàng probe (`/p34`…`/p43`) khỏi máy: **27 → 18** nguồn.

**Captcha không nhúng vào màn form được**, chỉ hiển thị trong trình duyệt app mở ra: thứ `loginUrl` với tới là
`java.startBrowser` (cửa sổ riêng) và `java.evalWebView` (WebView ẩn, `loadDataWithBaseURL` trang trắng, timeout
10 s — xem `references/01` §E), mà widget lại cần người thật bấm trong trang thật. Cũng không viết script tự giải
ô xác minh (`references/11` §D).

Ràng buộc của fork đo được trong lượt này (`typeof` ngay trên máy):

| Ràng buộc | Hệ quả |
|---|---|
| `java.post(url, body, header)` **không nhận object JS**: `ClassCastException: org.mozilla.javascript.ConsString` | phải dựng `new Packages.java.util.HashMap()` và bọc `String()` mọi giá trị nối chuỗi |
| `bookList` dạng `@js:` phải trả **ArrayList thật** | chuỗi JSON hay mảng JS đều chết (`String cannot be cast to java.util.List`) — y như §29 đã ghi cho `chapterList` |
| `java.post` và `java.get(url, headers)` trả **Response object của Jsoup**, còn `java.ajax(url)` và `java.get(url)` **một tham số** trả **chuỗi** | helper POST phải lấy `.statusCode()` và `.body()` — `String(r)` của post là `[object Object]`, nên bản đầu so khớp `success` fail trong im lặng. Đo chốt 09-12 (`experience.md` §34): bản một tham số **không gọi HTTP**, trả chuỗi **rỗng** `len=0` trong 2 ms mà không lỗi, nên đừng dùng nó để thăm URL; và non-2xx **ném** `HttpStatusException`, mã lỗi chỉ lấy được từ `String(e)` |
| `java.clearCookie`, `java.refreshExplore`, `refreshContent`, `refreshBookInfo`, `copyToClip` **không tồn tại** | mọi lời gọi kiểu này phải bọc `try/catch` và toast phải nói thật — `alicesw` cũng đang gọi `refreshExplore` trong `try/catch` nên không ai thấy chết. Muốn "đăng xuất" thật thì gọi endpoint logout của chính site |
| `java.startBrowser(url, title)` **có** (`typeof` = `function`, `.length` = `0` vì Java method overload) | đó là đường duy nhất để người dùng tự giải captcha trong app; khối login gọi nó mà không nổ, nhưng chưa ai nhìn màn hình để xác nhận cửa sổ hiện ra |
| `java.getCookie`, `getVerificationCode`, `notify`, `readFile` thì có | ghi lại để đừng đi probe lần nữa |
| `source.getLoginInfoMap / putLoginInfo / removeLoginInfo / getLoginInfo / removeLoginHeader / getVariable` đều có | đủ để màn hình lưu `server` + `lang` và xoá sạch credential bằng một cú `removeLoginInfo()` — nhưng chỉ khi gọi đúng hình: xem mục chọn ngôn ngữ ở trên |


### Dòng trạng thái tài khoản trong Khám phá

Nguồn này không có token, trạng thái chỉ nằm ở cookie jar (`enabledCookieJar: true`), nên cách duy nhất để biết
là gọi lại chính trang cá nhân. Luật hiển thị chốt theo yêu cầu của người dùng: **chưa đăng nhập thì chỉ một chip
"Chưa đăng nhập", chip cảnh giới biến mất; cảnh giới chỉ hiện khi hồ sơ có `id="dsname"`** — nên nhánh đã-đăng-nhập
mà parse không ra cảnh giới thì im lặng, không còn chip "Đã đăng nhập (không đọc được cảnh giới)":

```text
GET <mien>/user/0/        (0 = "chính mình"; co cookie -> ho so, khong cookie -> loi chao)

Chua dang nhap : co "chưa đăng nhập", KHONG co id="dsname"     (32 548 B)
Da dang nhap   : span id="dsname"  = ten nhan vat (kem usid)
                 span max-width:300px = ton / phai (co the rong)
                 chu tran truoc <br> = CANH GIOI
                 span class="user-culti-speed" = toc do tu luyen
                 span class="user-status-text" = dang lam gi
```

**Và một ca chỉ máy thật mới lộ:** khi jar còn cookie chết (`PHPSESSID=deleted`, `access=deleted` — đúng cái
web gửi về sau khi đăng xuất), `GET /user/0/` trả **HTTP 200 với `Content-Length: 0`**, tức `java.ajax` nhận chuỗi
rỗng chứ không lỗi. Bản đầu in chip "Không đọc được trạng thái (mạng lỗi hoặc site đổi trang)" cho đúng ca này;
người dùng chốt lại: **không đọc được trạng thái thì coi là chưa đăng nhập**, nên giờ chỉ còn một nhánh —
`id="dsname"` không xuất hiện (dù vì lý do gì) là chip "Chưa đăng nhập" và **không** có chip cảnh giới. Đo lại
trên máy với đúng jar của người dùng: `LEN=0 DS=N OUT=N` → **67** tab, `C0="Chưa đăng nhập"`, `C1` đã là tab
"Trang chủ". Sandbox xác nhận nguyên nhân: gọi kèm bộ cookie `deleted` đó thì body rỗng, gọi không cookie thì
được trang 32 548 B có chữ "chưa đăng nhập".

Markup đã đăng nhập lấy được **không cần máy thật**: hồ sơ người khác là trang công khai, nên `/user/1/`
(`NVBAlone` — `Thông Thần Tứ Trọng`), `/user/2/`, `/user/100/` làm fixture, `/user/4543/` cho nhánh "không đọc
được gì". Ba chỗ phải xử lý cẩn thận:

1. **Dòng cảnh giới là text trần.** Cắt từ `</span>` của `dsname` tới `user-culti-speed` rồi lấy dòng không rỗng
   cuối cùng. Nếu cắt nguyên `indexOf("user-culti-speed")` thì mảnh thừa lại là `<span class="` (tag hở, chưa có
   `>`), regex xoá tag bỏ qua, chip mang luôn markup. Chốt: `cut = tail.lastIndexOf("<", cut)` + loại dòng chứa `<`.
2. **Biệt hiệu lẫn entity kiểu cũ**: `/user/2/` trả `Hắc Điếm L&atilde;o Bản`, nên bảng giải mã phải phủ tên
   Latin-1 (`atilde`, `ecirc`…) **và** dạng số `&#7865;` / `&#x1EBF;`.
3. **Chip trạng thái dùng URL rỗng** — cùng khuôn `push(nhan, "", 1)` của `alicesw`: đầy hàng
   (`layout_flexBasisPercent: 1`) + `layout_wrapBefore` để tự xuống dòng, bấm vào không tải gì. **66** tab cũ được
   chuyển nguyên khối vào mảng `STATIC` bên trong JS (`title`/`url`/`style` khớp tuyệt đối từng phần tử), chỉ thay
   tiền tố `{{String(source.getLoginInfoMap()…)…}}` bằng biến `B` dựng lại từ `getLoginInfoMap().get('server')`.

Cái giá: mỗi lần mở Khám phá thêm **một** request ~32-105 KB HTML (hồ sơ lớn hơn nhiều trang danh sách).

### Số đo chốt (08-12, trên máy qua cầu nối)

`exploreUrl` 12 734 → **9 201** ký tự, `loginUi` 793 → 849 → **789** (**5** mục — hai nút ngôn ngữ đã gộp thành một
`select`), `loginUrl` 40 → **6 361**; file **38 085 B**; chữ Hán **9** (4 ở `bookSourceComment` + 5 ở
`variableComment`, đều là nhãn chọn của biến nguồn), emoji **0** (ba ký tự pictograph trong `variableComment` đã gỡ),
`##` **0**. Chạy thật trên máy (probe dựng `ruleExplore.bookList` bằng đúng khối JS của
`exploreUrl`): **68** tab, chip `0 = "Hồng Trần Tiên Đế."`, chip `1 = "Cảnh giới: Phong Vương Tứ Trọng"`, chip `2`
vẫn là tab "Trang chủ" với `…&p={{page}}` — tức `{{page}}` sống nguyên trong URL do `@js:` sinh ra. Đầu lượt, cùng
hai chip đó là `@u_296323` + "Cảnh giới: Hiển Thánh Nhị Trọng": khi tài khoản chưa đặt biệt hiệu thì `dsname` chứa
định dạng `@u_<usid>`, và người dùng đã đổi biệt hiệu + cảnh giới trên web ngay trong lượt nên số đo đổi theo —
chứng minh chip đọc đúng trang thật chứ không phải chuỗi cứng. Probe cũng chạy thật `STV_login()` bằng credential
đang lưu trong `getLoginInfoMap()`: header `HashMap` **không nổ** `ConsString`, server trả `captcha` (lần thứ hai,
xác nhận lại phát hiện ở trên), toast hiện đúng lời giải thích và `java.startBrowser` được gọi mà không ném exception.
Hồi quy sau khi cài bản chót: tab Khám phá **48** sách, Tìm kiếm **48**, chuỗi Info → Toc → Content chạy suốt cho cả
hai luồng. Offline: harness Node 15 ca (67 tab khi chưa đăng nhập / lỗi mạng, 68 khi đã đăng nhập, **0** chip rò
markup, `STV_out` hai nhánh `success`/khác) + 9 ca cho màn đăng nhập v5 (`login`/`STV_check`/`STV_lang` với
`lang` = `Tiếng Việt` và `Tiếng Trung (chữ Hán)`), `node --check` **11/11** khối JS, `POST /saveBookSource → 200`.
Lượt v5 còn đo thêm kênh ngôn ngữ: cùng một chương, map `lang` = `Tiếng Trung (chữ Hán)` thì `ruleContent` log
`v=[Tiếng Trung (chữ Hán)]` và trả nguyên chữ Hán, đổi map sang `Tiếng Việt` thì trả bản dịch — chứng minh
`select` → `loginInfoMap` → rule chạy thật chứ không phải chữ trên nhãn.
Chưa xác nhận bằng mắt: cửa sổ trình duyệt nội bộ hiện ra sau cú `startBrowser`, và chip "Chưa đăng nhập" trên máy
người dùng (đo nhánh này bằng fixture `/user/0/` chưa cookie, không dám bấm Đăng xuất thật vì sẽ mất phiên của họ).

Số đo chốt lượt v6 (cùng ngày, sau khi tách nguồn): `sang-tac-viet.json` **38 004 B** / **24** khoá / `ruleContent`
**11 997** ký tự / `exploreUrl` **9 201** / `loginUi` **596** (**4** mục) / `loginUrl` **5 724**;
`sang-tac-viet-cn.json` **34 528 B** / **24** khoá / `ruleContent` **10 430** ký tự / `loginUrl` **5 725**.
Chữ Hán trong hai file: **0** (bốn chữ Hán ở `bookSourceComment` và năm chữ ở `variableComment` đã thay bằng mô tả không ký tự Hán), emoji **0**, ký tự ẩn **0** — `git diff -U0 | quét` cho **0/0/0**.

### Lượt v7 (08-12): bấm "Đăng nhập" không được tự mở trình duyệt nữa

Người dùng báo: mỗi lần bấm Đăng nhập là ăn ngay màn "Xác thực hệ thống / Vui lòng xác thực để tiếp tục / Đang xác thực, vui lòng chờ", không tắt được. Ba thứ đo được:

1. Màn đó là **widget Turnstile của chính site**, không phải cửa sổ app tự tạo. `stv.ui.js?v=1.292` (**154 581 B**) có
   `ui.captcha.cloudflare.load` nạp `https://challenges.cloudflare.com/turnstile/v0/api.js`; trang chủ
   `GET http://14.225.254.182/` (**200**, **94 258 B**, UA desktop) khai `<form id="loginform">` với
   `loginstv()` và nhánh `http.responseText == "captcha"` → `ui.captcha.open("login", "cloudflare", …)`.
2. Đường POST thuần **không** đi được: `POST /index.php` thân `ajax=login&ngmar=lgin&username=<tài khoản
   không tồn tại>&psw=<mật khẩu>` kèm `Content-Type: application/x-www-form-urlencoded` trả **200** với body đúng
   **7** ký tự `captcha` (và set `PHPSESSID`); cũng cú đó mà **thiếu** header ấy trả **200** body **11 300 B** HTML;
   thêm `cfToken=abc` vẫn **7** ký tự. Server đòi token trước khi chạm mật khẩu, nên rule không thể tự đăng nhập —
   và cũng không viết script tự giải ô xác minh (`references/11` §D).
3. Đọc truyện thì **không cần** tài khoản (đã đo ở lượt trước: chương trên mirror `len=8003`, không tường chặn).

Vì vậy mở WebView nội bộ *tự động* mỗi lần bấm nút mặc định chỉ đẩy người dùng vào màn captcha. Sửa: `login()` gọi
`STV_check(false)` thay `STV_check(true)`, toast nhánh chưa đăng nhập đổi thành "Chưa đăng nhập. Không cần tài khoản
vẫn đọc bình thường, nên bỏ qua được.". Web vẫn mở được, nhưng phải bấm hẳn nút "Mở web để đăng nhập".

Số đo sau sửa: mỗi file +**20** B — `sang-tac-viet.json` 38 004 → **38 024**, `sang-tac-viet-cn.json` 34 528 →
**34 548**; `loginUrl` 5 724 → **5 734** và 5 725 → **5 735**; `exploreUrl` **9 201** và `loginUi` **596** không đổi;
`books/` 478 861 → **478 901 B**, aggregate 488 672 → **488 712 B**. `catalog.py build` tái tạo đúng bản đang có,
`validate` **0 errors / 0 warning(s)**, quét diff thêm mới **0 CJK / 0 emoji / 0 ký tự ẩn**. Cài lên máy:
`POST /saveBookSource → 200 {"isSuccess":true}` cho nguồn chữ Hán, đọc lại `loginUrl` **5 735** ký tự và chuỗi
`STV_check(true)` còn **0** lần. Nguồn Việt **không** ghi lại lên máy vì lúc kiểm tra, `GET /getBookSources` chỉ còn
**2** hàng (người dùng đã tự dọn) — sửa nằm trong repo, chờ họ nhập lại nếu cần.

Cũng đo được ở lượt này: `http://14.225.254.182/zh` hiện trả **404** (title `Sangtacviet.com 404`), `/zh/danhsach`,
`/danhsach`, `/sach/1000000` cũng **404**, và `sangtacviet.com` phân giải ra **103.82.20.93** chứ không phải
**14.225.254.182**. Hai nguồn vẫn chạy vì `/zh` xuất hiện đúng **1** lần trong toàn bộ JSON chữ Hán — ở
`bookSourceUrl`: nó là mốc để Legado tách hàng DB chứ không phải URL mà rule nào gọi. Hệ quả: **đừng** lấy
`bookSourceUrl` của hai nguồn này làm URL kiểm tra.

### Lượt v8 (15-12): bỏ từ điển `namesys.php` của bản Việt vì chương 325 ra tên "Kagami"

Người dùng báo chương 325 ở sách `1046194994` trong tủ sách không khớp: web hiện "Tần Thắng", app hiện "Kagami".
Đo trên máy: `readchapter` JSON có `defaultname` dài **0**, thân `data` **94 318** ký tự với tên tách hai thẻ
"Tần" cộng "thắng"; còn `namesys.php` trả **630 912 B** / **50** hàng, hàng đầu (ngày `2026-12-15 15:29:13`) gán tên
gốc thành "Kagami"; trong **38** dòng cùng tên có **23** "Tần Thắng" / **14** "Kagami" / **1** "Hữu Hoàng". Web
không tự áp danh sách người dùng đăng; rule Việt lấy hàng đầu và thay hai thẻ tên nên ra "Kagami". Sửa: bỏ khối từ
điển (`namesys.php`, cache `ns_...`, thay thẻ `<i>`) khỏi `ruleContent` của `sang-tac-viet.json`; `ruleContent`
**11 997 → 9 058** ký tự, file **38 024 → 34 997 B**, `sources.json` **593 287 → 590 260 B**, `legado/books/*.json`
**584 728 → 581 701 B**. Đo lại qua cầu nối sau `--save`: "Kagami" **30 → 0**, thay bằng **30** lần "Tần thắng",
chữ Hán **0**; chi tiết `experience.md` §41.

## Mirror nguồn đã chạy trên máy nhưng thiếu trong repo (`sayhentai`, 09-12)

Người dùng báo "sayhentai làm rồi". Đúng một nửa — và nửa đúng mới là thứ repo không thấy:

| Đo được (09-12, cầu nối trên máy) | Hệ quả |
|---|---|
| `GET /getBookSources` → **200**, body **764 150 B**, DB có **17** nguồn, trong đó `Sayhentai \| https://sayhentai.cx \| bookSourceType 2` | nguồn **đang sống trên máy** |
| `ls legado/books/*.json` → **25** file, **không có** `sayhentai.json` | lane lệch ở mức **thiếu cả nguồn**, không chỉ thiếu trường như hai lần trước (`experience.md` §30, §31) |
| `GET /getBookSource?url=https://sayhentai.cx` → **200**, body **6 832 B**, `data` **23** khoá | đủ dữ liệu để gương hoá, không phải viết lại rule |

Nguyên nhân: đợt dựng lại lane 05-12 lấy file từ `.qoder/sources/` của `novela-md3` (**15** nguồn mới + **4** giữ lại),
mà `sayhentai` là nguồn người dùng cài sau đó ngay trong app — nó chưa từng đi qua con đường file nào. Bài học rút ra
cho bước kiểm tra: so **danh sách `bookSourceUrl` trong DB** với `bookSourceUrl` của từng file, đừng đếm số file.

Gương hoá: `json.dumps(data, indent=1, ensure_ascii=False)` không xuống dòng cuối — đúng khuôn `hentaiz.json` — ra
`legado/books/sayhentai.json` **5 838 B** (bản DB parse lại rồi serialize gọn là **5 750 B**; HTTP body **6 832 B** vì
có wrapper `{data, errorMsg, isSuccess}`). Đối chiếu từng khoá: DB và file **khớp 23/23, 0 trường lệch**. Nội dung:
`bookSourceName` `Sayhentai`, nhóm `Tranh 18+,Comic`, `customOrder` **10**, `bookSourceType` **2**, `enabledExplore`
`true`, `bookUrlPattern` `https?://sayhentai\.cx/truyen-[^/]+\.html`, `searchUrl`
`https://sayhentai.cx/search?s={{key}}&page={{page}}`, `exploreUrl` **1 081** ký tự = **19** tab khuôn
`Tên::URL&&…` (mỗi tab một chỗ `{{page}}`), `header` mang sẵn User-Agent Pixel 7 + `Referer: https://sayhentai.cx/`.
Ký tự ngoài vùng cho phép: **0** CJK, **0** emoji — file sạch hơn cả mirror `alicesw-com`.

Ba chỗ phải hiểu trước khi sửa:

1. **Trần 20 chương không phá bằng phân trang.** `ruleToc.chapterList` là một khối `<js>`: cắt đoạn
   `box-list-chapter` … `</ul>`, regex `<li class="wp-manga-chapter">` lấy `href` + tên, **rồi** đọc
   `data-ajax-url="…more-chapters"` trên chính trang sách và gọi tiếp bằng `java.ajax`, push tiếp vào cùng mảng đã
   `seen` chống trùng, cuối cùng `out.reverse().join('')` (site liệt kê mới nhất trước). Chứng minh bằng số:
   `dich-vu-ve-sinh` **91** chương, `ero-cong-chua-khut-phuc` **44** — cả hai đều vượt trần 20 của HTML gốc, nên
   nhánh ajax chạy thật.
2. **Ảnh không tải được nếu thiếu `Referer`.** `ruleContent.content` cũng là `<js>`: chỉ lấy `<img>` có chuỗi
   `chapter-img`, ưu tiên `src` rồi `data-src`, loại `data:`, bù `https:` cho URL bắt đầu bằng `//`, lọc đuôi
   `.jpe?g|png|webp|gif|avif|bmp`, và xuất `<p><img src="URL,{"headers":{"Referer":"https://sayhentai.cx/"}}">`.
   CDN là `cdn.pubtranxzyzz.store`, mỗi ảnh mang `?token=HS256-…&expires=…`. Đo: `chuong-1` của
   `tro-ly-manhwa` ra **190** thẻ `<img>`.
3. **Sandbox không tới được site.** `GET https://sayhentai.cx/?m_orderby=views&page=1` từ sandbox trả **403** — hai
   lần đo cho hai body khác nhau (**5 240 B** rồi **5 068 B**), đúng kiểu trang chặn của Cloudflare
   (`cf-mitigated: challenge`, đã ghi ngay trong `bookSourceComment` của nguồn). Mọi phép đo — kể cả kiểm tra rule —
   vì thế phải chạy qua `bridge_debug.py` trên máy, nơi cùng URL đó trả **200**.

Đủ **5/5** target trên máy (`/tmp/sh_debug.log`, `/tmp/sh_debug2.log`, `/tmp/sh_debug3.log`): Tìm kiếm `manhwa`
**2** sách; Info `truyen-tro-ly-manhwa.html` (tác giả rỗng, `kind` qua `java.getElements('.genres-content a')`);
Toc **2**; Content **190** ảnh; Khám phá `Xem nhiều` **40**, `Manhwa` **40**, `Truyện Full` **40** — ba tab
URL thật là `/?m_orderby=views&page=1`, `/genre/manhwa?page=1`, `/completed?page=1`. Sau khi `git add` file:
`catalog.py build` in ra **26** book sources, `validate` → `OK: 0 errors, 0 warning(s)`,
`sources.json` **552 368 B** / **26** phần tử. Chưa xác nhận: ảnh hiện trên màn hình đọc của người dùng.

### Dựng nguồn mới từ một site Next.js (`truyendich.me`, 11-12)

Nguồn thứ **27** của lane, làm từ đầu chứ không mirror từ DB máy. Site chạy Next.js App Router sau Cloudflare,
SSR, **không** có `__NEXT_DATA__` — nên muốn lấy gì phải hoặc đọc HTML, hoặc tìm endpoint mà chính JS của trang gọi.

**Tìm kiếm** đọc HTML: `/tim-kiem?q=<key>&page={{page}}`, thẻ sách là `a.group.flex-col[href^='/doc-truyen/']`
(**24** thẻ cho `pho la`, phân trang thật). **Khám phá** thì không: `/danh-sach/<x>` và `/the-loai/<x>` **bỏ qua
`?page`** — đo trực tiếp, trang 1 và trang 2 trả lại đúng cùng 10 thẻ đầu, site nạp tiếp bằng cuộn vô hạn phía
client. Đọc chunk `app/the-loai/[slug]/page-9a442751c3c23d59.js` thấy hai endpoint nó gọi:

- `/api/lists/<danh-sach>?page={{page}}&size=40` cho 6 bảng (`truyen-hot`, `truyen-moi`, `truyen-full`,
  `truyen-dich`, `truyen-convert`, `truyen-dich-ai`)
- `/api/categories/<the-loai>?page={{page}}&size=40` cho 20 thể loại (`tien-hiep` total **2029**, `kiem-hiep`
  **481**, `dam-my` **245**, `bach-hop` **109**; `size=100` vẫn được tôn trọng)

Mỗi item có `slug/title/author/status/image_url/latest_chapter_number/editions[].description`, nên 26 tab Khám phá
đổi sang JSON là thẻ danh sách **tự nhiên có** tác giả, trạng thái và giới thiệu — ba thứ card HTML không hề có.
**Mục lục** cũng buộc phải đi qua API: trang sách chỉ render **56** link chương (6 mới nhất + 50 đầu) cho truyện
**2454** chương, endpoint `/api/novels/<slug>/chapters?page=N&size=S` với `size` tối đa **200** (500 là `422`),
và `ruleToc.nextTocUrl` sinh nốt các trang còn lại từ `total`/`size` rồi trả rỗng khi hết.

**Ba chỗ phải trả giá bằng số đo trên máy thật**, offline không lộ:

1. **`kind` là trường nhiều giá trị.** App đưa cả **danh sách** vào `@js:` cho `ruleExplore.kind`, nên
   `String(result)` ra `[ongoing]` và phép so sánh chuỗi bao giờ cũng sai — tab vẫn ra sách nhưng chip thể loại
   rỗng. Rule phải lấy phần tử đầu của list trước khi so.
2. **Giá trị header phải là chuỗi thật.** `java.get(url, headers)` của fork trả **Response** (gọi `.body()`),
   `java.get(url)` một tham số trả chuỗi; nhưng nếu giá trị header được nối bằng `+` (`B+'/'`) thì Rhino giữ nó
   là `ConsString` và ném `ClassCastException` khi nhét vào Map. Vì cả hai nhánh rơi đều nằm trong `try/catch`,
   hậu quả là **im lặng**: chương chưa dịch AI trả "nội dung trống" dù bản Convert có **12 392** ký tự. Sau khi
   ép `String()` từng giá trị thì đo lại trên máy: chạy đúng.
3. **`wordCount` chứa dấu phân cách nghìn.** Trang sách in `2,454`, app tách dấu phẩy thành **hai chip** "2" và
   "454" ngay dưới tên truyện. Vá bằng `##,##` — đúng **3** segment (`rule##match##replacement`), không có cặp
   `##` cuối, theo `experience.md` §9 mục 5.

**Cửa chống bot, ghi lại để đừng đi đâu mất công:** sau vài chục request từ một IP, chapter API trả
`trust_challenge=verify_now` kèm `content` rỗng, còn HTML chương thì chèn khối `div.mystic-cipher` (ký tự tượng
hình cổ Ai Cập hardcode trong bundle) và bỏ trống `#original-content-tab` — đo trên máy ở chương **863**
`pho-la-chi-chu`: convert **565 B** content rỗng, HTML **70 711 B** nhưng vùng nội dung chỉ còn **29** ký tự.
Đó là cửa xác thực (Turnstile), nguồn **không** vượt và **không** giải captcha; chỉ giảm tốc
(`concurrentRate` `1/900`, `enabledCookieJar` true) và để `ruleContent` rơi AI → convert → HTML → trả rỗng.
Đặc biệt **không** gọi `/api-stream/translate-ai`: đó là endpoint *khởi động* việc dịch theo yêu cầu, tốn tiền,
có quota `429` và đòi `chapter_token` — nguồn này chỉ đọc.

**Số đo 5 mốc trên máy (11-12, qua cầu nối):** Search `pho la` **24** sách → Info `tu-bao-tien-bon` đủ
tên/tác giả/thể loại/giới thiệu, **2153 chữ** → Toc **2454** chương qua **13** trang API → Content chương 1
`co-chan-nhan` bản convert **12 392** ký tự sạch thẻ → Khám phá `kiem-hiep` trang 1 **40** thẻ, trang 2 trả
`Hỗn Độn Thiên Đế Quyết` (khác hẳn trang 1). File **12 188 B**, **21** khoá, **27** tab, **10** khối `@js:`,
**0** ký tự cấm; harness offline **43** phép (Node) + **29** phép (Python).

### Dựng nguồn từ HTTP API vòng trong máy (`ch6vip/novel-sound`, 11-12 → 12-12)

Nguồn thứ **28** của lane, và là nguồn duy nhất **không có domain**: `bookSourceUrl` là `http://127.0.0.1:18921` —
cổng HTTP mà app đọc truyện `ch6vip/novel-sound` mở ngay trên thiết bị. Không có HTML, không có anti-bot, không có
cookie, không có đăng nhập; rule chỉ là JSONPath trên api v1 của app đó (`/api/v1/search/fanqie`,
`/api/v1/books/{id}`, `/api/v1/books/{id}/directory`, `/api/v1/chapters/{item_id}`), và `DEVELOPMENT.md` dòng 721 xác
nhận nhóm đường đọc mở cho mọi client vòng trong máy nên **không cần mã năng lực**.

**Cái giá phải trả là điều kiện sống.** Cùng một rule, cùng một cổng, đo trên máy 11-12 cho ba chữ ký khác hẳn nhau:
refused sau **3-12 ms** = app chưa bật; `SocketTimeoutException` chết lúc **4 520 ms** khi đặt timeout 9 000 và lúc
**20 047 ms** khi đặt 40 000 = app đang chạy nhưng bị Android đóng băng ở nền (socket còn mở nên không refused,
nhưng không accept nên không có byte); **200** = app ở tiền canh. Cổng đối chứng `18999` (không có ai nghe) luôn
refused 3-12 ms trong cả ba trạng thái, nên đây là chuyện tiến trình bị treo, không phải cơ chế chặn client. Hệ quả
thực dụng: nguồn loopback kiểu này không đặt `checkKeyWord`, vì tự động kiểm sẽ báo nguồn chết mỗi lần app kia bị
đẩy ra nền.

**Ba chỗ phải đo trên máy mới thấy.** Một: `/api/v1/books/{id}/directory` trả **toàn bộ chương trong một request**
(319 392 ký tự cho **1 086** chương; ba sách khác: **3 268**, **4 193**, **3 680**) nên `nextTocUrl` để trống. Hai:
`/api/v1/chapters/{item_id}` trả văn bản thuần (`crypt_status=2`, `text_type=1`, `compress_status=0`),
`data.content` dài **2 569** khớp `chapter_word_number` **2 514**, tức không có gì để giải mã. Ba: route chương trả
**HTTP 500 ngẫu nhiên ~16%** — 4/25 và 5/28 mẫu chương, và gọi **cùng một id** 8 lần thì 6 OK 2 lỗi, retry vòng sau
ăn ngay; histogram `chapter_type` chỉ duy nhất giá trị 0 trên 12 000+ chương nên đây không phải chương VIP.

**Hai hàm số engine rút ra được** (đã ghi vào `references/01` §B và `references/07` §E):

- `AnalyzeRule` giao cho Rhino một **object** chứ không phải chuỗi JSON, nên `@js:JSON.parse(String(result))` hỏng im
  lặng trong `try/catch` và Legado rơi về `baseUrl`. Cách đúng là **nối rule**: `book_id@js:'<gốc>/api/v1/books/' + String(result)`.
- Legado fetch `chapterUrl` **trước** khi chạy `ruleContent`, nên một chương 500 làm cả lượt đọc chết trước khi rule
  kịp chạy, và `RuleContent` không có ô "số lần thử lại". Nên `chapterUrl` trỏ một URL mồi luôn 200 —
  `/health?cid=<item_id>` (27 byte, vẫn 200 khi dính `?cid=` hay `#cid=`) — rồi chính `ruleContent` gọi lại endpoint
  thật tối đa **5** lần: với p ≈ 0,18 thì xác suất hỏng sau 5 lần còn ~0,03%.

**Khám phá lấy từ danh mục thật của app.** Vòng đầu chỉ đặt **24** tab từ keyword tự nghĩ vì thấy app "không có route
thể loại"; dò lại toàn bộ `api v1` thì tìm ra `GET /api/v1/category` (**83 708 B**, `data = down_category + rule`,
**194** thể loại với `id/name/dim/tag`, `rule.dim` = 4 nhóm chủ đề / vai trò / tình tiết, `rule.tab` = 4 bảng nam-nữ),
dù `/api/v1/rank`, `/api/v1/categories`, `/api/v1/books/category` đều **404** và router khớp theo **tiền tố** (nên
`.../category/books` cũng trả cây). Khám phá dựng lại thành mảng **202** phần tử: **197** tab + **5** hàng chia nhóm
(`THỂ LOẠI` 54, `TÌNH TIẾT` 94, `NHÂN VẬT` 25, `KHÁC` 21, `BỘ LỌC` 3) theo đúng khuôn
`style.layout_wrapBefore` / `layout_flexBasisPercent` của `truyendich`. Mỗi tab gọi lại chính đường tìm kiếm
`search/fanqie` với `offset={{ (page - 1) * 10 }}`, payload ~16 KB. `ruleExplore` chép nguyên `ruleSearch` vì payload
hai đường giống hệt nhau. Route `recommend/homepage` vẫn bị loại: **655 929 / 447 352 / 314 299 B** cho mỗi **16**
sách, `tab_type=5` và `8` không có `book_data`, không có `next_offset` ở mức `data`.

Hai ràng buộc giao nhau ở đây và chỉ nguồn này mới đụng: thể loại của trang Fanqie là **chữ Hán**, mà luật chữ cấm của
lane (`.agents/skills/legado-source-kit/references/08-repo-rules.md`) không cho phép ký tự U+3000-U+9FFF trong dòng thêm mới — nên từ khoá
được lưu trong URL ở dạng **percent-code** (`query=%E7%8E%84%E5%B9%BB`), file nguồn vẫn **0** byte ngoài ASCII. Nhãn
tab thì ngược lại, viết **tiếng Việt có dấu** (`Huyền Huyễn`, `Xuyên Không`, `Hào Môn`), và POST `/saveBookSource`
giữ nguyên cả 202 nhãn — khác `twkan`, nơi `bookSourceName` chữ Hán bị DB thay bằng nhãn suy từ domain.

**Số đo trên máy (qua cầu nối, 11-12 và 12-12).** Năm mốc: Search từ khoá `%E9%83%BD%E5%B8%82` → **10** sách;
Info `6924945008017542158` → đủ tên/tác giả/thể loại/giới thiệu, `wordCount` "302,2 vạn chữ", chương mới nhất 1087;
Toc **1 086**; Content **2 663 ký tự / 48 dòng**, giống hệt cả ba lần gọi; sách khác `7090084515149810718` →
Toc **3 268**, Content **3 965 ký tự / 116 dòng**. Khám phá: **194/194** tab thể loại trả **10** sách (**1 940** sách, 0 tab rỗng),
`has_more=true`, `offset=10` và `offset=20` không trùng tập trước (`same1=false, dup1=false`); 5 tab chấm ở cả 5 nhóm
+ trang sâu ra **29** lượt **10** sách và **1** lượt **0**; Chi tiết có khối **Sách liên quan** (`ruleBookInfo.relatedBooks`
là **mảng JSON tĩnh** 3 module, **718 ký tự / 729 byte**): **9/9** lượt module trả **10** sách, lọc sách đang xem còn
**9-10**, **0** exception. Ba ràng buộc của trường này chỉ máy thật mới lộ — để `@js:` thì GSON báo
`Expected BEGIN_ARRAY but was STRING`; trong URL module chỉ có binding `book` và `page` (còn `baseUrl` = bookSourceUrl,
`result` = `null`); route `books/{id}/related` trả **93 B** rỗng nên module phải dựng bằng search. `kind` chuyển sang
khối `@js:` đọc thẳng body qua `result` (đỡ 1 request ~18 KB mỗi sách) và ra **8 nhãn / 62 ký tự**, **6 / 55**, **5 / 46**
trên ba sách đo; số module chốt bằng phân bố nhãn đo trên **24** sách (1:5, 2:7, 3:3, 4:4, 5:4, 6:1) chứ không đoán; ba chuỗi
trọn vẹn Explore → Info → Toc → Content: tab Huyền Huyễn **10** → **963** chương → **2 289 ký tự / 40 dòng**, tab Đô Thị
**10** → **1 086**, tab Hoàn Thành **9** → sách đầu chỉ **1** chương mà Content vẫn chạy. Harness offline: Node
**58/58**, Python **63/63**. DB máy sau khi đo: **7** nguồn / **238 592 B** payload GET, **0** dòng probe
(xoá **17** dòng `PROBE-DELETE` bằng `POST /deleteBookSources` với mảng object đầy đủ). File **45 398 B**,
**19** khoá, **7** khối `@js:`, `exploreUrl` **32 060 B**, `customOrder` **104**. `experience.md` §36.

### Sửa đúng hai trường nhãn của một nguồn đã cài sẵn (`banshanren.org`, 13-12)

`banshanren` là trường hợp khác hẳn ba mục trên: nguồn **đã nằm trong app**, rule đã chạy, và người dùng chỉ yêu cầu
**đổi tên nguồn** + **thêm tab Khám phá**. Việc đúng vì thế là sửa tối thiểu trên bản DB chứ không phải dựng lại:
`GET /getBookSource?url=https://www.banshanren.org` trả object đang chạy (**6 774 B**, **23** khoá), giữ nguyên
từng ký tự `ruleSearch` / `ruleExplore` / `ruleBookInfo` / `ruleToc` / `ruleContent` (trong đó **3** khối `<js>` đọc
`script#chapter-data` cho mục lục, nối trang `_2.html` cho nội dung, và lấy chương mới nhất), chỉ thay
`bookSourceName` (`Banshanren`), `bookSourceGroup` (`Tiếng Trung; banshanren`), `bookSourceComment`
(**1 719** ký tự) và `exploreUrl`.

Hai phát hiện quyết định hình tab đều đến từ số đo, không từ phỏng đoán:

1. `order` **chỉ nhận** `update|new|visit|words`. **13** giá trị thử thêm (`hot`, `rank`, `goodnum`, `collect`,
   `fav`, `date`, `add`, `post`, `top`, `size`, `comment`, `views`, `likes`) trả về **đúng trang
   của `order=update`**: cùng **40 448 B**, cùng sách đầu `/banshan/5411.html`. Site không báo lỗi mà âm thầm rơi
   về mặc định, nên Khám phá chỉ có **4** tab sắp xếp.
2. `/rank/` **bỏ qua `page`**: `board=new&page=2` trả lại nguyên **60** id của trang 1. Năm tab bảng xếp hạng vì thế
   là URL tĩnh, một lần mở ra hết danh sách; `/list/` thì phân trang thật (**24** thẻ, `page=2` ra tập id khác
   hẳn). Ngoài ra `monthvisit` và `allvisit` trả **cùng một dãy id** dù chữ số trong thẻ khác nhau.

Từ khoá lọc lấy thẳng từ HTML của trang: **30** `genre` (0-29), **3** `status`, **4** `length`, **5** `board` —
mỗi tab đều được đo là trả sách trước khi ghi nhãn: `/list/` **24** thẻ, `/rank/` **60** thẻ; tab thưa nhất
`genre=23` **10**, `genre=21` **13**, `genre=27` **19**, `genre=2` **21**, `genre=8` / `genre=17` / `genre=26`
**22**; độ sâu bộ lọc `genre=0` **183** trang, `genre=6` **24**, `genre=11` **22**, `genre=24` **17**, `genre=2`
**1**. Kết quả **46** phần tử = **41** tab + **5** hàng nhãn, `exploreUrl` **6 633** ký tự. Site này là web truyện
người lớn nên **2** nhóm liên quan trẻ em (`genre=18`, `genre=20`) bị loại khỏi danh mục dù trang lọc có sẵn.

Đo máy 13-12 qua cầu nối: `POST /saveBookSource` **200** `isSuccess:true`; đọc lại `GET /getBookSource?url=` thấy
`Banshanren` / `Tiếng Trung; banshanren` / **46** phần tử (hàng DB **12 654 B**, cả DB **10** nguồn /
**270 882 B**). Năm mốc: Search **20** sách; Info + Toc + Content `/banshan/85.html` (**122** chương, Content nối
`45265_2.html`); Info + Toc + Content `/banshan/4797.html` (**2 048** chương); Khám phá `genre=7` **24** sách và
`board=goodnum` **60** sách, cả hai chuỗi Explore -> Info -> Toc -> Content thông. Đo lại 14-12 sau cú sửa escape:
nội dung `/banshan/4797/383844.html` vẫn nối `..._2.html`, **2** trang/chương, hàng DB **12 654 B**. File
**13 568 B**, **23** khoá, **0** byte ngoài ASCII; **4** chữ Hán duy nhất trong `nextContentUrl` giờ là escape
Unicode của chính regex JS (xem `references/08-repo-rules.md` mục A), không phải chữ Hán thô trong aggregate,
`customOrder` **1**. `experience.md` §37.

### Nguồn video thứ ba dựng mới (`sysu.hawtpmjpx.cc`, 14-12)

`languoduanju.json` — **`bookSourceType: 4`** thứ ba trong lane (sau `tutienhoi` và `hongguoduanju`), nhãn
`Lan Guo Duanju`, nhóm `Video 18+; languo`, `customOrder` **105**. Site chữ Hán, phim ngắn BL + video 18+, không
API cho danh sách: mọi trang là SSR và thẻ nằm trong `div.llb-cell`, đúng **17** thẻ/trang.

Điểm khác hẳn các nguồn trước là kiểu phân trang. Đường dẫn mang số trang (`/duanju/2/`) nhưng **trang 1 không có
số**: `/duanju/1/` trả **404** (kiểm cả `gv`, `original`, `hot`, `tags/urban` — 5/5 đều 404), còn query thì bị bỏ
qua — `/duanju/?page=2` và `/duanju/?p=2` trả đúng ba id đầu của trang 1 (`993109, 993108, 993098`), còn
`/duanju/2/` trả tập khác (`992926, 992925, 992924`). Khuôn `{{page}}` thô vì thế hỏng ngay lần tải đầu. Cách chốt:
viết biểu thức JS nội tuyến `BASE + {{page==1?'':page+'/'}}`. Đây là cơ chế mới với repo nên phải xác nhận qua cầu
nối: debug Khám phá bằng nguyên văn URL còn khối `{{...}}`, log in `Lấy thành công:
https://sysu.hawtpmjpx.cc/duanju/` — app ĐÃ đánh giá biểu thức trước khi gửi, tab trả **17** sách.

**28** tab / **5** hàng nhãn dựng đúng theo từ vựng thật của site: ba mục chính `duanju` **17** trang, `gv`
**146** trang, `original` **12** trang; hai kiểu sắp xếp `hot` và `random` cho từng mục (đo độ sâu **17 / 147 /
11**); **10** thể loại phim ngắn và **9** thể loại GV, độ sâu từng thể loại tìm bằng binary search — dày nhất
`xiaoxianrou` **71**, `jirounan` **62**, `shuaigeziwei` **32**, mỏng nhất `mystery` **4** thẻ, `xianxia` **7**,
`rural` **10**. Nhãn nhóm GV giữ nguyên pinyin của slug vì chưa kiểm chứng được nghĩa từng chữ Hán.

Hai quyết định loại có chủ đích: **2** thể loại `xiaoyuan` và `youth` (hàm ý học đường / trẻ tuổi) không lên tab
dù site có sẵn; ba trang `/ranking/`, `/ranking/week/`, `/ranking/month/` bị bỏ vì thân trang có **0** `div.llb-cell`,
chỉ **18 / 14 / 11** mục nằm trong khối `ld+json ItemList` nên không dùng chung bộ rule với tab khác được nữa.

Rule: danh sách là CSS thuần (`h3`, `a.ll-card__body@href`, `.ll-card__tags span`, `.ll-card__ep`); `img@data-src` phải
đi qua khối `<js>` giải mã ảnh — xem mục BÌA bên dưới. Tên, tác giả, mô tả, bìa, thể loại, số tập và URL video đều lấy từ khối
`<script id="videoInitialData" type="application/json">` trong trang tập: `epPlaySrcs` là từ điển tập -> m3u8,
`videoSrc` trùng khớp `epPlaySrcs[tập đang xem]` ở cả ba lần đo (`ep = 1, 2, 3`); tập 2 và tập 3 nằm ở
`/video/<id>/ep-<n>/`, tập 1 chính là đường dẫn gốc, bộ đếm tập đọc `data-total` trên thẻ `main`. Mục lục sinh
mảng JSON `Tap 01..NN` trong `<js>`, `ruleContent.content` trả thẳng URL m3u8.

Số liệu kiểm chịu: gọi m3u8 từ sandbox trả **200**, mở đầu `#EXTM3U` kèm `#EXT-X-KEY METHOD=AES-128`; gọi lại đúng
URL đó sau **496** giây vẫn **200** (`auth_key` của m3u8 đúng bằng giờ sinh trang, delta **0** giây). Không cần đăng
nhập, không cần cookie; nhưng ảnh bìa thì có lớp mã hoá riêng, xem mục BÌA.

Đo máy 14-12: `POST /saveBookSource` **200** `isSuccess:true`; Tìm kiếm từ khoá chữ Hán **17** sách rồi Info ->
Toc **6** chương -> Content m3u8; Info `/video/993109/` -> Toc **3** -> Content m3u8; Khám phá `gv/` **17**,
`gv/tags/xiaoxianrou/` **17**, và Khám phá của chính tab mang biểu thức `{{page==1?...}}` **17**. Lượt đo lại sau khi
bỏ `checkKeyWord`: Save **200**, `customOrder` đọc về **105**, hàng DB **11 432 B**, Tìm kiếm **17** -> Toc **6** ->
m3u8, Khám phá `gv/` **17**. File **18 858 B**, **23** khoá, **8** khối `<js>`, **1 584** byte ngoài ASCII (toàn bộ
là dấu tiếng Việt, **0** chữ Hán), `bookSourceComment` **4 929** ký tự, `exploreUrl` **3 652** ký tự. Không đặt `checkKeyWord` vì từ khoá khớp buộc là
chữ Hán (bốn từ khoá ASCII `GV`, `BL`, `18`, `520` trả **0** thẻ). `experience.md` §38.

**BÌA (sửa 14-12, `experience.md` §39).** User báo các tab không có bìa. Rule không sai — log cầu nối in đúng URL trong `data-src`; lỗi ở chỗ `pic.hfdqcn.cn` trả ảnh **đã mã hoá AES-128-CBC**: HTTP 200 nhưng `binary/octet-stream`, byte đầu `fa749cc2`, `auth_key` không bị chặn (key hết hạn vẫn trả cùng từng byte). Site tự giải trong `static/web/js/plugins/crypto-worker.js` (**194 317 B**) bằng key `f5d965df75336270` và iv `97b60394abc2fbe1`. Bốn biến thể request — bỏ header, `Accept: image/*`, thêm `Referer`, `Range: bytes=0-63` (máy chủ trả **206**) — **đều ra cùng ciphertext**, nên không có đường nào khác là tự giải. `coverUrl` của Khám phá, Tìm kiếm và Chi tiết cùng gọi một hàm `L()`: tải byte thô, `AES/CBC/PKCS5Padding`, xét magic để chọn `image/webp` / `image/jpeg` / `image/png`, trả `data:` URI, cache theo đường dẫn không tham số 86 400 s; nếu bytes không ra ảnh thì trả lại URL gốc. Hai ràng buộc chỉ máy thật mới báo: Response của Jsoup **không có** `byteBody` (`typeof` ra `undefined`), và `Packages.java.lang.reflect.Array.newInstance` không gọi được trong Rhino (`It is not a function, it is "object"`) — cửa duy nhất là `Packages.okhttp3.OkHttpClient` + `body().bytes()`. Số đo lạnh: 39/50/69 ms một ảnh (min/avg/max), tab `/gv/` 18 lời gọi **900 ms** / **363 456 B** / **484 886** ký tự URI (bản lớn nhất **183 643**), tab `/gv/tags/xiaoxianrou/` **1 142 ms** / **325 360 B**; cache nóng 18 lời **0,40 s**; cả tab Khám phá từ `Kích thước danh sách:17` đến `Tổng số sách:17` hết **2,50 s**, lời gọi ở màn chi tiết trúng cache còn **15 ms**. Byte kiểm chứng ngược từ log máy: webp 34 555 ký tự → 25 898 B `RIFF`+`VP8 `, jpeg 263 603 ký tự → 197 684 B `ffd8ffe0`. Video không bị mã hoá (`videoSrc` trên host khác trả `#EXTM3U`) nên việc phát không liên quan gì tới lỗi này.

## Đọc chương mã hoá bằng reader ticket (`alicesw-com`, 18-12)

Từ 12-2026 site `www.alicesw.com` (và các tuyến `alicesw5/6/7/8.homes`) chặn đọc chương bằng lớp reader
ticket. Gọi thẳng `/api/v1/chapters/<so>` trả `403` với JSON `{"code":"READER_TICKET_REQUIRED","error":"..."}`
khi thiếu ticket; thiếu User-Agent trình duyệt có thể trả `BOOK_SOURCE_BLOCKED`. Luồng đã dò từ bundle JS của
site (module `42014` / chunk `2014.00e271fdf4925842.js`) và cài vào `legado/books/alicesw-com.json`:

1. **Xin ticket:** `POST <base>/api/v1/reader/ticket` với body `{ts, nonce, sig}`:
   - `ts = floor(Date.now()/1000)`, `nonce` là **16 ký tự hex**.
   - `r = fnv1a("nb-rtk-v1:web-reader-1:" + ts + ":" + nonce)`
   - `l = fnv1a("nb-rtk-v1#:" + nonce + ":" + ts + ":web-reader-1:" + r.toString(16))`
   - `sig = pad8(r) + pad8(l)` (mỗi số FNV-1a 32-bit in hex, đệm đủ 8 ký tự).
   - Header bắt buộc có `Content-Type: application/json; charset=utf-8`, `User-Agent` Chrome desktop,
     `Accept-Language`, `X-Reader-Client: web-reader-1`, `Origin`, `Referer`.
   - Đáp án: `data.token` (định dạng `v1.<ts>.<exp>.<...>.<...>`), `data.expires_in` mặc định **1200 giây**.
     Source cache `rtk`/`rtx` trong `source.getVariable()` (JSON) và coi như hết hạn sớm trước `60` giây.
2. **Lấy chương:** `GET /api/v1/chapters/<so>` kèm `X-Reader-Token: <token>`, `X-Reader-Shield: 1`,
   `X-Reader-Client: web-reader-1`, UA trình duyệt + `Referer`. Kết quả có `data.chapter` và thường có
   `data.content_encoded` + `data.content_nonce`.
3. **Giải mã nội dung:** Base64 decode `content_encoded` → RC4 với khoá UTF-8
   `"nb-rs-v1:" + content_nonce + ":" + token`. RC4 dùng KSA chuẩn 256 bước, **bỏ 256 vòng PRGA đầu tiên**
   (warm-up) rồi mới XOR/decrypt, cuối cùng decode UTF-8 thành chuỗi.
4. **Fallback trong rule:** nếu `result` từ `ruleContent` không có `data`, rule tự lấy URL chương từ
   `chapter.url`/`baseUrl`, xin ticket rồi gọi lại bằng `ASW_http(...)` với đúng bộ header reader, parse và giải mã.
   Source cũng có `ASW_J(x)` bọc mọi chuỗi truyền vào Java để tránh lỗi `ConsString`.

Các hàm jsLib liên quan: `ASW_ticket`, `ASW_rtk_sig`, `ASW_fnv`, `ASW_imul`, `ASW_b64`, `ASW_rc4`,
`ASW_utf8`, `ASW_ustr`, `ASW_dec`, `ASW_http`, `ASW_J`. Khi sửa source phải sinh lại aggregate bằng
`python3 tools/cli/novela.py build` rồi `validate`; thử hai target Content/Info qua cầu nối WebSocket
`bookSourceDebug` (key `--<URL>`/URL) sau khi `saveBookSource`.

## Aggregate

`sources.json` ở root là **array** các object source active, build từ `legado/books/*.json`:

```bash
python3 tools/cli/novela.py build      # ghi sources.json, in ra "built ... with 31 book sources"
python3 tools/cli/novela.py validate   # kiểm book source + RSS source + aggregate
```

Script bỏ qua file tên `sources.json` và mọi file trong `books/skipped/`, ghi indent 4, giữ nguyên dấu tiếng Việt
và chữ Hán trong `bookSourceComment`. Không sửa `sources.json` tay; sửa file nguồn rồi build lại.

## Import vào app (Legado / fork Novela)

Cài tất cả:

```text
legado://import/importonline?src=https%3A%2F%2Fraw.githubusercontent.com%2Fhongtrantiende%2FExtransion-TTC%2Fmain%2Fsources.json
```

`bookSource` chỉ dùng khi cài một file đơn; aggregate dùng `importonline`. Cài lẻ: đưa raw URL của từng file trong
`legado/books/`.

## Đẩy lên máy thật và test

Thay vì dán tay, dùng dịch vụ web của app (HTTP `1122`, WebSocket debug `1123`):

```bash
python3 tools/devtools/bridge_debug.py \
  --url <bridge> --src legado/books/<slug>.json --save <key...>
```

Đủ **5** target mới tính là xong: `URL` (Info), `Nhãn::URL` (Khám phá), `++URL` (Toc), `--URL` (Content),
và từ khoá tìm kiếm. Quy trình 8 bước và các luật sắt: `.agents/skills/legado-source-kit/SKILL.md`.

## Thêm / gỡ source

Thêm:
1. Tạo `legado/books/<slug>.json` (slug latin hoá không dấu).
2. `python3 tools/cli/novela.py build && python3 tools/cli/novela.py validate`.
3. Test đủ 5 target trên máy thật rồi mới commit **cả** file nguồn lẫn `sources.json`.

Gỡ: xoá file, build lại, validate — không để phần tử mồ côi trong aggregate. Muốn giữ mà không phát hành thì dời vào
`legado/books/skipped/`.

## Việc còn nợ ngay trong dữ liệu nguồn

| Việc | File |
|---|---|
| Chuỗi `@css:` lặp ở nhánh sau của `\|\|` (jsoup nổ `SelectorParseException`) | `hentaiz.json`, `hentaivietsub.json` |
| Bìa đang lấy `/240/`, nên lên `/480/` | `macthu.json` |
| Chưa đẩy vào DB máy (`customOrder` 99) | `nmkl.json` |
| Chưa chạy lại 5 target sau khi copy sang repo này | **19** nguồn cũ (metruyenaudio đã chạy đủ 5/5, 06-12) |

## Lỗi thường gặp

| Lỗi | Nguyên nhân |
|---|---|
| Import báo sai định dạng | `sources.json` không phải array object, hoặc thiếu `build` sau khi thêm file |
| Source không xuất hiện | file nằm trong `skipped/`, `enabled: false`, hoặc chưa build |
| Tìm kiếm rỗng | rule search sai / domain đổi |
| Mục lục rỗng | rule toc sai, site chặn, hoặc thiếu `tocUrl` cố ý mà rule không đọc lại HTML trang sách |
| Chương rỗng | rule content sai, nội dung mã hoá hoặc lazy — xem `.agents/skills/legado-source-kit/references/04-anti-scraping.md` |
| Trùng source | hai file cùng `bookSourceUrl` |

### Lượt v9 (15-12): web hiện sẵn tên nhờ JS trang tự nhận và lưu trong trình duyệt, app đọc nguyên văn API

Người dùng báo sách `Vững vàng tu tiên: Một phát bắt được, khoảnh khắc phân giải` (`fanqie`, `bookid`
`7623805331092540440`, chương 1 `cid` `7623805518884127256`) ở app ra "Phương xa"/"Nguyên lai" còn web ra "Phương
Viễn"/"Thì ra", kèm ảnh bảng Name trên web đã có sẵn 5 dòng (tên nhân vật chính ra "Phương Viễn", cùng "Hồng
Mộng", "Minh Khí Kiếm", "Hỏa Nguyên Công", "Thanh Mộc Công") và nhắc đọc bộ là tên hiện sẵn, không cần bấm tải.
Đo: `readchapter` API có `defaultname` dài **0** với ba biến thể header lẫn khi gọi kèm truy vấn kiểu web
`&ngmar=readc&sty=1&exts=` và chữ ký đã sắp thứ tự (`code 0`, `via_tl` **qt-2019**, `data` **73 110** ký tự),
không có header `X-ReqId`. Trang chương **90 823 B** không nhúng chữ Hán của 5 mục đó và ô `namewd` rỗng;
`namesys.php?host=fanqie&book=7623805331092540440` trả **170 660 B** / **19** hàng, không hàng nào khớp đúng bộ 5
dòng, và **0** lần "thì ra". Trong `qtOnline.js` (**383 850 B**), `meanstrategy` tự ghi tên nhận được vào ô Name
(`namew.value="$"+na+"="+…`, **2** chỗ) rồi `saveNS()` (**16** chỗ) lưu vào `localStorage` theo khoá `host+book`,
lần vẽ sau `excute()` đọc lại và áp lên thẻ `<i>`; chương 1 không có 4 từ "Hồng Mộng"/"Minh Khí Kiếm"/"Hỏa Nguyên
Công"/"Thanh Mộc Công" (**0** lần mỗi từ), nên bộ 5 dòng là dữ liệu tích trong trình duyệt khi đọc bộ. Web còn
vẽ qua `hanviet.js` cùng bộ thay từ của trang (`dictionary`, `meanengine`, `nametree`) và nhánh AI dịch khi có
`X-ReqId`, nên ra "Phương Viễn"/"Thì ra"; app chỉ có nguyên văn API nên giữ "Phương xa"/"Nguyên lai". Không sửa
rule; đã cài lại nguồn repo lên máy (`--save`); chi tiết `experience.md` §42.

### Lượt v10 (15-12): rule tự gộp tên và đổi nghĩa như JS web cho chương fanqie

Thử lại trang web thật bằng Playwright với POST `readchapter` trả đúng JSON API và chặn mọi request ra ngoài IP
máy chủ: web vẫn ra "Phương Viễn" **19**, "Phương xa" **0**, "Thì ra" **1**, "Nguyên lai" **0** dù ô Name và
`localStorage` rỗng. Tức `qtOnline.js` tự gộp các thẻ một chữ Hán theo họ + tần suất lặp của chương
(`people2`/`testcommon`, `titleCase` theo thuộc tính `h`) và đổi nghĩa theo ngữ cảnh bằng `meanstrategy`, không
cần gói tên máy chủ. Đã chèn `__stvMergeNames` vào `ruleContent.content` của `legado/books/sang-tac-viet.json`
trước bước bỏ thẻ `<i>` (danh sách họ/hậu tố viết bằng `\uXXXX` để dòng thêm mới **0** chữ Hán):
`ruleContent` **9 058 → 22 153** ký tự, file **34 997 → 49 468 B**, `sources.json` **590 260 → 604 730 B**,
`legado/books/*.json` **581 701 → 596 172 B**, vẫn **24** khoá. Sau `--save`, chương 1
`7623805331092540440` ra "Phương Viễn" **19**, "Phương xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết" **11**,
"Minh Khí Kiếm" **2**, "Thì ra" **1**, "Nguyên lai" **0**; chương 325 sách `1046194994` (`cid` `878981659`)
vẫn "Kagami" **0**, "Tần Thắng" **29** + "Tần thắng" **1** = **30**, chữ Hán **0**.

### Lượt v11 (15-12): sửa gộp nhầm tiền tố và gộp tên với thẻ nhiều chữ Hán

Người dùng báo sau khi cài nguồn vẫn lỗi văn bản "Phương Viễn Thực Chỉ" và "Phương Viễn Ý Thức Trung". Nguyên
nhân là nhánh gộp tiền tố thẻ hai chữ kết thúc bằng trợ từ sở hữu dùng `res=[i,i2,'p'+i3]` nên gộp luôn token
kế tiếp; đổi thành `res=[i,'p'+i2]` chỉ lấy tiền tố. Đo chương 1 sau sửa: "Phương Viễn Thực Chỉ" **0**,
"Phương Viễn Ý Thức" **0**, "Phương Viễn ngón trỏ" **1**, "Phương Viễn" **19**. Bổ sung thêm nhánh gộp họ với
thẻ sau nhiều chữ Hán khi chữ đầu lặp cặp với họ từ **2** lần trở lên: tách phần dịch của chữ tên riêng khỏi
thẻ, ghép họ + chữ tên theo `h` rồi giữ phần còn lại; nếu phần còn lại cùng thẻ kế tiếp tạo thẻ ghép đã có
trong chương thì lấy bản dịch của thẻ ghép đó; không đổi trường `t` để giữ nguyên số đếm cặp/triple. Kích thước:
`ruleContent` **22 153 -> 24 602** ký tự, file **49 468 -> 51 995 B**, `sources.json` **604 730 -> 607 258 B**,
`legado/books/*.json` **596 172 -> 598 699 B**, vẫn **24** khoá. Sau `--save`: chương 1 sách
`7623805331092540440` "Phương Viễn" **19**, "Phương xa" **0**, "Hồng Mộng" **2**, "Minh Khí Quyết" **11**,
"Minh Khí Kiếm" **2**, "Thì ra" **1**, "Nguyên lai" **0**; chương 2 (`cid` `7624041636418290200`) "Phương
Viễn" **16**, "Phương xa" **0**, "Phương Viễn phi thường" **1**, "Minh Khí Quyết" **12**; chương 3 (`cid`
`7624342729522168344`) "Phương Viễn" **32**, "Phương xa" **0**, "Phương Viễn nhìn về phía" **1**, "nhìn từ
xa" **0**, "Minh Khí Quyết" **6**; chương 325 sách `1046194994` (`cid` `878981659`) "Kagami" **0**, "Tần
Thắng" **30** + "Tần thắng" **1** = **31**, chữ Hán **0**. Chi tiết `experience.md` §44.

### Lượt v12 (15-12): tối ưu tốc độ gộp tên của nguồn Sáng Tác Việt

Người dùng báo tải chương chậm hơn bản cũ. Probe tách mốc thời gian trên máy (chương 2 `cid`
`7624041636418290200`) cho thấy `merge` chiếm **5 733 ms** trên tổng **7,3 s**, trong khi fetch chỉ ~**1,1 s** và
decode **14 ms**. Nguyên nhân là `gat` biên dịch `new RegExp` mới cho từng thuộc tính của từng thẻ `<i>`
(**869** thẻ, ~**4 345** lần) và `tc2` quét lại toàn bộ danh sách token mỗi lần gọi. Đã cache regex theo khoá
thuộc tính và cache `tc2` theo chuỗi khoá, xoá cache khi nhánh gộp đổi `nd.t`; đầu ra vẫn khớp từng ký tự với
bản trước trên fixture ba chương. Sau `--save`, `merge` còn **100 ms**; thời gian "Lấy thành công" tới "Hoàn
tất": chương 1 **1,6 s**, chương 2 **1,0 s**, chương 3 **1,1 s**, chương 325 **1,4 s** (trước: **7,7 / 7,3 /
8,6 / 10,6 s**). Văn bản bốn chương giữ nguyên số đo ở Lượt v11, chữ Hán **0**. `ruleContent` **24 602 -> 24 767**
ký tự. Chi tiết `experience.md` §45.

### Lượt v13 (15-12): thêm cache chapterkey 90 giây cho nguồn Sáng Tác Việt

Người dùng gửi file nguồn cũ `Sáng Tác Việt (VN)` và báo bản repo vẫn chậm hơn. Nguồn cũ lưu `base|rc|key` vào
`source.getVariable()` theo khoá `host#bookid` trong **90 000 ms** nên các chương liên tiếp bỏ qua
`grantcontext` + `evalWebView`; bản repo thiếu đoạn này nên mỗi chương tốn thêm ~**0,5-1,1 s**. Đo cùng lúc trên
máy: nguồn cũ chương 1 **0,54 s**, chương 3 **0,55 s**, chương 325 **3,25 s**; bản repo trước sửa **1,64 /
1,12 / 1,38 s**. Đã port lại cache `host#bookid`, thêm nonce cho mốc `__KEY__`, lưu cache khi đọc thành công,
xoá khi lỗi hoặc gặp chữ Hán. Sau `--save`: chương 1 **0,60 s**, chương 2 **0,40-0,61 s** (ấm cache; lần đầu
**1,73 s**), chương 3 **0,66 s**, chương 325 **1,35 s**; văn bản và số đếm giữ nguyên Lượt v11/v12, chữ Hán
**0**. `ruleContent` **24 767 -> 26 197** ký tự, file **52 166 -> 53 619 B**, `sources.json` **607 428 ->
608 881 B**, `legado/books/*.json` **598 870 -> 600 323 B**. Chi tiết `experience.md` §46.

### Lượt v14 (15-12): tối ưu sâu tốc độ gộp tên của nguồn Sáng Tác Việt

Người dùng báo bản mới tải ~**40** chương trong khi nguồn cũ `Sáng Tác Việt (VN)` tải **100** chương cùng thời
gian, kèm file nguồn cũ. Đã kiểm lại: nguồn cũ gộp tên bằng bảng `namesys.php` nên nhanh nhưng văn bản tệ hơn
nhiều ("Phương xa" thay vì "Phương Viễn", "Nguyên lai" thay vì "Thì ra", chương 325 thành "Kagami"), không thể
dùng lại. Đã viết lại đường nóng của `__stvMergeNames`: tách thẻ bằng `indexOf`, lấy `t` trực tiếp, đọc lazy
`h/v/p` và chữ, kiểm tra họ bằng `SUR.indexOf`, chỉ dựng bảng đếm cho token một ký tự thuộc họ, dùng map lồng
thay khoá nối chuỗi, cache `han2`, tính `n3` theo nhu cầu và quét khoảng trắng bằng `charCodeAt`; giữ nguyên
mọi luật gộp và cập nhật động. Đầu ra khớp từng ký tự với HEAD trên fixture chương 2/3/325. Probe chương 4
(`cid` `7624418927266775576`, lặp gộp **5** lần, `--save`): HEAD `fecf087` **576 ms** (**115 ms**/lần) xuống
**205 ms** (**41 ms**/lần, ~**2,8x**), tiệm cận nguồn cũ ~**33-40 ms**. Đo Node 500 lần: HEAD **1,75 / 2,08 /
2,74 ms** xuống **0,46 / 0,52 / 0,62 ms** mỗi lần gộp trên chương 2/3/325. Sau `--save` bản repo: chương 1
**0,85 s**, chương 2 **0,54-0,80 s**, chương 3 **0,96 s**, chương 4 **0,52 s**, chương 5 **1,28 s**, chương
325 **1,22 s**; văn bản giữ nguyên số đo ở Lượt v11/v13, chữ Hán **0**. `ruleContent` **26 197 -> 29 122** ký
tự, file **53 619 -> 56 600 B**, `sources.json` **608 881 -> 611 862 B**, `legado/books/*.json` **600 323 ->
603 304 B**; `catalog.py build` và `validate` **0** lỗi **0** cảnh báo. Chi tiết `experience.md` §47.

### Lượt v15 (15-12): tối ưu tiếp đường nóng gộp tên Sáng Tác Việt

Người dùng yêu cầu test/đẩy tốc độ nhanh nhất có thể. Đã bỏ hẳn việc quét `SUR` cho token nhiều ký tự (chỉ
token `t` đúng **1** ký tự mới xét gộp), dùng lại kết quả `SUR.indexOf(t)`, gom cập nhật động `adjP` thành
`adjAll`, bỏ chuẩn hoá khoảng trắng lặp trong `titleCase`, tính `seg`/`atH`/`atX` một lần mỗi node, ghép đầu ra
chỉ tại các đoạn đã đổi và thay regex `ignp` bằng `badp`. Đầu ra vẫn khớp từng ký tự với HEAD trên fixture ba
chương. Node 500 lần: HEAD **1,79 / 2,25 / 2,65 ms** -> Lượt v14 **0,39 / 0,48 / 0,58 ms** -> bản này **0,28 /
0,36 / 0,43 ms** mỗi lần gộp (~**5,6-6,1x** so với HEAD, thêm ~**25%**). Probe máy chương 4 **10** vòng cùng
lúc tải cao: bản trước **850 / 876 ms**, bản này **713 / 755 / 760 ms** (~**15%** nhanh hơn; tương ứng ~**34
ms**/lần khi máy rảnh, sát/ngang nguồn cũ **~33-40 ms**). Sau `--save`: chương 1-5/325 **1,50 / 0,98 / 0,75 /
1,11 / 0,77 / 1,84 s**; văn bản giữ nguyên số đo Lượt v11/v13, chữ Hán **0**. `ruleContent` **29 122 -> 29 109**
ký tự, file **56 600 -> 56 589 B**, `sources.json` **611 862 -> 611 851 B**, `legado/books/*.json` **603 304 ->
603 293 B**; `catalog.py build` và `validate` **0** lỗi **0** cảnh báo. Chi tiết `experience.md` §48.
