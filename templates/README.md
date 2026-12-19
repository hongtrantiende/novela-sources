# templates/

Khuon mau scaffold cho nguon Legado/Novela va cac doan `@js:` da do that.

```text
templates/
  book/
    text.json      bookSourceType 0 — truyen chu
    audio.json     bookSourceType 1 — am thanh
    comic.json     bookSourceType 2 — truyen tranh
    video.json     bookSourceType 4 — video
  rss/
    default.json   RSS source (object, ruleDescription rong)
  snippets/
    explore-tabs.json       mau exploreUrl dang mang JSON (co hang nhom)
    js-content-aes.js       khuon ruleContent giai AES + loc watermark
    js-toc-nextpage.js      khuon ruleToc.nextTocUrl phan trang tieu de so
    js-toc-shuffled.js      khuon ruleToc.chapterList bang ma hoa/xao tron
  expectation-table.md      bang ky vong (buoc RED) dien truoc khi viet rule
  harness_rule.py           harness offline mo phong AnalyzeRule tren HTML that
```

## Tao nguon tu template

```bash
python3 tools/cli/novela.py create --type text --name "Ten Nguon" --source "https://domain.com"
python3 tools/cli/novela.py create --type rss  --name "Ten RSS"  --source "https://domain.com"
python3 tools/cli/novela.py create --type video --source "https://domain.com" --dry-run
```

`create` thay token `{{SOURCE_NAME}}`, `{{SOURCE_URL}}`, `{{SOURCE_GROUP}}`,
`{{SOURCE_COMMENT}}` trong template, ghi vao `legado/books/<slug>.json` (hoac
`legado/rss/<slug>.json`), va tu choi neu URL da co trong nguon khac.

Template chi la khung truong JSON hop le; rule van phai do tu HTML that theo
quy trinh trong `.agents/skills/legado-source-kit/SKILL.md`. Voi tab kham pha
va phan trang, xem `snippets/` va `references/05-explore-search.md`.
