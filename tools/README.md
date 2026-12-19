# tools/

Toan bo tool chay tay cua repo gom o day. Khong can cai dependency cho CLI
Python (tru `cryptography` khi ma hoa va `websockets` khi debug cau noi).

```text
tools/
  cli/
    novela.py          CLI chinh: create, build, validate, verify, web, encrypt, test, test-rss, harness
    catalog.py         logic dung aggregate + validate (duoc novela.py goi)
  devtools/
    bridge_debug.py    test/push book source qua cau noi (HTTP 1122 / WS 1123)
    rss_debug.py       test/push RSS source qua cau noi (WS /rssSourceDebug)
    source_roundtrip.mjs  get -> deep-merge patch -> save -> verify cho book source
    ws_debug.ps1       helper WS tren Windows PowerShell
    harness_rule.py    mo phong AnalyzeRule tren HTML da luu (do offline)
  web/
    updated.mjs        sinh web/updated.json tu git log
  legacy/
    stv_*.mjs          script mot viec cua luot Sang Tac Viet (giu lich su, khong phai CLI chinh)
  encrypt_source.py    ma hoa / giai ma NVS1 (AES-256-GCM)
```

## Lenh thuong dung

```bash
# tao nguon tu template
python3 tools/cli/novela.py create --type text --name "Ten Nguon" --source "https://domain.com"

# build + kiem tra
python3 tools/cli/novela.py build
python3 tools/cli/novela.py validate
python3 tools/cli/novela.py verify

# web + encrypt
python3 tools/cli/novela.py web
NVS1_KEY_HEX=... python3 tools/cli/novela.py encrypt legado/books/<slug>.json --partial

# test tren may that (can Dịch vụ web / cầu nối đang chạy)
python3 tools/cli/novela.py test --url <bridge> --pass <pass> --src legado/books/<slug>.json "<key...>"
python3 tools/cli/novela.py test-rss --url <bridge> --pass <pass> --src legado/rss/<slug>-rss.json

# do offline tren HTML da luu
python3 tools/cli/novela.py harness <nguon.json> <ruleBlock> "/tmp/bk_*.html" [truong...]
```

## Bien moi truong

| Bien | Dung cho |
|---|---|
| `BRIDGE_URL`, `BRIDGE_USER`, `BRIDGE_PASS`, `BRIDGE_LOG` | `test`, `test-rss`, `bridge_debug.py`, `rss_debug.py` |
| `NVS1_KEY_HEX` | `encrypt`, `tools/encrypt_source.py` (64 hex ky tu, khong ghi vao repo) |

Mat khau cau noi co the doc tu `--pass` hoac `~/.novela_pass` / `/root/.novela_pass`.
`--save` la quyen GHI vao DB may: bao nguoi dung truoc khi chay.
