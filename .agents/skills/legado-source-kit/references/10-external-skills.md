# 10 — Skill tạo nguồn của dự án khác: ai đáng theo, lấy gì (đo 05-12-2026)

Tìm bằng `gh api search/repositories?q=legado+skill` (**29** repo) và `search/code?q=filename:SKILL.md+legado`
(**8 768** kết quả, phải lọc theo tên thư mục). Số liệu chi tiết: `docs/dev/operating-knowledge.md` §4.62.

## A. Bốn ứng viên nặng ký

| Repo | Sao | Push | Quy mô | Bản chất |
|---|---|---|---|---|
| `z1131392774/legado-book-source-skill` | 75 | 11-11-2026 | **17** file / 194 KB | **viết skill chuẩn nhất**: TDD RED-GREEN-REFACTOR, 7 điều cấm, bảng "lý do biện minh vs thực tế", "cờ đỏ", bảng "tình huống → file cần đọc" |
| `Narylr350/book-source-creator-skill` | 227 | **02-12-2026** | **256** file, 109 trong thư mục skill | **dụng cụ mạnh nhất**: `legado-source-validator.jar` 9 073 613 B, `phase-engine.mjs` 29 757 B, `tests/bsg-state.test.mjs` **147 885 B** (test cho chính quy trình), project `android-probe/` riêng |
| `cloudmantou/xiangseSkill` | 114 | 29-11-2026 | 163 file | không phải Legado, nhưng có **đặc tả kernel** 152 897 B, `xbs_tool.py` 55 943 B và **fixture `simulate`** 212 368 B / 119 872 B |
| `DandanLLab/legadoSkill` | **281** | 21-03-2026 (dừng) | 317 file | thực chất là **kho nguồn** (`knowledge_index.json` 771 529 B, `SKILLV0.6.md` 159 410 B, `eruda.js` 468 330 B) chứ không phải quy trình |

Nhỏ hơn: `pjdkj/bookSource-generation` (4 sao) — **SKILL.md giống hệt** `Narylr350` (cùng 15 774 B, cùng md5
`dfc45ce272d49e46c8143cf6466e077d`), ship JRE tối giản (`legado-jvm.exe` 24 478 174 B + `lib/modules` 29 002 165 B)
để chạy máy rule offline, và có `references/sourcecode/js-extensions-api.md` **11 093 B** — đúng phần ta phải tự mở
`JsExtensions.kt` đọc; `yexiyue/TRNovel` (84 sao) `skills/booksource-generator/SKILL.md`;
`zjy2968466837/legado-mcp-skill` (2 sao) gói MCP; `xxxxuanran/BookSource` có skill cho Codex;
`Haoxiqiang/book-getter` có `skills/legado-source/SKILL.md`; `yuluoxci/Legado-Tauri-source` cho CodeBuddy.

## B. Ba điều ĐÃ lấy vào folder này

| Lấy từ | Vào đâu | Vì sao đáng |
|---|---|---|
| `Narylr350` — errorCode gắn `failedField` + biên sửa | [07-error-codes.md](07-error-codes.md) | phân biệt "site chặn / thẻ chết" với "rule sai" — đúng ca `108335933136965` |
| `z1131392774` — "cấm đổi selector khi chưa đặt `java.log()`", "cấm viết hết rule rồi mới debug" | [SKILL.md](../SKILL.md) §0, §2 | hai luật này chính xác là những gì ta đã vấp ba lượt liên tiếp |
| `z1131392774` — bảng "tình huống → file cần đọc" (progressive disclosure) | [SKILL.md](../SKILL.md) §4 | giảm việc nạp cả kho tài liệu mỗi lượt |
| `cloudmantou` — lưu fixture kết quả đo | [06-device-bridge.md](06-device-bridge.md) §F + việc treo E.5 | `/tmp` bốc hơi theo sandbox, ta đang mất dữ liệu đo |

## C. Ba điều CỐ TÌNH không lấy

- **Không copy JAR/JRE** (9 MB / 24 MB) vào repo: phình kho, Windows-only, và harness của ta đã đủ cho mục tiêu.
  Nếu sau này cần "máy chạy rule thật", hướng đúng là tự dựng từ `AnalyzeByJSoup` + Rhino của chính fork này.
- **Không chép nội dung chữ Hán** từ `DandanLLab` (kho nguồn, licence MIT nhưng dữ liệu mang chữ Hán)
  — phạm ràng buộc §A của [08-repo-rules.md](08-repo-rules.md).
- **Không lấy kiểu `--URL`** cho mốc Content: helper của ta nhận key theo vị trí nên `--URL` bị argparse nuốt;
  `=URL` vẫn là chuẩn của repo.

## D. Kết luận trung thực

Không dự án nào trong số này có chuỗi **đo trên điện thoại thật** như ta (cầu nối Termux + 5 target + log theo con số),
và `experience.md` của ta dài hơn mọi tài liệu lẻ của họ (**56 299 B** lúc viết mục này, **63 787 B** đo lại ngày 05-12,
sau khi thêm §18 và khối §0; tài liệu lẻ lớn nhất của họ là 24 353 B). Ngược lại họ hơn ta ở
**dụng cụ có kiểm định** — JAR validator, state machine có test 147 885 B, fixture. Folder này sinh ra để lấy phần hơn đó
mà không phải nhập code của họ.

## E. Chiều ngược lại: phát hành bản sao skill sang repo khác

Ngày 05-12-2026 copy nguyên ba skill (`legado-source-kit` 20 file / 145 428 B, `legado-source-creation` 3 / 31 355,
`legado-source-devtools` 4 / 21 032 — **loại** `scripts/__pycache__/` 11 366 B) sang
`hongtrantiende/Extransion-TTC`, repo public. Ba điều rút ra, đo được:

- **Đường dẫn chéo thành dead link ngay**: quét 3 folder thấy **9** tham chiếu `.qoder/sources/`, **5**
  `docs/dev/operating-knowledge.md`, **4** `docs/dev/source-knowledge.md`, **2** `.qoder/sources/fixtures/`, **2**
  `.qoder/skills/legado-source-devtools/scripts/bridge_debug.py`. Không sửa 27 file — thay vào đó viết một
  `.agents/skills/README.md` (~1,5 KB) ghi rõ "bản sao từ commit nào, đường dẫn đó thuộc repo nào".
- **`.qoder/` thường bị gitignore ở repo khác**: `.gitignore` của Extransion-TTC có dòng `.qoder/` ⇒ đặt skill ở
  `.agents/skills/<ten>/SKILL.md`, đúng chuẩn mà kho skill của tác giả khác dùng cho bộ extension của họ và cũng là
  chuẩn Codex / Cursor / Gemini CLI tự nhận.
- **Phải có bản dựng lại được**: trước khi xoá gì ở repo người khác, đẩy branch + tag `backup/pre-cleanup-20261205`
  (giữ nguyên `5efb7b2d2`), rồi mới commit dọn — repo đó đi từ **545 file / 71 601 891 B** xuống **65 file /
  54 336 975 B**, xoá **502 file / 17 427 611 B**, thêm **28 file / 199 945 B**.
- **Đính chính cho chính mục này (lượt sau, xem §23):** câu "không sửa 27 file" chỉ đúng khi **chưa có lý do cấu trúc**.
  Khi repo đích yêu cầu gộp skill về MỘT folder thì buộc phải sửa: **9** chỗ link nội bộ (`../legado-source-creation/` →
  `creation/`, `../legado-source-kit/` → `../`), riêng đổi link làm **27 file** giảm **159 B** (202 728 → 202 569).
  Cùng lượt đó copy nguyên trạng bộ kit extension của `kychitoge` @ `6538d15` (**383 file / 3 721 815 B**, repo gốc
  **không LICENSE**) vào thư mục lane thứ hai kèm một file ghi nguồn (**3 216 B**); cả lane đó đã bị gỡ hẳn ở lượt
  sau. Sau cả hai việc, folder skill bên kia là
  **28 file / 211 383 B**. Luật rút ra bản chỉnh: **bản sao thì không sửa nội dung; nếu buộc phải sửa vì cấu trúc, sửa
  đúng phần đường dẫn, đếm số chỗ thay, và đo byte trước/sau để chứng minh không mất chữ.**
