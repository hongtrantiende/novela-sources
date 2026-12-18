# 06 — Cầu nối điện thoại: bật, đẩy, đo, đối chiếu

## A. Kiến trúc đang dùng (agent ở cloud)

Sandbox không vào được IP LAN của máy ⇒ chiều duy nhất sống là **máy gọi ra ngoài**:
`app (NanoHTTPD 1122 HTTP / 1123 WS) -> Caddy :18080 (basic_auth) -> cloudflared quick tunnel -> https://<ten>.trycloudflare.com`

Tool: **`docs/dev/tools/novela-up`** copy vào Termux (`pkg install -y caddy cloudflared curl`).

1. Trên máy: `bash ~/novela-up` → in ra **3 dòng** `url = ...`, `user = qoder`, `pass = ...`
   (kèm cờ `PASS VUA SINH MOI` nếu vừa tạo `~/.novela_pass`). Người dùng copy nguyên khối gửi cho agent.
2. `bash ~/novela-up status` cũng in lại url + user + pass. Đổi pass → script `caddy reload` tại chỗ.
   **Tunnel chết thì cloudflared đổi tên URL khác** ⇒ phải xin lại `url` (pass thường giữ nguyên).
3. Trên sandbox: lưu pass vào `/root/.novela_pass`.

## B. Helper và hợp lệ của key

```bash
python3 .qoder/skills/legado-source-devtools/scripts/bridge_debug.py \
    --url https://<ten>.trycloudflare.com --user qoder --pass "$(cat /root/.novela_pass)" \
    --src .qoder/sources/<nguon>.json [--save] [--log /tmp/x.log] [--timeout 60] \
    "<tu-khoa>"  "https://.../book/123.html"  "++https://.../catalog/"  "=https://.../txt.html"  "Nhan::https://.../rank/"
```

| Key | Target | Lưu ý |
|---|---|---|
| `<từ khoá>` trần | **Search** | |
| `URL` tuyệt đối | **Info** (kèm Toc + Content chuỗi) | |
| `++URL` | **Toc** | |
| `=URL` | **Content** | `=URL` là alias của `--URL`; helper nhận key ở **vị trí** nên `--URL` bị argparse nuốt |
| `Nhãn::URL` | **Explore** | |

**Ràng buộc đã trả giá:**
- **`--src` BẮT BUỘC mọi lần chạy**, kể cả khi không `--save` — thiếu là lỗi `the following arguments are required: --src`.
- **Không pipe stdout của helper vào `head`** — helper in từng frame WS, `head` đóng pipe sớm gây `BrokenPipeError`
  làm chết luôn các key còn lại. Muốn xem ít: `> /tmp/out.log 2>&1` rồi grep trên file.
  Tái hiện 09-12: `BrokenPipeError` tại `bridge_debug.py:118`, key thứ hai **không chạy một dòng nào**.
- `--save` = `POST /saveBookSource` — **quyền GHI**, báo user trước.
- Log đọc theo **con số**: app in `┌<nhãn>` rồi `└<giá trị>`; `└...:0` = rule list sai; `◇...:N` = số sách thật.
- **Nhưng `:0` không phải lúc nào cũng là rule hỏng.** Đo 09-12: nếu **mọi** nhãn `Lấy tên sách`, `Lấy tác giả`,
  `Lấy phân loại`, `Lấy giới thiệu` đều ra giá trị rỗng, và nhãn `Lấy liên kết mục lục` in lại **chính URL vừa đưa**,
  thì nguyên nhân là URL đó **không thuộc nguồn** (slug của wikicv có hậu tố `-ID`, cắt mất là thành trang lạ) —
  engine đem trang lạ phân tích theo `ruleBookInfo` nên rỗng hết, rồi tái dùng nó làm URL mục lục và ăn 404 **giả**.
  Luôn lấy liên kết sách từ kết quả Search in ra, đừng tự ghép chuỗi.

## C. Mã lỗi tầng cầu nối (đo thật)

| Triệu chứng | Nghĩa | Xử lý |
|---|---|---|
| HTTP **401** | pass Caddy khác pass đang dùng | xin lại khối cred từ `novela-up` |
| HTTP **530** / code **1033**, WS rớt ngay | tunnel chết | chạy lại `novela-up`, lấy **URL mới** |
| Cổng 18080 trả **401** khi curl thẳng | **đúng** — Caddy đang chắn | không phải lỗi |
| Cổng 1122 trả **000** | chưa bật Dịch vụ web trong app | Cài đặt → Dịch vụ web → bật, giữ màn hình |
| WS đóng ngay, không event | nguồn chưa có trong DB | chạy lại với `--save` (debug tra DB, không đọc file) |

## D. Đối chiếu DB máy với file JSON (đây là chỗ hay báo nhầm nhất)

```
GET /getBookSources  ->  200, 764 150 B, 17 nguồn   (đo 09-12 qua cầu nối, APK .113; mốc 986 141 B / 33 nguồn là số cũ hôm 05-12)
```

- **Chiều ngược hay bị bỏ qua: fixture trong repo có thể CŨ HƠN DB máy.** Đo 09-12 với `wikicv`: **11 trường lệch**,
  bản trên máy mới hơn hẳn (`searchUrl` dạng `?q={{key}}&qs=1`, tên "Wiki Dịch", `concurrentRate 1/300`, có `loginUi`,
  `loginUrl`/`header` viết `@js:`, `exploreUrl` dạng JSON, `ruleContent.content = id.bookContentBody@tag.p@text`
  thay vì `@textNodes`). Quy tắc: trước khi sửa nguồn, kéo `GET /getBookSource?url=` về đối chiếu đã, đừng tin file.
- `/getReplaceRules` **không giống các endpoint khác**: `data` là **chuỗi JSON lồng** (double-encoded), phải
  `json.loads(d["data"])` lần thứ hai mới ra mảng. Đo 09-12: 2 quy tắc, tên chứa chữ cái toán học in đậm và ký tự
  đồ uống nóng đi qua Caddy + tunnel nguyên vẹn (thêm bằng chứng cho §E).

- `GET /getBookSource?url=<tag>` trả `{"data":{...}}` — **phải đọc `["data"]`**, đọc trực tiếp ra `None` mọi trường.
- App **bơm thêm 3 khoá** khi lưu: `ruleContent.themeAware = false`, top-level `customButton`, `eventListener`
  ⇒ DB **24** khoá so với file **22**. So nguyên `dict == dict` sẽ **báo khác giả**.
- **Đo chính xác 09-12 bằng một nguồn probe tạm** (file 16 khoá → DB 20 khoá): app thêm **5** khoá top-level
  `customButton`, `enabledCookieJar`, `eventListener`, `respondTime`, `weight` + `ruleContent.themeAware`, và
  **thụt lại** những khoá không thuộc entity — đặt `checkKeyWord` ở top-level thì nó **biến mất im lặng**, không log,
  không báo lỗi (`checkKeyWord` thật ra thuộc `SearchRule`, tức `ruleSearch.checkKeyWord`). Số 24/22 ở trên là cho
  nguồn đầy đủ field; nguồn gọn field thì lệch vẫn đúng bản chất: **đếm khoá theo entity, không theo file**.
- **Đường ghi đã đo đủ cả hai chiều 09-12**: `POST /saveBookSource` (một object) → `isSuccess:true`, nguồn hiện ra
  trong `GET /getBookSources` ngay; `POST /deleteBookSources` đòi **mảng object BookSource đầy đủ** (lấy nguyên
  `["data"]` từ `GET /getBookSource?url=` mà đưa, không gửi mỗi URL), trả `data:"Đã thực hiện, danh sách nguồn đã
  được cập nhật"`. Xoá xong danh sách về đúng **17 nguồn / 764 150 B** như trước lúc ghi ⇒ không sót dữ liệu.
- Cách đúng: so **từng chuỗi rule** (`ruleContent.content`, `ruleBookInfo`, `ruleToc`, `ruleSearch`, `ruleExplore`)
  + độ dài `bookSourceComment` + `bookUrlPattern` + `searchUrl` + `lastUpdateTime`, hoặc tính md5 từng chuỗi.
  Đã áp dụng: `ruleContent.content` **1 453 ký tự / md5 6970411989fa**, giống hệt.
- Sau khi ghi DB, **app cache danh sách nguồn trong bộ nhớ** ⇒ force-close app rồi mở lại mới thấy đổi ở UI.
- **Chưa có đường nào giữ được khoá lạ vào DB.** Ô **JSON gốc** thêm ở màn sửa nguồn (từ `.112`) giữ khoá lạ khi *đang soạn*
  và khi copy/chia sẻ, nhưng `BookSourceSaveAction` vẫn round-trip qua `GSON.fromJson(draftJson, BookSource)` nên
  mọi khoá ngoài entity mất khi lưu thật — việc này thuộc R2b (`docs/dev/source-engine-plan.md`). Vì vậy muốn một khoá lạ
  sống sót thì chỉ có nước để nó trong `bookSourceComment` hoặc đổi cách app đọc.
  Debug WS đọc DB trực tiếp nên thấy ngay.

## E. Push Unicode

**Bắt buộc dùng Node/Python, không dùng PowerShell 5.1** — `ConvertTo-Json` + `GetBytes` gây **mã hoá kép**
(`Mới` → `MÃ¡Â»Âi`). UTF-8 có dấu đi qua Caddy + quick tunnel **nguyên vẹn** (đo với comment nguồn có chữ Hán).

## F. Fixture: đã bắt đầu làm từ 09-12, vẫn còn thiếu phần lớn

Mọi HTML đo được (`/tmp/bk_*.html`, `/tmp/fc2.html`, `/tmp/fcat.html`, `/tmp/fs.html`, `/tmp/fx-e*.log`) nằm ngoài
sandbox tạm và **sẽ mất**. Học `cloudmantou/xiangseSkill` (`tools/verification/*simulate.json`, 212 368 B): lưu kết quả
đã đo thành file nhỏ trong `.qoder/sources/fixtures/<nguon>/` để lượt sau đối chiếu **không cần bật cầu nối**.

Ở repo này fixture nằm tại **`legado/fixtures/<nguon>/2026-12-09-bridge.json`** — đường dẫn `.qoder/sources/fixtures/`
trong các tham chiếu gốc tương ứng với `legado/fixtures/`, vì folder `.qoder/` chỉ tồn tại bên `novela-md3`. Bốn file
đã copy sang đây (`wikicv`, `lcread`, `hentaiz`, `damconuong`, tổng 7 830 B) giữ nguyên nội dung, chỉ khác chỗ đặt;
muốn đối chiếu bằng `diff` thì chạy `diff legado/fixtures/<nguon>/… <bản gốc>`, không cần bật cầu nối.

Đã có fixture cho **4** nguồn có mặt ở cả DB lẫn repo — `.qoder/sources/fixtures/<nguon>/2026-12-09-bridge.json`
(`wikicv`, `lcread`, `hentaiz`, `damconuong`) — khuôn gồm `nguon` (bản đang sống trong DB + nhãn thật trên máy),
`ket_qua_debug_ws` (số sách / số chương / thời gian từng loại key), `file_vs_DB` (bao nhiêu trường chuỗi lệch,
rule có khớp không) và `ket_luan` hoặc `hanh_dong`. Ghi **số** và **độ dài**, không chép HTML hay văn bản chương,
nên mỗi file chỉ 1,2–3,1 kB — và **không nhét chuỗi chữ Hán vào fixture** (ràng buộc ký tự của bài commit),
muốn nói tới từ khoá CJK thì mô tả kiểu "4 ký tự chữ Hán, chính là `checkKeyWord`".
Kết quả đáng chú ý: `lcread` 30 sách / 140 mục lục / 3,230 s, `hentaiz` 1 sách / 1 mục lục / 1,106 s (nguồn video),
cả hai **rule khớp từng byte** với tệp trong repo, chỉ khác `bookSourceName` + `bookSourceComment`;
`damconuong.help` thì **chết từ điện thoại** (timeout 60,016 s, không có dòng "Lấy thành công" nào) — xem `07` mã
`SITE_DEAD_ON_PHONE`. Còn thiếu: `nmkl`, `macthu`, `talebed`, `docln`, `feixingwen`… chưa vào DB nên không đo được,
và HTML thô vẫn chưa lưu ở đâu cả.

## G. Khuôn probe nhiều endpoint trong MỘT lượt debug (dùng khi phải phân loại cả chục tuyến)

Thay vì bật cầu nối mười lần, nhét tất cả vào `ruleSearch.bookList` dưới dạng `@js:` và để `searchUrl` trỏ một
trang ngoài đã biết 200. Ba quy tắc sống còn (đo 05-12 với `ch6vip/novel-sound`, xem `experience.md` §33; các kiểu
trả về dưới đây đo lại 09-12 bằng probe sạch, xem §34):

1. **Phải có tiền tố `@js:`.** Thiếu nó chuỗi bị coi là JSONPath → trả rỗng **sau 5 ms**, không exception,
   không log. Thời gian là dấu chuẩn đoán: mọi HTTP thật từ 130 ms trở lên.
2. **Kiểu trả về của `java.get` phụ thuộc SỐ tham số**, không phải tên hàm. `java` ở đây là
   `io.legado.app.model.analyzeRule.AnalyzeRule` (đọc từ thông báo `InternalError`, chứ không phải `JsExtensions`
   như §33 từng ghi), và `java.getClass()` trả `null` nên **không dò overload bằng reflection được** — muốn biết
   một chữ ký có thật hay không thì gọi thử và đọc tên lớp trong lỗi. Ba bản đã đo:
   `java.get(url)` **không gọi HTTP**, trả chuỗi rỗng `len=0` sau 2 ms và **không ném lỗi** kể cả URL 404;
   `java.get(url, headers)` trả **`Connection.Response` của Jsoup** — dùng `r.statusCode()` + `String(r.body())`,
   `headers` nhận cả object literal JS lẫn `java.util.HashMap` (đo với nguồn để `header` trống, máy chủ vẫn echo
   đúng `User-Agent` của cú gọi); `java.get(url, headers, ms)` để tự đặt trần — không truyền thì mỗi endpoint hỏng
   ăn 30 s và log bị cắt. Hai lưu ý đắt: **mã lỗi không đọc được bằng `statusCode()`** vì non-2xx ném
   `org.jsoup.HttpStatusException` ngay ở cú gọi (phải `try/catch` + parse `Status=NNN` từ `String(e)`), và trần
   timeout đo được chỉ bằng **nửa** giá trị truyền (1 200 → chết ở 604 ms, 300 → 155 ms), nên đặt gấp đôi mức muốn
   chịu. Muốn đọc cookie của Response thì `r.cookie(tên)` — `r.cookies` là `undefined`, và cookie trống chỉ trả
   `null` chứ không báo lỗi gì thêm.
3. **Luôn kèm endpoint đối chứng** (một cổng chắc chắn refused, ví dụ `http://127.0.0.1:1/`) trong cùng phép đo,
   để phân biệt "không có dịch vụ" (refused 13–14 ms) với "có trinh nghe nhưng chặn im lặng" (timeout 3,5–15 s).

Khuôn nhỏ gọn: `@js:` dựng mảng `[[nhan, url, header], …]`, vòng `for` bọc `try/catch`, mỗi nhánh một
`java.log('PREFIX '+nhan+' :: code=… len=… t=…ms head=…')`, cuối script trả
`new Packages.java.util.ArrayList()` để phần tìm kiếm không nổ. Đọc log theo `PREFIX`.
