# Tài liệu dự án

Đây là nguồn kiến thức chuẩn của novela-sources. `memory/` chỉ còn là log lịch sử; khi tài liệu và memory lệch nhau, tài liệu trong `docs/` thắng.

> Từ **05-12-2026** repo đi qua bốn đợt: dọn sạch nguồn cũ (`622936d`, xoá 502 file / 17 427 611 B), tái cấu trúc
> thành hai lane nguồn (`61eb567` + `33f1f97`), **dựng lại toàn bộ nguồn Legado** (**19** book source + **2** RSS
> source, `validate` ra `OK: 0 errors`), rồi **gỡ hẳn lane extension** (lượt này: xoá thư mục kit + studio **393**
> file / **3 770 924 B**, thư mục tài liệu của nó **7** file / **27 974 B**, catalog root `plugin.json` và tài liệu
> đăng chợ). Đường dẫn `extensions/*` và các folder đã xoá từng xuất hiện trong `memory/episodic/` là layout cũ;
> `docs/project/architecture.md` mới là nguồn chuẩn.

## Đọc theo việc đang làm

| Việc | Đọc |
|---|---|
| Hiểu repo, entry point, data flow | `project/architecture.md` |
| Tiếp tục công việc sau nhiều phiên | `project/decisions.md`, `project/lessons.md` |
| Tạo/sửa nguồn Legado: quy trình, 12 tài liệu tham chiếu, khuôn mẫu, nhật ký | `.agents/skills/legado-source-kit/SKILL.md` |
| Tạo nguồn mới từ template, build/validate | `../templates/README.md`, `../tools/cli/novela.py` |
| Sửa book source Legado | `legado/books.md` |
| Sửa RSS source Legado | `legado/rss.md` |
| Kiểm kê nguồn đang có (55 book source, 0 RSS tại 19-12-2026) | `../.agents/skills/legado-source-kit/references/09-source-inventory.md` |
| Hợp đồng file nguồn mà validator kiểm tra | `../legado/books/README.md`, `../legado/rss/README.md` |
| Khoá nguồn phim trên web: 10 lớp chống cào, từ TLS tới chắn bot | `phim/chong-cao-nguon-phim.md` |
| Bảng vá hiện trạng web phim: 16 lỗi, cách vá, kết quả sau khi vá | `phim/bang-va-hien-trang.md` |

## Nguyên tắc tài liệu

- Một chủ đề một file; không copy nguyên playbook dài vào nhiều nơi.
- Đường dẫn trong docs phải là đường dẫn hiện tại của repo.
- Kinh nghiệm mới ghi vào `project/lessons.md`; quyết định kiến trúc ghi vào `project/decisions.md`.
- Log phiên làm việc vẫn nằm trong `memory/episodic/`, nhưng không dùng làm nguồn chuẩn.
- Không ghi token, khóa API, `.env` hoặc IP riêng của máy vào docs.

## Cây tài liệu

```text
docs/
├── project/
│   ├── architecture.md
│   ├── decisions.md
│   └── lessons.md
└── legado/
    ├── books.md
    └── rss.md
```

Folder `phim/` (**2 file**) mới thêm nên chưa vẽ vào cây trên:
`chong-cao-nguon-phim.md` là playbook 10 lớp chống cào nguồn phim, `bang-va-hien-trang.md` là bảng vá hiện
trạng đo trực tiếp trên web đang chạy. Cả hai đo **thụ động phía client** — response header, JSON của endpoint
công khai, và JavaScript mà trang tự phát, tương đương những gì thấy được khi mở F12. Vì vậy mỗi bảng đều ghi
rõ mục nào đã đo chắc, mục nào còn phải kiểm trên server. IP của site chỉ xuất hiện trong hai file này; nếu repo
rộng hơn dự kiến thì xoá IP trước khi chia sẻ.
