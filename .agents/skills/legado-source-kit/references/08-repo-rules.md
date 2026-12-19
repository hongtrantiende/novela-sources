# 08 — Ràng buộc repo và quy trình đóng góp (áp dụng MỌI lượt)

## A. Ngôn ngữ và ký tự

- Trả lời user và viết prose/comment trong file: **tiếng Việt có dấu đầy đủ**.
- **Commit message + release note: thuần ASCII** — 0 ký tự > 127, 0 dấu backtick.
- **Cấm tuyệt đối** trong mọi dòng THÊM MỚI: chữ Hán (U+3000–U+9FFF, U+FF00–U+FFEF) và emoji (> U+1F000).
  Nội dung do upstream mang vào thì **ghi rõ nguồn gốc**, không tính là dòng của ta.
- Bộ quét bắt buộc chạy **trước khi commit**:

```bash
git -c core.quotepath=false diff -U0 | python3 - <<'PY'
import sys
add=[l[1:] for l in sys.stdin.read().split('\n') if l.startswith('+') and not l.startswith('+++')]
cjk=[c for l in add for c in l if 0x3000<=ord(c)<=0x9FFF or 0xFF00<=ord(c)<=0xFFEF]
emo=[c for l in add for c in l if ord(c)>0x1F000]
inv=[c for l in add for c in l if ord(c) in (0x200b,0x200c,0x200d,0x200e,0x200f,0x2060,0xfeff)]
print('added',len(add),'CJK',len(cjk),'emoji',len(emo),'invisible',len(inv))
PY
```

  Lượt gần nhất (15-12): **78** dòng thêm, 0/0/0. Sau lượt này chữ Hán còn lại trong `sources.json` là **621** ký tự
  thuộc **7** file mirror cũ, **0** ký tự đến từ ba file mới nhất. Đã hai lần chữ Hán lọt vào: 5 cụm nhãn tab trong
  comment của `gen_fxw.py`, và hai chỗ trong docs (`AES` + một động từ giải mã, `thu gian` + `lu vao tu`). Cach xu ly:
  thay bằng mô tả ASCII/tieng Viet roi quat lai, khong dung cach xoa ca dong.

- **Muốn giữ chữ Hán trong rule thì escape ở tầng JS, không escape ở tầng JSON.** `tools/cli/catalog.py` dump
  `sources.json` với `ensure_ascii=False`, nên một giá trị lưu `\u672c` trong file nguồn vẫn hiện ra chữ Hán thật
  trong aggregate và bị cổng ký tự tính là dòng thêm của ta. Viết escape Unicode **ngay trong regex/chuỗi JS** của
  khối `<js>`: trong file JSON là hai dấu chéo ngược trước chữ `u`, giải mã xong còn một, QuickJS tự dịch ra chữ
  Hán cần tìm, còn mọi dòng của aggregate thuần ASCII. Đã dùng 14-12 cho **4** chữ Hán trong `nextContentUrl` của
  `banshanren` (file **13 564 -> 13 568 B**), đo lại trên máy vẫn nối `..._2.html` và **2** trang/chương. Trường hợp
  không nằm trong khối JS (ví dụ `checkKeyWord` của nguồn video, vốn bắt buộc là chữ Hán vì từ khoá ASCII trả
  **0** kết quả) thì bỏ hẳn khoá đó thay vì nhét chữ Hán vào repo.

## B. Nhánh và push

- Repo `hongtrantiende/novela-md3` mount tại `/data/workspace/novela-md3`; GitHub **đã đổi tên** sang
  `hongtrantiende/Novela-MD3` nên push vẫn chạy nhưng in warning "repository moved".
- **Sáu nhánh luôn cùng head**: `qoder/general-session-kawwbj`, `upgrade/3.26.31`, `upgrade/3.26.32`,
  `upgrade/3.26.33`, `upgrade/3.26.33-936e786`, `upgrade/3.26.34` (nhánh thứ sáu thêm từ lượt sync 3.26.34;
  tính đến bản `.113` cả sáu đều ở cùng một commit). Cú pháp: `git push origin HEAD:refs/heads/<nhánh>`.
- **Sửa `modules/web` thì phải build lại trong cùng commit**: `scripts/sync.js:5-7` tự thoát khi không chạy trong
  GitHub Actions, nên sau khi đổi mã web phải `pnpm build` rồi `rm -rf app/src/main/assets/web/vue && cp -r modules/web/dist app/src/main/assets/web/vue`;
  quên bước này thì APK vẫn mang bundle cũ. Đo 09-12-2026: chạy `pnpm build` trên head hiện tại tái tạo **đúng**
  bộ bundle đang commit (`index-C3pn5vbo.js` 52 419 B, `vendor-BCR4spso.js` 429 439 B, `BookChapter-cH7Z5wVa.js`,
  `BookShelf-BsONAJG0.js`, `loading-B2aI38qi.js`) và **0 byte > 127** ở mọi tệp `vue/`.
- **`main` chỉ push khi người dùng yêu cầu rõ cho từng lượt.** Luật cũ "không bao giờ push lên `main`" đã được chính
  người dùng đổi ngày 05-12-2026: lượt đó yêu cầu đồng bộ, `main` đi từ `7d4eee32d` lên cùng head (**11** commit được
  đưa lên, toàn bộ nằm trong `.qoder/` và `docs/dev/`, không chạm một dòng code app nào). Mặc định vẫn là
  **không đụng `main`** — làm việc trên nhánh nâng cấp, chỉ push khi user nói.
- Submodule `modules/miuix`, `modules/coui`, `modules/mochi` là **chỉ đọc**; sửa fork phải đánh dấu `// VH-FORK:`.

## C. Tài liệu phải cập nhật mỗi lượt

| File | Nội dung |
|---|---|
| `docs/dev/operating-knowledge.md` | mục §4.x mới cho từng lượt + sửa hàng liên quan ở bảng §1 |
| `docs/dev/source-knowledge.md` | §4.4x theo từng nguồn (selector, số đo, trạng thái) |
| `.qoder/sources/README.md` | hàng của nguồn trong bảng (một ô dài, đủ số đo để người sau không phải đo lại) |
| `.qoder/skills/legado-source-kit/experience.md` | bài học **quy trình**, không lặp số liệu case |
| `.qoder/skills/legado-source-kit/**` | nếu có luật/mã lỗi/khuôn mới |

**Mọi khẳng định phải kèm số đo thật** (byte, ký tự, số thẻ, số trang, số mục, md5). Không có số thì ghi rõ "chưa đo".

## D. Bàn giao file

File giao cho user thì **bắt buộc** gọi `DeliverArtifacts` bằng đường dẫn tuyệt đối, sau khi xác minh file tồn tại
và khác rỗng. Không giao file tạm/sản phẩm trung gian. Với repo: push thành công mới được coi là đã giao.

## E. Việc còn treo (tính đến 09-12-2026)

1. Đẩy `nmkl.json` vào DB máy (file đã có, order **99**, DB **chưa** có).
2. Nâng bìa macthu `/covers-nho/240/` → `/480/` — phải đổi `coverUrl` sang `@js:`.
3. Bắt đầu lưu fixture đo vào `.qoder/sources/fixtures/<nguon>/` (06 §F).
4. Màn sửa nguồn và bảng field web mới chỉ có unit test + bằng chứng trong APK, **chưa ai nhìn trên điện thoại**:
   ô JSON gốc, tìm/thay trong ô rule, hộp xác nhận khi đổi URL, ảnh chụp panel gỡ lỗi (§4.86, §4.87).
5. Ba gói lớn đang chờ người dùng bật: **R2b** (manifest `sourceVersion`/`capabilities`, Room, endpoint có auth),
   **R3 nặng** (`java.openPage`, rule `@fn:`, fan-out TOC N vòng), **R4** (rate limiter theo host, `variablesSchema`,
   probe) — ràng buộc thiết kế ghi ở `docs/dev/source-engine-plan.md`.

Hai việc từng ghi ở đây đã xong nên bỏ: sửa `@css:` lặp trong `hentaiz.json` + `hentaivietsub.json` (engine cắt theo
nhánh từ `.112`, bốn workaround chạy đúng, **không** phải sửa tệp nguồn) và chạy full unit test (bản `.113` đang ở
**10 class / 63 case / 0 fail** cho ba vùng engine CSS, màn sửa nguồn, crypto).
