---
name: legado-source-devtools
description: Quy trình ket noi dien thoai - dich vu web - adb de CAI, SUA, TEST nguon truyen Legado/Novela-MD3 tren may that. Gom bat/kiem tra Dich vu web (HTTP 1122 / WebSocket 1123), day nguon qua POST /saveBookSource, doc lai GET /getBookSource, sua vong tron get->edit->save, go loi qua WebSocket /bookSourceDebug (key: URL tuyet doi->Info, chua '::'->Explore, '++URL'->Toc, '--URL'->Content, con lai->Search), force-close app de reload cache, dung Node cho UTF-8 tieng Viet, adb install ban debug. Dung khi nguoi dung noi: ket noi may, cai nguon, sua nguon, push nguon, test/debug nguon, saveBookSource, bookSourceDebug, dich vu web, IP LAN, "nguon khong hien", "day nguon qua may", va khi agent chay tren CLOUD (khong cung LAN): cau noi Termux `novela-up` = app + Caddy + cloudflared quick tunnel + `scripts/bridge_debug.py`.
---

# Kết nối & làm việc với nguồn Legado trên máy thật (devtools)

Skill này covers **công cụ + quy trình** (kết nối, cài, sửa, test) cho nguồn truyện trên app Legado/Novela-MD3 chạy ở điện thoại. Viết **rule** nguồn thì xem skill `legado-source-creation`.

## Bước 0 — QUAN TRỌNG NHẤT: thiết lập kết nối trước khi làm gì
Mọi thao tác cài/sửa/test đều đi qua **dịch vụ web của app trên máy**. Nếu chưa thông được cổng này thì đừng làm tiếp.
1. Xác định **IP LAN của máy** (vd `192.168.5.23`) — máy và PC phải cùng mạng WiFi.
2. **Bật Dịch vụ web** trong app: `Cài đặt → Dịch vụ web → Bật` (giữ màn hình bật). App chạy **HTTP ở `webPort` (mặc định 1122)** và **WebSocket ở `webPort+1` (1123)**.
3. **Kiểm tra thông:** mở `http://<IP>:1122/getBookSources` trên PC → thấy JSON (kể cả rỗng `源列表为空`) là OK. `Unable to connect` = service chưa bật/app bị tắt/màn hình tắt/sai IP.
4. Bật service **không cần chạm máy** (khi app bị đóng): mở app bằng adb rồi service tự chạy:
   `adb shell monkey -p <applicationId> -c android.intent.category.LAUNCHER 1`
   (không `start-foreground-service` trực tiếp được vì `WebService` không exported).

## Bước 0b — Agent ở CLOUD / máy không cùng LAN: cầu nối Termux (cách đang dùng hiện nay)
Sandbox cloud không vào được IP LAN của máy (NAT/4G). Chiều duy nhất sống là **máy gọi ra ngoài**:
`app (NanoHTTPD 1122 HTTP / 1123 WS) -> Caddy :18080 (basic_auth) -> cloudflared quick tunnel -> https://<name>.trycloudflare.com`.
Tool: **`docs/dev/tools/novela-up`** (copy vào Termux, `pkg install -y caddy cloudflared curl`).

1. Trên máy: `bash ~/novela-up` → script **in thẳng ra 3 dòng** `url = …`, `user = qoder`, `pass = …`
   (kèm cờ `PASS VỪA SINH MỚI` nếu nó vừa tạo `~/.novela_pass`). Người dùng chỉ việc copy nguyên khối.
   - `bash ~/novela-up status` → cũng in lại **url + user + pass** (không phải chạy `cat ~/.novela_pass` nữa).
   - Pass đổi → script `caddy reload` tại chỗ, khỏi force-kill.
   - **Tunnel chết thì cloudflared đổi tên URL khác** → phải xin lại `url`, pass thường giữ nguyên.
2. Trên sandbox: lưu pass vào `/root/.novela_pass`, rồi dùng helper
   **[bridge_debug.py](../../../../tools/devtools/bridge_debug.py)**:
   ```bash
   BRIDGE_URL=https://<ten>.trycloudflare.com python3 tools/devtools/bridge_debug.py \
       --src legado/books/<nguon>.json --save  "search:<tukhoa>"  "Nhan::https://…/url-kham-pha"  \
       "https://…/book/123.html"  "=https://…/txt/123/456.html"
   ```
   `--save` = `POST /saveBookSource` (quyền GHI — báo user trước). `=URL` là viết tắt của `--URL` (Content)
   vì argparse ăn dấu `--`. Log đầy đủ: `/tmp/bridge_debug.log`.
   - **Không pipe stdout của helper vào `head`.** Helper in từng frame WS, `head` đóng pipe sớm →
     `BrokenPipeError` làm chết luôn các key còn lại (log chỉ còn tới key đầu). Muốn xem ít thì
     `> /tmp/out.txt 2>&1` rồi `grep`/`sed` trên file.
   - **Xác minh sau khi `--save`:** `GET /getBookSource?url=<tag>` trả `{"data":{…}}` — phải đọc
     `["data"]`, đọc trực tiếp sẽ ra `None` cho mọi trường. UTF-8 có dấu (kể cả chữ Hán trong
     `bookSourceComment`) đi qua Caddy + quick tunnel **nguyên vẹn**, nên không cần viết ASCII không dấu.
3. Đọc log theo **con số**: app in nhãn debug bằng tiếng Trung, mỗi rule có `┌<nhãn>` rồi `└<giá trị>`.
   `└…:0` = rule list sai; `◇…:N` = số sách thật lấy được; exception in nguyên stack.

| Mã / triệu chứng | Nghĩa | Xử lý |
|---|---|---|
| HTTP **401** | pass Caddy ≠ pass đang dùng | chạy `bash ~/novela-up` trên máy, xin lại khối cred |
| HTTP **530/1033**, WS rớt ngay | tunnel chết | chạy lại `novela-up`, lấy **URL mới** |
| Cổng 18080 = **401** khi `curl` | đúng, Caddy đang chắn | không phải lỗi |
| Cổng 1122 = **000** | chưa bật Dịch vụ web trong app | Cài đặt → Dịch vụ Web → bật |
| WS đóng ngay, không có event | nguồn chưa có trong DB | chạy lại với `--save` (debug tra DB, không đọc file) |

### adb (khi cần cài APK / mở app)

- Đường dẫn: `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe`.
- `adb devices` rỗng → máy chưa kết nối. USB: cắm cáp + bật **Gỡ lỗi USB**. Không dây: `adb connect <IP>:<port>` (cần bật Gỡ lỗi qua Wi-Fi, port đổi mỗi lần).
- Cài: `adb install -r -t <apk>`. **Bản debug là app RIÊNG** (`applicationId` hậu tố `.debug`, DB trống) → phải **đẩy trọn nguồn** vào nó, không chỉ 1 field.
- `git`/`gh`/`adb` hay "Access is denied" trong sandbox → **chạy ngoài sandbox**.

## Cài / đẩy nguồn (push)
- `POST /saveBookSource` — body = **MỘT** BookSource JSON (upsert theo `bookSourceUrl`). `POST /saveBookSources` — mảng.
- `GET /getBookSource?url=<bookSourceUrl>` — đọc 1 nguồn. `GET /getBookSources` — danh sách.
- **Vòng tròn sửa an toàn (giữ nguyên các rule khác):** get → đổi vài field → save. Mẫu Node: **[source_roundtrip.mjs](../../../../tools/devtools/source_roundtrip.mjs)**.
- **Bắt buộc dùng Node (không PowerShell 5.1) khi nguồn có nhãn tiếng Việt:** PowerShell `ConvertTo-Json` + `GetBytes` gây **mã hoá kép** (`Mới`→`MÃ¡Â»Âi`). Node `fetch` + `JSON.stringify` giữ UTF-8 đúng.
- **Ép kiểu khi build object:** nguồn lấy về là PSCustomObject; khi sửa bằng PS phải chuyển `PSObject.Properties` sang hashtable rồi `ConvertTo-Json -Depth 30`. Nhưng tốt nhất là làm trong Node.

## Sửa nguồn (edit)
- **Ưu tiên sửa trực tiếp trong app** (màn **Sửa nguồn sách**, 6 tab) với nhãn có dấu — app xử lý UTF-8 đúng.
- Hoặc get→edit→save qua dịch vụ web (dùng Node).
- Sau khi web-service ghi DB: **app đang cache danh sách nguồn trong bộ nhớ** → **force-close app** (vuốt tắt) rồi mở lại để UI thấy thay đổi. **Debug WS đọc DB trực tiếp** nên thấy ngay không cần mở lại.

## Test nguồn (debug)
- **WebSocket** `ws://<IP>:1123/bookSourceDebug`, gửi `{"tag":"<bookSourceUrl>","key":"<...>"}`. `key` quyết định target:
  - URL tuyệt đối (bắt đầu `http`) → **Info** (kèm Toc).
  - chứa `::` → **Explore** (`Nhãn::URL`).
  - `++<URL>` → **Toc**. `--<URL>` → **Content**.
    - **Vì sao ta dùng `=URL` mà skill khác dùng `--URL`.** `z1131392774/legado-book-source-skill`
      (`scripts/legado-debug.py`, 17 468 B) truyền key dạng `--key="<...>"` — có dấu `=` nên argparse không thể
      nuốt chuỗi bắt đầu bằng `--`. Helper của ta nhận key ở **vị trí**, nên `--URL` bị hiểu nhầm là cờ và lỗi
      trước khi tới điện thoại; `=URL` là alias sạch cho trường hợp đó. Cùng quy ước ở 3 mốc còn lại
      (từ khoá trần = Search, `URL` = Info, `++URL` = Toc, `Nhãn::URL` = Explore).
  - còn lại → **Search** (theo từ khoá).
  - Thiếu nguồn trong DB → WS trả `source_not_found` rồi đóng.
- **RSS WebSocket** `ws://<IP>:1123/rssSourceDebug`, gửi `{"tag":"<rssSourceUrl>","key":"<...>"}` (`key` tuỳ chọn, thiếu thì dùng mặc định của nguồn): key là từ khoá → **Search**; `Phân loại::<URL>` → **Sort**; URL thô hoặc `@js:` → **Content**. Thiếu nguồn → `source_not_found`.
- **Web trang SourceDebug** (mở `http://<IP>:<cổng>/`): chọn loại nguồn (sách/RSS), nguồn, target, key; log tiếng Việt theo giai đoạn, lọc log; đổi `bookSourceUrl` sẽ hỏi xác nhận rồi lưu mới/xoá nguồn cũ. Nguồn sách còn có tab **Kiểm tra nguồn** gọi `GET /getSourceHealthSources` và `POST /checkSourceHealth` (`{id,keyword}`; id = md5(URL) cắt 24 hex thấp; tối đa 5 nguồn chạy tuần tự, ≤200 ký tự, chỉ đọc, tổng 55s; kết quả bước search/detail/catalog/content + trạng thái ok/slow/failed; lỗi invalidInput/busy/unavailable).
- Helper: **[ws_debug.ps1](../../../../tools/devtools/ws_debug.ps1)** — `powershell -File ws_debug.ps1 -key '<...>'`, log ra `_wslog.txt` (UTF-8) rồi **đọc bằng Read tool** (console Windows hiện `???`/mojibake).
- **Debug in-app:** nút **Gỡ lỗi nguồn** trong màn Sửa nguồn, chọn target + nhập URL/từ khoá.
- **PC bị chặn tần suất** (~15 request) → ưu tiên test bằng debug trên máy (IP/UA thật).
- Checklist: Info ra `name/author/coverUrl/tocUrl` đủ → Toc ra chương → Content ra chữ → Search/Explore ra danh sách → cuộn phân trang.

## Lỗi kết nối thường gặp
- `Unable to connect` tới `:1122`: service tắt / màn hình tắt / sai IP / khác mạng → bật lại + giữ màn hình + kiểm `ipconfig`/IP máy.
- Đẩy xong app **không hiện** nguồn/tab mới: **force-close** app (cache bộ nhớ).
- `saveBookSource` trả `isSuccess:false`: body sai JSON (thiếu `bookSourceUrl`, escape lộn) → validate bằng Node `JSON.parse` trước khi gửi.
- Nhãn **dấu bị lỗi**: do push qua PowerShell → push lại bằng Node, hoặc sửa trong app.

## Tài liệu liên quan
- **`../`** — bản tổng hợp một chỗ: quy ước key cầu nối + lỗi tầng kết nối
  (`references/06-device-bridge.md`), mã lỗi gắn trường rule (`references/07-error-codes.md`), ràng buộc commit/nhánh
  (`references/08-repo-rules.md`).
- Viết rule nguồn + cú pháp + case study: skill **`legado-source-creation`** (`SKILL.md`/`reference.md`/`examples.md`);
  nhật ký kinh nghiệm §1–18 đã chuyển sang **`../experience.md`**, cùng folder với quy trình tổng hợp.
- Nguồn đã lưu để import: **`.qoder/sources/`**.
