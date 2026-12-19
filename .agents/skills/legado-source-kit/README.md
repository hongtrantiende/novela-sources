# Skill tạo nguồn Legado

> **Vị trí hiện tại (19-12-2026):** skill chuẩn nằm ở `.agents/skills/legado-source-kit/`;
> `.qoder/skills/legado-source-kit/SKILL.md` chỉ là con trỏ. Khuôn mẫu scaffold và đoạn `@js:` ở
> `templates/` gốc repo, script cầu nối máy thật ở `tools/devtools/`, CLI ở `tools/cli/novela.py`.
> Phần lịch sử bên dưới kể giai đoạn skill nằm trong `legado/skill/`.

Ngày **05-12-2026** ba skill được gộp về **một** folder `legado/skill/` (trước đây nằm rải ở
`.agents/skills/legado-source-kit/`, `legado-source-creation/`, `legado-source-devtools/`). Nội dung chép từ repo
`hongtrantiende/novela-md3`, commit `eac542e88`, đường dẫn gốc `.qoder/skills/`.

Ngày **09-12-2026** folder được **đồng bộ lại một chiều** từ head `219b8a74e` của bản gốc (ba lượt sửa hướng dẫn kế tiếp
sau `eac542e88`): **9** tệp `references/01`–`08` và `references/11`, `templates/harness_rule.py`, hai mục **§32–§33** của
`experience.md` (bản gốc đánh số §24–§25) kèm hai dòng mục lục, và §6 của hub viết lại theo số đo mới. Có **4** chỗ cố ý
không đụng vì là chữ riêng của repo này: `references/09`, `references/10`, `creation/`, `devtools/`.

**27 file / 450 330 B** (đo `git ls-files` + `wc -c`, 14-12, đã trừ phần byte rút gọn khi sửa link nội bộ).

| Phần | File | Byte | Dùng khi |
|---|---:|---:|---|
| `SKILL.md` | 1 | 17 851 | Hub — ba luật sắt, vòng 8 bước, bảng "tình huống → file cần đọc" |
| `experience.md` | 1 | 226 681 | Nhật ký bài học §1–§40 theo khuôn §0; mục kế tiếp là **§41** |
| `references/01`–`11` | 11 | 135 322 | Từng chuyên đề: giới hạn engine, cú pháp rule, các trường, chống scraping, khám phá/search, cầu nối máy, mã lỗi, luật repo, kiểm kê nguồn, skill ngoài, site khó |
| `templates/` | 6 | 10 116 | Khuôn: bảng expectation, `explore-tabs.json`, `harness_rule.py`, 3 khuôn `@js:` |
| `creation/` | 3 | 31 283 | Cú pháp rule chi tiết: `css` / `xpath` / `json` / `@js:` / `\|\|` / `&&`, các mục trong "Sửa nguồn sách", `reference.md`, `examples.md` |
| `devtools/` | 4 | 20 996 | Kết nối máy thật: dịch vụ web HTTP `1122`, WebSocket debug `1123`, POST `/saveBookSource`, script `bridge_debug.py`, `source_roundtrip.mjs`, `ws_debug.ps1` |

Ngoài folder skill, lượt 09-12 thêm **`legado/fixtures/`** — 4 file / **7 830 B** kết quả đo thật trên điện thoại qua cầu
nối (`wikicv`, `lcread`, `hentaiz`, `damconuong`), chép từ `.qoder/sources/fixtures/` của bản gốc; xem ghi chú ở
`references/06-device-bridge.md` §F.

Riêng phần kit (hub + nhật ký + references + templates) là **19 file / 389 970 B**; bản gốc ở `novela-md3` là **19
file / ~174 600 B** — lệch nhau vì bản này có bảy mục nhật ký không có ở bản gốc: §24 (audio), §25 (video), §26 (nguồn
video Hoa), §27–§28 (sắp xếp khi tìm kiếm), §29 (khám phá cho `twkan`), §30 (Việt hoá `alicesw-com`), §31 (form đăng nhập
+ chip trạng thái `sangtacviet`); §32–§33 thì ngược lại, chép từ chính bản gốc; §35 (ba lỗi chỉ máy thật mới lộ, `truyendich`) và §36 (nguồn vòng
trong máy + Khám phá bằng tab từ khoá, `novel-sound`) là chữ riêng của repo này; §37 (sửa nguồn **đã cài sẵn** trong
app + bảng từ khoá lọc phải đo từ HTML, `banshanren`) cũng vậy.

## Điểm khác bản gốc (đối chiếu tay, 09-12)

`diff -r` với bản gốc **không còn là phép thử đúng** cho cả folder nữa: `references/09`, `references/10`, `creation/`,
`devtools/` là chữ riêng của repo này, còn `references/03-fields.md` và `experience.md` giờ là bản hợp hai bên. Những chỗ
lệch so với `novela-md3` @ `219b8a74e`:

- `SKILL.md`: `../legado-source-creation/` → `creation/`, `../legado-source-devtools/` → `devtools/` (3 dòng); bước 8 ghi
  rõ **6 nhánh** của repo app; mục 6 viết lại cho khớp folder gộp + số đo 09-12 + đường dẫn fixture.
- `references/06-device-bridge.md`: thêm **5** dòng §F nói fixture của repo này nằm ở `legado/fixtures/`.
- `references/03-fields.md`: mục G lấy theo bản gốc (ruleReview là khối chết), mục H giữ nguyên chữ của repo này.
- `references/09-source-inventory.md`: **bản riêng cho repo này** — kê 26 book source + 2 RSS source đang nằm trong
  `legado/`, kèm bẫy từng nguồn và hợp đồng validator; bản gốc kê 23 file trong `.qoder/sources/`.
- `references/10-external-skills.md`: hai đoạn kể vụ vendor kit `kychitoge` và lane đã gỡ, chỉ có ở bản này.
- `creation/SKILL.md` (4 chỗ) và `devtools/SKILL.md` (2 chỗ): chỉ đổi link `../legado-source-kit/…` → `../…`.
- `experience.md`: §22–§23 kể chuyện dọn repo này nên chữ khác bản gốc; §32–§33 chép nguyên trạng hai mục §24–§25 của bản
  gốc, chỉ đổi số thứ tự — nhưng §33 từ 09-12 có thêm đoạn **"Đính chính 09-12"** bác hai chỗ trong "cái bẫy thứ hai"
  (lớp nhận lời gọi của `java.get`, và bản một tham số), và **§34** là mục mới của repo này. Hai chỗ đó vì thế **không**
  còn khớp bản gốc nữa.

Ba dòng nữa bị đổi **chữ** (không phải link) vì ràng buộc ký tự khi commit ở repo này — U+250C/U+2514 (glyph khung
dùng để mở/đóng dòng log) và U+2265 (dấu "lớn hơn hoặc bằng") không được phép xuất hiện trong dòng thêm:
`experience.md` §33 (viết thành "cặp dòng mở/đóng", "từ 130 ms trở lên") và `references/06` §G (cùng cụm
"từ 130 ms trở lên"). Nghĩa giữ nguyên, chỉ khác cách viết; `diff -r` với bản gốc sẽ báo hai tệp này lệch thêm vài
dòng, đó là lệch **có chủ đích**.

## Thứ tự đọc

1. `SKILL.md` — nó là mục lục, chỉ đường sang từng `references/NN`.
2. Cần hiểu rule sâu hơn → `creation/SKILL.md`.
3. Cần test trên máy → `devtools/SKILL.md`.
4. Cần biết nguồn nào đang có và bẫy của nó → `references/09-source-inventory.md`.
5. Làm xong một nguồn → **ghi bài học mới** vào `experience.md` theo khuôn §0 (mục kế tiếp là **§37**),
   rồi chắt phần tái sử dụng sang `references/` tương ứng.

## Vị trí hiện tại (từ 19-12-2026)

Skill quay lại layout chuẩn kiểu Ext-Vbook: bản gốc ở `.agents/skills/legado-source-kit/`, con trỏ Qoder ở
`.qoder/skills/legado-source-kit/SKILL.md`. `.gitignore` chỉ còn chặn `.qoder/settings.local.json` nên con trỏ
được track. Dữ liệu nguồn vẫn ở `legado/books/` và `legado/rss/` để không phá entrypoint, `sources.json` ở root.
Đầu vào cho agent vẫn là `.agents/AGENTS.md` — file đó trỏ tới `.agents/skills/legado-source-kit/SKILL.md`.

## Lưu ý về đường dẫn chéo

Trong skill vẫn còn các tham chiếu kiểu `docs/dev/operating-knowledge.md`, `docs/dev/source-knowledge.md`,
`.qoder/sources/…`, `.qoder/skills/…`, `api.md`. **Chúng trỏ về repo gốc `hongtrantiende/novela-md3`, không phải
repo này**, ví dụ `https://github.com/hongtrantiende/novela-md3/blob/main/docs/dev/operating-knowledge.md`.
Kiến thức của **repo này** nằm ở `../../.agents/AGENTS.md`, `../../docs/` và `../../memory/`.

Bảng đối chiếu khi gặp đường dẫn gốc trong chữ:

| Đường dẫn trong `novela-md3` | Chỗ tương ứng ở repo này |
|---|---|
| `.qoder/skills/legado-source-kit/` | `.agents/skills/legado-source-kit/` (hub, `experience.md`, `references/`) + `templates/` ở root |
| `.qoder/skills/legado-source-creation/` | `.agents/skills/legado-source-kit/creation/` |
| `.qoder/skills/legado-source-devtools/` | `.agents/skills/legado-source-kit/devtools/` + script ở `tools/devtools/` |
| `.qoder/sources/*.json` (book source) | `legado/books/` — **31** JSON / 581 701 B |
| `.qoder/sources/*rss*.json`, `sources.json` | `legado/rss/` — **2** JSON + aggregate (4 file / 40 282 B) |
| `.qoder/sources/fixtures/<nguon>/` | `legado/fixtures/<nguon>/` — **4** file / 7 830 B |
| `docs/dev/operating-knowledge.md`, `docs/dev/source-knowledge.md`, `api.md`, `app/src/...` | **không copy sang đây** — đọc bản gốc trên GitHub |
