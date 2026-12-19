# Mã hoá nội dung nguồn (NVS1) — chia sẻ công khai an toàn

Repo nguồn là công khai, nhưng nội dung rule/script của một số nguồn (hiện là 2 nguồn Sáng Tác Việt)
không nên để dạng đọc được. Cách đang dùng: **giữ nguyên JSON nguồn và metadata cơ bản, chỉ mã hoá
các trường nội dung**. File vẫn là JSON hợp lệ, vẫn nhập/liệt kê được theo tên và URL nguồn.

## 1. Định dạng NVS1

- Nhị phân: `NVS1` (4 byte) + nonce (12 byte) + ciphertext/tag AES-256-GCM.
- Văn bản: `NVS1:` + Base64 của gói nhị phân trên.
- Key: 32 byte (64 ký tự hex), **không ghi vào repo công khai**. Đặt qua biến môi trường
  `NVS1_KEY_HEX` khi chạy `tools/encrypt_source.py`. Trong APK key được ghép lúc chạy từ
  `MASK_A`/`MASK_B` trong `SourceCipher.kt`.

App cần giải mã trước khi dùng nội dung:
- Gói nguyên file: file bắt đầu bằng `NVS1` / `NVS1:` → giải mã rồi parse JSON.
- Dạng từng trường (đang dùng cho STV): duyệt JSON, gặp string nào bắt đầu bằng `NVS1:` thì giải mã
  string đó trước khi dùng; giữ nguyên cấu trúc dict/list và các giá trị không phải string.

## 2. Trường nào giữ thường, trường nào mã hoá

Giữ nguyên dạng thường (metadata cơ bản để nhập/liệt kê, khớp màn "Sửa nguồn sách"):
`bookSourceName`, `bookSourceUrl`, `bookSourceType`, `bookSourceGroup`, `bookSourceComment`,
`bookSourceLanguage`, `bookUrlPattern`, `customButton`, `customOrder`, `enabled`, `enabledCookieJar`,
`enabledExplore`, `eventListener`, `exploreScreen`, `lastUpdateTime`, `respondTime`, `weight`.

Mã hoá toàn bộ trường còn lại (nội dung các tab Tìm kiếm / Khám phá / Thông tin / Chương / Nội dung
và script): `ruleSearch`, `ruleExplore`, `ruleBookInfo`, `ruleToc`, `ruleContent`, `exploreUrl`,
`searchUrl`, `header`, `loginUrl`, `loginUi`, `jsLib`, `variableComment`, `preUpdateJs`…

Với rule dạng dict: giữ nguyên key của dict (ví dụ `bookList`, `name`, `content`) và mã hoá từng
giá trị string lá thành chuỗi `NVS1:...`. Giá trị bool/số giữ nguyên. Chuỗi rỗng giữ nguyên.

## 3. Lệnh thao tác

```bash
# Mã hoá từng trường nội dung, sửa trực tiếp file JSON (cần NVS1_KEY_HEX)
NVS1_KEY_HEX=... python3 tools/encrypt_source.py legado/books/<slug>.json --partial

# Giải mã file JSON đã mã hoá từng trường ra file nháp để kiểm tra
NVS1_KEY_HEX=... python3 tools/encrypt_source.py legado/books/<slug>.json --decrypt -o /tmp/plain.json

# (Kiểu cũ) Mã hoá cả file ra .nvs / .bin
NVS1_KEY_HEX=... python3 tools/encrypt_source.py source.json -o source.nvs
NVS1_KEY_HEX=... python3 tools/encrypt_source.py source.nvs --decrypt -o source.json
```

Sau khi sửa file nguồn:

```bash
python3 tools/cli/novela.py build && python3 tools/cli/novela.py validate
node tools/web/updated.mjs web/updated.json
```

`sources.json` gộp chung các file `.json` (kể cả file đã mã hoá từng trường) nên vẫn đủ nguồn và
không lộ nội dung rule. Trang web đọc `sources.json` và `updated.json` như bình thường.

## 4. Lưu ý

- Không đưa key vào repo, commit, tài liệu hay JS web. Key chỉ nằm ở máy encrypt và trong APK.
- Khi thêm nguồn nhạy cảm mới: thêm đúng tên file vào danh sách file mã hoá khi encrypt, sau đó
  xác nhận bằng `grep` để chắc không còn chuỗi rule thật trong cây repo.
- APK phải có `SourceCipher` và hỗ trợ giải mã string `NVS1:` theo từng trường; APK chỉ giải mã cả
  gói sẽ không đọc được dạng này.
- File/commit cũ trong lịch sử git công khai không tự biến mất khi encrypt; muốn xoá hẳn phải
  rewrite lịch sử và force-push.
