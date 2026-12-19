# `legado/books/` — book source Legado

Mỗi nguồn sách một file JSON tên `<slug>.json` (`slug` latin hoá không dấu, không thêm chữ "Truyen/Doc/Sach").
Trường bắt buộc theo `tools/cli/catalog.py`: `bookSourceName`, `bookSourceUrl`, và ít nhất một trong
`ruleSearch` / `ruleToc` / `ruleContent` phải có nội dung.

Aggregate sinh tự động, **không sửa tay**:

```bash
python3 tools/cli/novela.py create --type text --source "https://domain.com"   # scaffold tu template
python3 tools/cli/novela.py build      # ghi sources.json o root + legado/rss/sources.json
python3 tools/cli/novela.py validate   # kiem ca book lan RSS
```

Muốn giữ một nguồn ngoài aggregate (nguồn chờ, nguồn dễ chết) thì đặt vào `books/skipped/`.
Hai loại file backup bị `.gitignore`: `*.orig.json` và `*.V*-device-backup.json`.

Nguồn cần chia sẻ công khai nhưng không lộ rule/script: giữ metadata cơ bản dạng thường và mã hoá
từng trường nội dung bằng `NVS1:` (`tools/cli/novela.py encrypt <file> --partial` (hoac `tools/encrypt_source.py`), key qua `NVS1_KEY_HEX`).
Chi tiết: `../../.agents/skills/legado-source-kit/references/12-source-encryption.md`.

Cách viết rule: đọc `../../.agents/skills/legado-source-kit/creation/SKILL.md`. Kinh nghiệm thực chiến: `../../.agents/skills/legado-source-kit/experience.md`.
Kiểm kê đầy đủ kèm số đo từng nguồn: `../../.agents/skills/legado-source-kit/references/09-source-inventory.md`.

## Trạng thái hiện tại (đo 14-12-2026, sau khi dựng mới `languoduanju` (nguồn thứ **30**) và `baiduo` (nguồn thứ **31**), video kiểu **4**, **28** tab Khám phá (33 phần tử); lượt 13-12 đổi tên + mở tab cho `banshanren` lên **41** tab (46 phần tử)

| Chỉ số | Số đo |
|---|---|
| Nguồn hợp lệ (`catalog.py validate`) | **31**, `OK: 0 errors, 0 warning(s)` |
| Byte JSON trong folder | **581 701 B** |
| Tab khám phá cộng dồn (tab tĩnh trong file) | **1314** |
| Chỗ `{{page}}` cộng dồn | **916** |
| Khối `@js:` cộng dồn | **312** |
| Nguồn dùng `exploreUrl` dạng mảng JSON | **25/31** (`damconuong`, `wikicv`, `sayhentai` dùng chuỗi `Tên::URL`, `alicesw-com`, `sang-tac-viet`, `sang-tac-viet-cn` dùng `@js:`) |
| `sources.json` root | **590 260 B**, **31** phần tử |

Nhóm (`bookSourceGroup`, đếm theo phần trước dấu `;`, nên `Tiếng Việt;Audio` và `Tiếng Việt;Video` tính vào
`Tiếng Việt`, còn `Nội bộ; novel-sound` tính vào `Nội bộ`): `Tiếng Việt` **10**, `Tiếng Trung` **5** (`banshanren` gia nhập 13-12), `Video 18+` **4** (`languoduanju` gia nhập 14-12),
`Light Novel;Nước ngoài;docln` **1**, `Video` **1** (`hongguoduanju`), `Tranh 18+,Comic` **2** (`manga18fx`,
`sayhentai`), `Truyện Việt` **1**,
`Zi Zhi` (chu Han, nghĩa "tự chế") **1** (`twkan` — giữ nguyên nhãn nhóm của bản đang chạy trên máy), `Tự chế` **1**
(`alicesw-com`, lấy đúng nhãn nhóm của bản trên máy sau khi dịch), `Nội bộ` **1**
(`novel-sound`), và **3** nguồn bỏ trống (`alicesw`, `sang-tac-viet`, `sang-tac-viet-cn`).

**`sang-tac-viet` là nguồn duy nhất cho chọn kiểu sắp xếp lúc tìm kiếm** — nhưng **không** bằng nhãn `searchUrl`
(fork chỉ chạy URL đầu tiên, không có UI chọn sub-source) và **không** bằng biến nguồn (`ReferenceError`); mà bằng
đuôi từ khoá: `truong sinh#tuan`, `tu tien#moi`, `truong sinh#khong`. Không ghi gì = **lượt đọc tổng** (`sort=view`).
Bảng tag + số đo đối chiếu site: `../../.agents/skills/legado-source-kit/experience.md` §28.

**Từ 08-12, `sang-tac-viet.json` là gương của DB máy** (07-12 trở về trước repo giữ bản miền `sangtacviet.com`,
khác bản đang chạy ở **15/25** trường). Ba thứ mới, đều đã đo trên máy qua cầu nối:

- **Màn đăng nhập** (`loginUi` **4** mục): nút "Mở web để đăng nhập" chiếm cả hàng, "Kiểm tra đăng nhập" +
  "Đăng xuất" chung một hàng, rồi **một `select`** "Tên miền". **Không còn ô tài khoản / mật khẩu**
  và cũng không còn nút Đăng nhập kiểu form: web đòi captcha **trước khi** kiểm mật khẩu (`POSTCODE=200`,
  `POSTBODY=captcha`, đo **hai lần** trên chính mạng điện thoại bằng đúng credential người dùng đã nhập), nên
  đường POST từ form không bao giờ tới `success` — giữ lại chỉ thêm một nút chết. Đăng nhập thật diễn ra trong
  **trình duyệt app mở ra**: người dùng tick captcha ở đó, cookie vào thẳng jar của app nên mọi rule đọc được.
  Nhúng nguyên widget captcha vào màn hình thì không được: `loginUrl` chỉ với tới `java.startBrowser` (cửa sổ
  riêng) và `java.evalWebView` (WebView ẩn, nạp trang trắng, timeout 10 s). Nút "Đăng xuất" gọi thật
  `ajax=logout` (server trả `success`) rồi `removeLoginInfo()`, vì fork **không có** `java.clearCookie` — nếu bỏ
  cú đó thì phiên vẫn kẹt trong cookie jar dù form đã sạch. `login()` (nút mặc định của màn hình) lưu `select`
  xuống DB rồi kiểm tra phiên; chưa có phiên thì **chỉ báo**, không tự mở web (lượt v7 — web đòi Turnstile ngay khi
  mở nên mỗi cú bấm Đăng nhập trước đây đều ném người dùng vào màn "Xác thực hệ thống"). Muốn mở web thì bấm nút
  "Mở web để đăng nhập". Muốn hai mục **chung một hàng** thì không được chia
  `layout_flexBasisPercent: 0.5 + 0.5`: màn đăng nhập là `FlexboxLayout` (`row` + `wrap`) với divider 8dp giữa hai
  mục và `layout_margin` 3dp quanh mỗi nút, còn Flexbox phá hàng theo basis + margin **trước** khi grow/shrink nên
  100% basis luôn tràn, mục thứ hai bị đẩy xuống hàng dưới. Bản chốt bỏ hẳn basis ở hai nút đó, chỉ giữ
  `layout_flexGrow: 1` để chúng tự chia theo bề rộng nội dung. Chi tiết ràng buộc `java.post` / binding không tồn tại:
  `references/03` §H.
- **Ngôn ngữ: tách thành HAI nguồn thay vì một `select`.** Người dùng báo "đặt tiếng Việt mà vẫn có lúc ra chữ Hán".
  Đo ra hai lớp nguyên nhân. Lớp nhãn: `ruleContent` cũ thử theo thứ tự **biến nguồn → `loginInfoMap['lang']` →
  `java.get('stv_lang')`**, nên một giá trị cũ ở bất kỳ kênh nào thắng cả ô chọn. Lớp sâu hơn và mới là thứ không
  sửa bằng UI được: cookie jar của app giữ `transmode=chinese` **theo host**, và rule **không xoá nổi** —
  `java.clearCookie` không tồn tại, viết `document.cookie='transmode=;max-age=0'` trong `java.evalWebView` thì jar
  **không đổi** (WebView và jar là hai kho riêng), gửi header `Cookie: … transmode=;` thì **thua** vì app nối cookie
  của jar vào sau header (đo 08-12: tỉ lệ chữ Hán 79% giữ nguyên sau cả hai cách). Chốt: mỗi nguồn cố định một ngôn
  ngữ trong rule (bỏ biến nguồn, bỏ `lang`, bỏ ô chọn, bỏ `variableComment` — **25 → 24** khoá), bản Việt lấy mirror
  `dns1.stv-appdomain-00000001.org` trước (mirror có jar sạch: cùng chương ra `len=8003`, chữ Hán `0%`, từ điển áp
  `26` mục; trục IP đang nhiễm ra `82%`), rồi **tự xoay miền** khi thấy >20% chữ Hán. Bản Hán giữ nhánh
  `transmode=chinese` và bỏ khối lấy từ điển. Số đo và bảng probe: `docs/legado/books.md` mục "Tách thành hai nguồn".
- **Chip trạng thái tài khoản đầu màn Khám phá**: `id="dsname"` không xuất hiện là **đúng một** chip
  "Chưa đăng nhập", chip cảnh giới **không hiện** — kể cả khi web trả trang rỗng (jar còn `PHPSESSID=deleted`
  thì `/user/0/` trả `200` + `Content-Length: 0`; đo trên máy: `LEN=0` → **67** tab, `C0="Chưa đăng nhập"`).
  Đã đăng nhập mới có chip tên nhân vật + chip "Cảnh giới: …", và cảnh giới chỉ hiện khi đọc được thật.
  Chạy thật ra **67-68** tab (66 tab cũ + 1 chip khi chưa đăng nhập, 2 chip khi đã có hồ sơ), `{{page}}` vẫn sống
  nguyên trong URL do `@js:` sinh. Giá: mỗi
  lần tải Khám phá thêm một request ~32-105 KB. `experience.md` §31.

**`twkan` vừa có Khám phá (07-12)** — nguồn này từ trước tới nay chạy được Tìm kiếm / Đọc nhưng `enabledExplore: false`
và `exploreUrl` rỗng. Sandbox gọi thẳng là bị Cloudflare chắn `403`, nên toàn bộ khảo sát đo qua cầu nối trên máy thật
(`experience.md` §29). 25 tab = 5 bảng xếp hạng + 10 thể loại đang tiếp diễn + 10 thể loại hoàn thành, khuôn URL duy
nhất `/novels/<loai>_<the loai>_<trang thai>_<trang>.html`. Một lưu ý khi cài lại bằng cầu nối: `POST /saveBookSource`
không giữ `bookSourceName` có chữ Hán (DB trả nhãn suy từ domain), nên file này đặt tên ASCII `Twkan` đúng như máy
đang chứa; `bookSourceGroup` và 25 nhãn tab thì vẫn giữ nguyên dấu.

**`alicesw-com` là bản Việt hoá của nguồn đang cài trong app** (08-12) — khác `alicesw.json` (`.tw`, copy từ
`novela-md3`) ở đúng chỗ người dùng cần: `jsLib` + `loginUi` + `loginUrl` đầy đủ, 50 tab Khám phá sinh bằng `@js:`,
và toàn bộ màn đăng nhập đã đổi sang tiếng Việt. Ràng buộc phải nhớ khi sửa: **nhãn ô nhập là khoá tra cứu**, cùng
nhãn ô nhập phải trùng tuyệt đối giữa `loginUi[i].name` và các khoá `r["<nhãn>"]` trong `loginUrl` (đo thật:
khop **5/5**), còn `ruleBookInfo.init` chỉ ghi một khoá `so["ID truyện"]` — đổi chữ là mất luôn phần điền sẵn ID. Chữ Hán còn lại **113** ký tự đều là khoá tra cứu
trong `jsLib` (110) hoặc dấu câu fullwidth (3), không hiển thị ra UI. Đã gỡ hết icon ở nhãn tab Khám phá, màn đăng
nhập và mọi chuỗi rule hiển thị; dấu tick `U+2714` đổi thành `*`. Chi tiết: `../../docs/legado/books.md` và
`../../.agents/skills/legado-source-kit/experience.md` §30.

**`truyendich` là nguồn dựng mới 11-12** (`truyendich.me`, thương hiệu trong `<title>` là TruyenDichAI) —
web dịch truyện sang tiếng Việt, mỗi truyện có **hai bản** (Dịch AI và Convert) dùng chung một slug, nên
`bookUrlPattern` nhận cả `/doc-truyen/<slug>` và `/doc-truyen/cv/<slug>`, và `ruleToc.chapterUrl` tự nối
`?edition_type=convert` khi sách mở từ bản Convert. Site là Next.js App Router + Cloudflare, **không** có
`__NEXT_DATA__`. Ba phát hiện quyết định hình dáng nguồn:

- **Trang danh sách bỏ qua `?page`.** `/danh-sach/<x>` và `/the-loai/<x>` trả HTML **giống hệt nhau** cho trang 1
  và trang 2 (đo trực tiếp: cùng 10 thẻ đầu), vì site nạp tiếp bằng cuộn vô hạn phía client. Đọc chunk
  `app/the-loai/[slug]/page-9a442751c3c23d59.js` thấy hai endpoint nó gọi: `/api/lists/<danh-sach>?page=&size=`
  và `/api/categories/<the-loai>?page=&size=`, trả `{total,page,size,items}`. 26 tab Khám phá của nguồn đi thẳng
  vào hai endpoint đó (`size=40`) nên vuốt xuống ra trang khác thật; `tien-hiep` total **2029**, `kiem-hiep`
  **481**, `dam-my` **245**, `bach-hop` **109**. Item API cũng đủ `author`/`status`/`image_url`/`editions[].description`
  nên thẻ danh sách có cả tác giả, trạng thái và giới thiệu — thứ mà card HTML không có.
- **Trường `kind` được app truyền vào `@js:` dưới dạng DANH SÁCH**, không phải chuỗi: `String(result)` ra
  `[ongoing]`, nên `s=='ongoing'` bao giờ cũng sai và chip thể loại im lặng rỗng trên máy trong khi harness
  offline báo đúng. Rule phải lấy phần tử đầu của list rồi mới so.
- **Mỗi giá trị trong header phải qua `String()`.** `java.get(url, headers)` của fork trả **Response** (có
  `.body()`), còn `java.get(url)` một tham số trả chuỗi; nhưng nếu giá trị header là chuỗi nối (`B+'/'`) thì
  Rhino giữ kiểu `ConsString` và ném `ClassCastException` ngay lúc nhét vào Map — cú ném nằm trong `try/catch`
  nên cả nhánh rơi (bản convert, rồi trang HTML) **chết im**, biểu hiện là "nội dung trống" dù API có chữ.
  Đây là lỗi chỉ máy thật mới lộ: offline cả hai nhánh đều pass vì mock không qua Rhino.

Hai thứ nữa cùng đợt: `wordCount` của trang sách là số chương in theo kiểu nhóm nghìn (`2,454`), app tách dấu
phẩy thành **hai chip** "2" và "454" → rule chặn dấu phẩy bằng `##,##` (đủ 3 segment, không có cặp `##` cuối).
Và site có cửa chống bot thật: sau vài chục request từ một IP thì chapter API trả `trust_challenge=verify_now`
kèm `content` rỗng, HTML chương nhét khối `mystic-cipher` và bỏ trống `#original-content-tab` — nguồn **không**
vượt cửa đó, chỉ giảm tốc (`concurrentRate` `1/900`, `enabledCookieJar`) và để `ruleContent` rơi AI → convert →
HTML → trả rỗng. Số đo 5 mốc trên máy và chi tiết rule: `../../.agents/skills/legado-source-kit/references/09-source-inventory.md`,
`../../.agents/skills/legado-source-kit/experience.md` §35.

Lịch sử: **10** nguồn cũ (`dualeotruyenkf`, `gongzicp`, `jjwxc`, `mangaball`, `novel-archive`, `novela`,
`damconuong`, `manga18fx`, `sang-tac-viet`, `wikicv` — 286 789 B) bị xoá ngày 05-12 ở commit `622936d`; đợt dựng lại
này lấy nguyên file đã kiểm chứng bằng điện thoại trong repo `hongtrantiende/novela-md3` (`.qoder/sources/`), giữ lại
**4** nguồn cũ trùng tên và thêm mới **15**, loại bản đối chiếu `sang-tac-viet.pristine.json`. Muốn xem bản cũ:
`git checkout backup/pre-cleanup-20261205 -- legado/books`. Ngày **08-12** thêm file thứ **24**: `alicesw-com.json`,
mirror bản đang chạy trên điện thoại sau khi Việt hoá (không phải copy từ `novela-md3`), rồi file thứ **25**:
`sang-tac-viet-cn.json`, bản tách chữ Hán của `sang-tac-viet`. Ngày **09-12** thêm file thứ **26**:
`sayhentai.json` — cũng là mirror DB máy, nhưng khác hai mirror ở trên ở chỗ nguồn này **đã chạy trên máy từ trước**
mà lane **không hề có file** (nó không nằm trong 15 nguồn dựng lại từ `.qoder/sources/` ngày 05-12).
Ngoại lệ đối chiếu: `sang-tac-viet.json` (**34 997 B** sau lượt bỏ từ điển `namesys.php` ngày 15-12; trước đó **38 024 B**) **không** còn là copy từ `novela-md3` nữa — từ 08-12 nó
là bản đang cài trong APK (`bookSourceUrl` `http://14.225.254.182`) cộng hai thay đổi ở trên; các nguồn khác vẫn
nguyên trạng. Đây là lần thứ hai lane bị lệch vì lấy file repo thay vì đọc DB máy (`experience.md` §30 → §31);
`sayhentai` là lần thứ ba, và là lần đầu lệch tới mức **nguồn hoàn toàn vắng mặt trong lane**. Ngày **11-12** thêm file thứ **27**: `truyendich.json` (**12 188 B**), nguồn mới dựng từ đầu, không phải mirror.
Ngày **12-12** thêm file thứ **28**: `novel-sound.json` (**45 398 B**, `exploreUrl` **32 060 B**, **7** khối `@js:`) — file đầu tiên trong kho **không fetch web**,
mà gọi HTTP API vòng trong máy của một app đọc truyện khác đang chạy trên chính thiết bị đó.
Ngày **13-12** thêm file thứ **29**: `banshanren.json` (**13 564 B**, **13 568 B** sau cú sửa escape 14-12, `exploreUrl` **6 633** ký tự = **46** phần tử)
— lần thứ hai repo lấy nguyên bản từ DB máy (`GET /getBookSource?url=`, **6 774 B**) thay vì tự dựng, và là lần đầu
phạm vi sửa chỉ là **đổi tên + nhóm sang Latin** cùng **mở tab Khám phá** (**16** tab -> **46** phần tử),
**5** rule giữ nguyên từng ký tự, trừ `nextContentUrl` được viết lại ở tầng escape ngày 14-12. `experience.md` §37.

Ngày **14-12** thêm file thứ **30**: `languoduanju.json` (**18 858 B**, `bookSourceType` **4**, `customOrder` **105**, `exploreUrl` **3 652** ký tự = **33** phần tử = **28** tab + **5** hàng nhóm). Đây là nguồn đầu tiên có tab phân trang viết theo biểu thức nội tuyến `{{page==1?'':page+'/'}}`: site trả **404** cho `/x/1/` và bỏ qua `?page=`, còn biểu thức thì app chạy thật (đo qua cầu nối 14-12, tab ra **17** sách). `experience.md` §38.

Ngày **14-12** thêm file thứ **31**: `baiduo.json` (**7 998 B**, **25** khoá, **6** khối JS, `exploreUrl` **10** phần tử = **8** tab + **2** hàng nhóm) cho `https://m.baiduo.net`. Đây là nguồn đầu tiên của lane ship mà tầng Nội dung **không** lấy được văn bản: Cloudflare đặt luật **theo đường dẫn** — mọi `/story-<id>-<n>.html` trả **403** với `cType: managed`, còn trang chủ, thể loại, bảng xếp hạng, mục lục và ảnh bìa vẫn mở `200`. Ba tầng còn lại đều đã đo trên máy (Explore **50** / **31** / **100** sách, Search **6** sách, Toc **119** chương / 2 trang và **279** / 3 trang rồi **85**, **27**; bìa theo id **9/9** `200 image/jpeg`), vì vậy nguồn đi theo khuôn `references/11` §C2: `loginUrl` chạy `java.startBrowser` + `loginUi` **2** nút mở web và kiểm tra lại, `ruleContent` trả câu báo tiếng Việt khi WebView chưa vượt thử thách. `experience.md` §40.

**`novel-sound` là nguồn vòng trong máy đầu tiên (`127.0.0.1:18921`, 11-12 → 12-12).** Nó không có domain nào cả: `bookSourceUrl` là một cổng loopback, nên mọi khảo sát và đo đều phải chạy trên điện thoại qua cầu nối, và nó mang một **điều kiện sống** mà không nguồn nào khác có: app kia phải đang ở tiền canh. Ba chữ ký cổng đã đo: refused sau **3-12 ms** = app chưa bật; `SocketTimeoutException` lúc **4 520 ms** (timeout đặt 9 000) và **20 047 ms** (timeout đặt 40 000) = app bị Android đóng băng khi ở nền; **200** = tiền canh. Bốn đường đọc (`search/fanqie`, `books/{id}`, `books/{id}/directory`, `chapters/{item_id}`) mở cho mọi client vòng trong máy, không cần mã năng lực; mục lục trả **toàn bộ chương trong một request** (đo 1 086 / 3 268 / 4 193 / 3 680) nên `nextTocUrl` để trống; nội dung là văn bản thuần (`crypt_status=2`, `text_type=1`) nên không cần giải mã.

Khám phá **có** nhưng không phải tab danh sách của app: route `recommend/homepage` tồn tại thật (**296 179-702 352 ký tự**/trang, sách lồng ba tầng, không có `next_offset` ở mức `data`) nên bị bỏ; `exploreUrl` là mảng **27** phần tử = **24** tab từ khoá thể loại + **3** hàng chia nhóm, mỗi tab gọi lại `search/fanqie` với `offset={{ (page - 1) * 10 }}`. Điểm đặc biệt so với luật chữ cấm của lane: từ khoá thể loại buộc phải là chữ Hán (api hỏi thẳng trang Fanqie) nên **lưu dưới dạng percent-code** ngay trong URL — file vẫn **0** byte ngoài ASCII; nhãn tab thì viết tiếng Việt có dấu và `/saveBookSource` giữ nguyên cả 27 nhãn (khác `twkan`, nơi chữ Hán bị thay bằng nhãn suy từ domain). Hai bẫy phải trả giá đã ghi thành luật: route chương trả **500 ngẫu nhiên ~16%** ngay trên cùng một id (nên `chapterUrl` là URL mồi luôn 200 `/health?cid=` và `ruleContent` tự gọi lại tối đa 5 lần), và khối `@js:` **không** coi item JSON là chuỗi (nên mọi URL động phải nối rule kiểu `field@js:'<gốc>/...' + String(result)`). Đo máy đủ năm mốc 11-12 và chuỗi Khám phá hoàn chỉnh 12-12; không đặt `checkKeyWord`. `experience.md` §36, `references/09`.

## Ngoại lệ ký tự (có chủ đích, đừng "làm sạch")

Ràng buộc 0 chữ Hán / 0 emoji áp dụng cho **chữ do repo này viết** (README, docs, commit message). File nguồn JSON là
bản sao **nguyên trạng** từ `hongtrantiende/novela-md3` (ngoại lệ: `alicesw-com.json` mirror bản đã Việt hoá đang
chạy trên máy, `sang-tac-viet.json` gương DB máy, `sang-tac-viet-cn.json` bản tách mới, `sayhentai.json` gương DB máy
và sạch **0** CJK / **0** emoji): sửa một ký tự là mất khả năng
đối chiếu, và ở nhiều nguồn Trung ký tự đó nằm ngay trong rule nên sửa là hỏng nguồn. Đo thật số ký tự ngoài vùng cho
phép:

| File | Số ký tự | Nằm ở trường nào |
|---|---:|---|
| `alicesw.json` | **430** | `bookSourceComment` (872 ký tự), `ruleContent.content` (650), `ruleSearch.kind` (271) |
| `alicesw-com.json` | **113** | `jsLib` (110 — toàn bộ là khoá tra cứu Hán→Việt của bảng `ASW_vi`, không hiển thị ra UI), 3 dấu câu fullwidth (`bookSourceComment` 1 phẩy, `exploreUrl` 1 phẩy, `ruleBookInfo.intro` 1 `U+3000`) |
| `sto9.json` | **30** | `bookSourceComment` (2 053), `ruleBookInfo.wordCount` (53), `ruleContent.replaceRegex` (34) |
| `talebed.json` | **4** | `checkKeyWord` và `ruleSearch.checkKeyWord` |
| `manga18fx.json` | **3** | ba emoji `U+1F525`, `U+1F38C`, `U+1F4DA` trong nhãn tab của `exploreUrl` |
| `twkan.json` | **28** | `ruleContent.replaceRegex` (26 — các chuỗi watermark tiếng Trung site chèn vào cuối chương), `bookSourceGroup` (2); `bookSourceName` là `Twkan` ASCII vì cầu nối không giữ tên chữ Hán, 25 nhãn tab và `bookSourceComment` cũng Latin nên **0** |
| `sang-tac-viet.json` + `sang-tac-viet-cn.json` | **0 CJK, 0 emoji** | từ 08-12 hai file này sạch hoàn toàn: `variableComment` bị xoá khi tách nguồn, phần comment từng có 4 chữ Hán đã viết lại, và ba ký tự pictograph (`U+1F004` + cặp cờ `U+1F1FB` `U+1F1F3`) đã gỡ. Còn **12** ký tự `U+2606` (ngôi sao rỗng) quây nhãn tab "Trang chủ" trong `exploreUrl` — lấy nguyên từ bản trên máy, không thuộc vùng cấm |
| `sources.json` (root, sinh tự động) | **624** | tổng hợp từ các nguồn trên: **621** CJK + **3** emoji, đúng bằng tổng CJK của các file sách — dump **không** còn thặng dư kể từ 14-12, vì hai nguồn mới nhất không giao chữ Hán cho aggregate |

Hai nguồn khác vẫn giữ nguyên escape `\uXXXX` nên file là ASCII thuần dù giá trị sau parse có chữ Hán:
`lcread.json` (**13** ký tự) và `nmkl.json` (**3**). Hai file mới nhất thì **0** chữ Hán sau parse:
`banshanren.json` viết escape Unicode **ngay trong regex JS** của `ruleContent.nextContentUrl` (bốn chữ Hán khớp
dòng phân trang, hai dấu chéo ngược trong JSON, một dấu sau khi giải mã), còn `languoduanju.json` bỏ hẳn
`checkKeyWord` vì từ khoá khớp buộc phải là chữ Hán — bốn từ khoá ASCII `GV`, `BL`, `18`, `520` đo 14-12 đều trả
**0** thẻ. Ba file trong số đó **0** byte ngoài ASCII; `languoduanju.json` từ lượt sửa bìa có **1 584** byte ngoài ASCII nhưng toàn bộ là dấu tiếng Việt — **0** chữ Hán, **0** emoji, vẫn qua cổng ký tự. Hệ quả thực tế: khi quét diff, **7** file JSON là nơi duy nhất báo
CJK/emoji — đó là dữ liệu nguồn có từ trước, không phải văn bản viết mới.


**Sửa bìa `languoduanju` (14-12).** Tab không có bìa không phải lỗi rule: `pic.hfdqcn.cn` trả ảnh đã mã hoá AES-128-CBC (200, `binary/octet-stream`, byte đầu `fa749cc2`), site tự giải bằng `plugins/crypto-worker.js` **194 317 B** với key `f5d965df75336270` và iv `97b60394abc2fbe1`. Rule mới cho `coverUrl` ở cả Khám phá, Tìm kiếm, Chi tiết tự tải byte thô qua `Packages.okhttp3` (Jsoup trên máy **không có** `byteBody`), giải mã, xét magic rồi trả `data:` URI và cache theo đường dẫn không tham số 86 400 s. Số đo trên máy: một ảnh lạnh 39/50/69 ms (min/avg/max), tab `/gv/` 18 lời gọi **900 ms** / **363 456 B** / **484 886** ký tự URI, tab `/gv/tags/xiaoxianrou/` **1 142 ms**, cache nóng 18 lời **0,40 s**; cả tab từ lúc đếm được 17 thẻ đến lúc ra sách **2,50 s**. Đã giải ngược byte ghi trong log máy: webp 34 555 ký tự → 25 898 B `RIFF`+`VP8 `, jpeg 263 603 ký tự → 197 684 B `ffd8ffe0`, 0 exception. File tăng **12 881 → 18 858 B**, `<js>` **6 → 8**, `bookSourceComment` **2 866 → 4 929** ký tự.
## Việc còn nợ trên dữ liệu nguồn

- `hentaiz.json` + `hentaivietsub.json`: vẫn còn chuỗi `@css:` lặp ở nhánh sau của `||` (Legado đưa nguyên cụm cho
  jsoup nên nhánh đó nổ `SelectorParseException`).
- `macthu.json`: bìa đang lấy `/240/`, nên nâng lên `/480/`.
- `nmkl.json` (order 99): chưa đẩy vào DB máy.
- `hongguoduanju.json` (order 102): offline **65/65**, đã cài lại vào app sau khi bật đăng nhập và đo qua cầu nối
  không hồi quy (Search 10, Khám phá 3 tab × 24, Toc 5, Content ra MP4 thật); vô danh thì mỗi phim chỉ giai được
  **3-5 tập đầu** kể cả phim `pay_type: 0` — đây là cửa tài khoản nên nguồn đã bật `enabledCookieJar` + `loginUrl`,
  **chưa đo lại sau khi người dùng đăng nhập**, và chưa có ai bấm play thật (`.agents/skills/legado-source-kit/experience.md` §26).
  Lượt 08-12 đổi lại thứ tự giai URL: hai endpoint play-info **chỉ trả 200 khi chạy trong app** (gọi từ sandbox ra
  `400`), còn đường công khai `/video/public/<item_id>/360p.mp4` đo `mvhd` ra **đúng 10.0 giây** — bản xem thử, nên để
  cuối kèm toast. Bản full của một tập qua `fallback-play-info` đo `content-length` **18 536 692 B**.
- **26** nguồn ở đây thì **19** là bản sao file từ `novela-md3`, còn **7** nguồn repo này tự dựng hoặc chỉnh sâu
  (`metruyenaudio`, `tutienhoi`, `hongguoduanju`, khám phá của `twkan`, bản Việt hoá `alicesw-com`, bản tách
  `sang-tac-viet-cn`) hoặc gương từ DB máy (`sayhentai`); muốn chắc phải
  test lại qua dịch vụ web 1122/1123 bằng
  `../../tools/devtools/bridge_debug.py`.
- `twkan.json` (order 1): khám phá mới thêm đã cài vào DB máy và đo thật qua cầu nối — cả 5 tab xếp hạng + một số tab
  thể loại ra sách, phân trang khác nhau, chuỗi Info → Toc → Content chạy suốt (có truyện 1742 chương). Các tab thể
  loại còn lại dùng đúng khuôn URL đã đo nên chưa mở từng tab.
- `alicesw-com.json` (order 1): đã cài vào DB máy và đo Search / Explore / Info → Toc → Content bằng nhãn tiếng Việt,
  **nhưng chưa bấm thử nút đăng nhập** sau khi đổi nhãn — form khớp theo đúng chuỗi nhãn nên phần điền sẵn
  (`ruleBookInfo.init` → `r[...]` → `so[...]`) mới chỉ được chứng minh bằng so khớp khoá tĩnh, chưa bằng lượt gửi thật.
  Endpoint `/api/v1/search/hot` trả `404 page not found` trên mọi dòng đã probe, nên cụm tag nóng của Khám phá luôn
  rỗng; đó là bug có sẵn trong nguồn gốc, không phải do dịch.
- `truyendich.json` (order **103**): mới chuyển Khám phá sang `/api/lists` + `/api/categories` nên mới chỉ mở thử **3** tab (`kiem-hiep` trang 1 + trang 2, `truyen-hot`); **17** tab thể loại và **5** tab danh sách còn lại dùng đúng khuôn URL đã đo nên chưa mở từng tab. Nhánh rơi của `ruleContent` (bản convert rồi trang HTML) mới chứng minh được một lần trên máy — ở chương **1** `co-chan-nhan` gọi thẳng `?edition_type=convert` (**12 392** ký tự); chưa đo được cú rơi tự nhiên vì cả IP máy lẫn IP sandbox đều đang bị `trust_challenge=verify_now` khi thử chương **863** `pho-la-chi-chu` (API trả `content` rỗng, HTML chỉ còn **29** ký tự trong `#original-content-tab` và có `mystic-cipher`).
