# `legado/rss/` — RSS source Legado

Mỗi nguồn một file `<slug>.json`. Yêu cầu mà `tools/cli/novela.py validate` kiểm tra:

| Trường | Ràng buộc |
|---|---|
| `sourceName` | không rỗng |
| `sourceUrl` | không rỗng |
| `ruleDescription` | **phải để trống** |
| `ruleContent` | **rỗng có chủ đích HOẶC** bắt đầu bằng `@js:` |
| `ruleArticles` | phải có |

Aggregate `rss/sources.json` là mảng, số phần tử **phải đúng** bằng số file nguồn trong thư mục này
(không tính `sources.json`). Từ 19-12-2026 `python3 tools/cli/novela.py build` sinh lại cả `sources.json` ở root
lẫn `rss/sources.json`; nguồn mới tạo bằng `python3 tools/cli/novela.py create --type rss ...` (template
`templates/rss/default.json`).

## Trạng thái hiện tại (đo 05-12-2026)

| File | `sourceName` | dòng `sortUrl` | Byte |
|---|---|---:|---:|
| `manga18fx-rss.json` | Manga18fx (RSS) | **27** | 10 875 |
| `sang-tac-viet-rss.json` | Sáng Tác Việt (RSS) | **33** | 8 073 |
| `sources.json` (mảng 2 phần tử) | — | — | 19 177 |

Cả hai đều `enabled: true`, `articleStyle` khác nhau có chủ đích (**2** = lưới 2 cột cho webtoon, **0** = danh sách),
và đều có nút "+ Thêm vào kệ" do `preloadJs` gắn — chỗ duy nhất trong WebView RSS có biến `java`.

## Vì sao `ruleContent` được phép rỗng

Ngày 05-12 dựng lại nguồn, validator cũ bắt `ruleContent` phải bắt đầu bằng `@js:` vì hai RSS source cũ
(`baomoi`, `truyenqq`) tự render nội dung. Hai nguồn hiện tại thì **cố ý** để trống: `ReadRssViewModel` thấy
`ruleContent` rỗng sẽ nạp thẳng trang web vào WebView, mà chính WebView đó mới chạy `preloadJs` và có `java.addBook()`.
Điền `@js:` vào là mất trang gốc, mất luôn nút thêm vào kệ. Luật mới ghi thẳng trong `validate_rss()`.

Lịch sử: **2** nguồn RSS cũ (`baomoi.json`, `truyenqq.json` + aggregate — 3 file JSON, 11 299 B) bị xoá ngày 05-12 ở
commit `622936d`; khôi phục bằng `git checkout backup/pre-cleanup-20261205 -- legado/rss`. Cơ chế nối RSS sang book
source: `../../docs/legado/rss.md`.
