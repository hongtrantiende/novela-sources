# novela-sources — kho nguồn Legado cho app Legado / Novela

Repo này là **xưởng làm và phát hành nguồn đọc** cho app Legado và fork Novela: mỗi nguồn là một file JSON
(`legado/books/` cho book source, `legado/rss/` cho RSS source), gom thành aggregate để app cài một link. Kèm theo
là skill chuẩn cho AI agent, khuôn mẫu theo loại nguồn, CLI scaffold/build/validate và bộ tài liệu kỹ thuật.

Hiện trạng (đo 19-12-2026): **55** book source (**39** văn bản, **6** truyện tranh, **9** video, **1** âm thanh,
tổng **1 721 020 B**), **0** RSS source, `sources.json` gốc **55** phần tử (**1 735 812 B**). Nhóm chính:
Tiếng Trung 30, Tiếng Việt 9, Video 9, Truyện Tranh 6, Nguồn Âm Thanh 1.

## 1. Link nguồn

Cài cả bộ book source (dán vào app hoặc mở bằng deep link):

```
https://raw.githubusercontent.com/hongtrantiende/novela-sources/main/sources.json
```

```
legado://import/importonline?src=https%3A%2F%2Fraw.githubusercontent.com%2Fhongtrantiende%2Fnovela-sources%2Fmain%2Fsources.json
```

Cài lẻ một nguồn: dùng raw URL của đúng file trong `legado/books/`. Lane RSS nằm ở
`https://raw.githubusercontent.com/hongtrantiende/novela-sources/main/legado/rss/sources.json`.

## 2. Yêu cầu

- Python 3.10 trở lên (CLI và validator chỉ dùng thư viện chuẩn; `tools/encrypt_source.py` cần `cryptography`).
- Node.js 18 trở lên cho `tools/web/updated.mjs` (sinh mốc thời gian sửa cho trang web).
- App Legado / Novela có **Dịch vụ web** bật (HTTP `1122`, WebSocket `1123`) khi muốn test nguồn trên máy thật.

Dữ liệu ngôn ngữ của app (`dict.zip`, `VietPhrase.txt`, `Name.txt`, `PhienAm.txt`, `Pronouns.txt`,
`novela-ner-model-d10.zip`) nằm ở root, **không dời, không xoá**.

## 3. Cài đặt và kiểm tra nhanh

Không cần cài dependency để build/validate:

```bash
python3 tools/cli/novela.py validate
python3 tools/cli/novela.py verify
```

Kết quả mong đợi hiện tại: `books: 55 active, 0 skipped`, `rss: 0 active`, `OK: 0 errors, 0 warning(s)`.
Kết nối máy thật dùng `tools/devtools/bridge_debug.py`; credential cầu nối chỉ nằm ngoài repo (biến môi trường
hoặc `/root/.novela_pass`), không ghi vào file commit.

## 4. Cấu trúc repo

```text
.agents/skills/legado-source-kit/   Skill chuẩn (SKILL.md, experience.md, references/, creation/, devtools/)
.qoder/skills/legado-source-kit/    Con trỏ SKILL.md cho Qoder (khong chep lai tai nguyen)
templates/                          Khuon scaffold theo loai nguon + snippets + harness
  book/{text,audio,comic,video}.json
  rss/default.json
  snippets/{explore-tabs.json, js-content-aes.js, js-toc-nextpage.js, js-toc-shuffled.js}
tools/                              CLI va tool: cli/novela.py, cli/catalog.py, devtools/, web/, legacy/, encrypt_source.py
legado/books/<slug>.json            Book source — 55 nguon (entry point giu nguyen)
legado/rss/                         RSS source + sources.json (hien 0 nguon)
legado/fixtures/                    4 file ket qua do that qua cau noi tren may
sources.json                        Aggregate book source o root (sinh tu dong, khong sua tay)
scripts/                            Wrapper tuong thich cho catalog.py / web_updated.mjs
docs/                               Tai lieu chuan (project/, legado/, phim/)
web/                                Trang tinh xem kho nguon, doc raw theo nhanh
memory/                             Log lich su agent (khong phai nguon chuan)
.agents/AGENTS.md                   Quy uoc repo va thu tu doc cho agent
```

Quy tắc quan trọng: dữ liệu đi vào `legado/books/` hoặc `legado/rss/`; aggregate ở root và trong `legado/rss/`
được sinh bằng CLI, không sửa tay.

## 5. Tạo nguồn mới

```bash
python3 tools/cli/novela.py create --type text --name "Ten Nguon" --source "https://domain.com"
python3 tools/cli/novela.py create --type rss  --name "Ten RSS"  --source "https://domain.com"
python3 tools/cli/novela.py create --type video --source "https://domain.com" --group "Video" --dry-run
```

Type hợp lệ và template tương ứng:

| type | file template | `bookSourceType` | đích |
|---|---|---:|---|
| `text` | `templates/book/text.json` | 0 | `legado/books/<slug>.json` |
| `audio` | `templates/book/audio.json` | 1 | `legado/books/<slug>.json` |
| `comic` | `templates/book/comic.json` | 2 | `legado/books/<slug>.json` |
| `video` | `templates/book/video.json` | 4 | `legado/books/<slug>.json` |
| `rss` | `templates/rss/default.json` | — | `legado/rss/<slug>-rss.json` |

`create` tự suy slug từ domain, thay token `{{SOURCE_NAME}}`, `{{SOURCE_URL}}`, `{{SOURCE_GROUP}}`,
`{{SOURCE_COMMENT}}`, từ chối URL đã có trong nguồn khác và không ghi đè nếu thiếu `--force`.
Template chỉ là khung trường JSON hợp lệ — rule vẫn phải đo từ HTML thật theo quy trình trong skill.

Quy trình một lượt làm nguồn (rút gọn):

1. Đọc `.agents/skills/legado-source-kit/SKILL.md` (hub, ba luật sắt, vòng 5 mốc).
2. Lưu HTML thật, điền `templates/expectation-table.md` trước khi viết selector.
3. Viết rule (tra `references/` và `templates/snippets/`), đo offline bằng `tools/devtools/harness_rule.py`.
4. Test trên máy thật bằng `tools/devtools/bridge_debug.py` đủ 5 key: `URL`, `Nhan::URL`, `++URL`, `=URL`,
   từ khoá tìm kiếm.
5. `python3 tools/cli/novela.py build` rồi `validate`; ghi bài học mới vào `experience.md`.

## 6. Sửa, test, build, validate

```bash
# sau khi them/sua file trong legado/books hoac legado/rss
python3 tools/cli/novela.py build       # sinh lai sources.json + legado/rss/sources.json
python3 tools/cli/novela.py validate    # kiem tra hop dong file nguon + aggregate
python3 tools/cli/novela.py verify      # validate + kiem aggregate khong lech file nguon
node tools/web/updated.mjs web/updated.json   # cap nhat moc sua doi cho trang web

# test nguon tren may that qua cau noi
python3 tools/cli/novela.py test --url <bridge> --user qoder --pass "$(cat /root/.novela_pass)" \
    --src legado/books/<slug>.json <key...>
```

Muốn giữ một nguồn ngoài aggregate thì đặt file vào `legado/books/skipped/`.
Hợp đồng chi tiết từng loại file: `legado/books/README.md`, `legado/rss/README.md`.

## 7. Web xem kho nguồn và mã hoá nguồn

Trang tĩnh `web/` (`index.html`, `styles.css`, `app.js`, `icon.svg`) liệt kê toàn bộ nguồn thành thẻ, tìm/lọc,
xem rule, copy hoặc tải JSON, xuất gộp nhiều nguồn. Trang **không** chứa bản sao dữ liệu: mỗi lần mở nó fetch
`sources.json` và `legado/rss/sources.json` từ nhánh đang chọn. Workflow `.github/workflows/web.yml` deploy
`web/` lên GitHub Pages tại `https://hongtrantiende.github.io/novela-sources/`.

```bash
python3 -m http.server 8000   # xem cuc bo tai http://127.0.0.1:8000/web/
```

Mã hoá nội dung rule trước khi phát hành công khai (định dạng NVS1, AES-256-GCM):

```bash
NVS1_KEY_HEX=... python3 tools/cli/novela.py encrypt legado/books/<slug>.json --partial
NVS1_KEY_HEX=... python3 tools/encrypt_source.py legado/books/<slug>.json --decrypt -o /tmp/plain.json
```

Key chỉ truyền qua `NVS1_KEY_HEX`, không ghi vào repo. Chi tiết:
`.agents/skills/legado-source-kit/references/12-source-encryption.md`.

## 8. Làm việc với AI agent

1. Qoder nạp skill project-level từ `.qoder/skills/legado-source-kit/SKILL.md` (tự kích hoạt theo mô tả).
2. File đó chỉ trỏ về skill chuẩn `.agents/skills/legado-source-kit/SKILL.md`; quy ước repo nằm ở
   `.agents/AGENTS.md`.
3. `SKILL.md` là hub chọn đường: `references/NN` cho từng chuyên đề, `creation/` cho cú pháp rule,
   `devtools/` cho cầu nối máy thật, `templates/` cho khuôn mẫu và đoạn `@js:`.

Khi yêu cầu làm nguồn mới cho một trang, chỉ cần đưa URL thật — agent theo skill để đo, viết rule, test và build.

## 9. Ràng buộc rule Legado và repo

- Không viết selector trước khi có bảng giá trị kỳ vọng đo từ HTML thật; không sửa selector khi chưa thấy log
  input/output thật; nguồn chưa chạy đủ 5 mốc trên máy thật thì coi như chưa test.
- Rule chạy trong Rhino/QuickJS: dùng `var`/`for` ES5, `java.get/post` trả Response object hoặc chuỗi tuỳ bản,
  ép `String(...)` trước khi truyền vào Java, không dùng `java.util.UUID`.
- Mọi dòng thêm mới cấm chữ Hán (U+3000-U+9FFF, U+FF00-U+FFEF) và emoji; muốn giữ chữ Hán trong rule thì escape
  Unicode ngay trong regex/chuỗi JS, không escape ở tầng JSON. Commit message thuần ASCII.
- Không commit credential, `.env`, `*.log`, `node_modules/`, `__pycache__/`, `.qoder/settings.local.json`.
- Chỉ commit khi người dùng yêu cầu rõ; trước commit chạy `novela.py validate` và bộ quét ký tự trong
  `references/08-repo-rules.md`.

## 10. Tài liệu

- [.agents/AGENTS.md](.agents/AGENTS.md) — quy ước repo và thứ tự đọc cho agent
- [.agents/skills/legado-source-kit/SKILL.md](.agents/skills/legado-source-kit/SKILL.md) — skill chính
- [templates/README.md](templates/README.md) — khuôn mẫu theo loại nguồn và lệnh scaffold
- [tools/README.md](tools/README.md) — danh mục CLI, devtools, web, encrypt, legacy
- [docs/README.md](docs/README.md) — mục lục tài liệu dự án
- [docs/project/architecture.md](docs/project/architecture.md) — kiến trúc và data flow
- [docs/legado/books.md](docs/legado/books.md) — book source, bẫy từng nguồn, lỗi thường gặp
- [docs/legado/rss.md](docs/legado/rss.md) — RSS source
- [.agents/skills/legado-source-kit/references/09-source-inventory.md](.agents/skills/legado-source-kit/references/09-source-inventory.md) — kiểm kê nguồn
- [docs/phim/chong-cao-nguon-phim.md](docs/phim/chong-cao-nguon-phim.md) — chống cào nguồn phim trên web
