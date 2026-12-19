#!/usr/bin/env python3
"""rss_debug.py -- day va debug RSS source Legado/Novela tren may that qua cau noi.

Dung:
    python3 tools/devtools/rss_debug.py --url https://xxxx.trycloudflare.com --pass PASS \
        --src legado/rss/<slug>-rss.json [--save]

--save se delete source cu theo sourceUrl roi POST /saveRssSources (API khong upsert).
Debug di qua WS /rssSourceDebug voi payload {"tag": sourceUrl}; app chi test item dau.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.parse

from bridge_debug import Bridge, load_pass


def main() -> None:
    ap = argparse.ArgumentParser(description="Push + debug RSS source qua cau noi dien thoai.")
    ap.add_argument("--url", default=os.environ.get("BRIDGE_URL"))
    ap.add_argument("--user", default=os.environ.get("BRIDGE_USER", "qoder"))
    ap.add_argument("--pass", dest="pw")
    ap.add_argument("--src", required=True, help="duong dan file RSS source JSON (object)")
    ap.add_argument("--save", action="store_true", help="delete source cu + POST /saveRssSources")
    ap.add_argument("--timeout", type=int, default=90)
    ap.add_argument("--log", default=os.environ.get("BRIDGE_LOG", "/tmp/rss_debug.log"))
    args = ap.parse_args()

    if not args.url:
        sys.exit("thieu --url (khoi tao tu `bash ~/novela-up`)")

    with open(args.src, encoding="utf-8") as fh:
        src = json.load(fh)
    if isinstance(src, list):
        sys.exit("RSS source phai la object, khong phai array (boc data[0] tu file app export)")
    tag = src.get("sourceUrl")
    if not tag:
        sys.exit("thieu sourceUrl trong file nguon RSS")

    br = Bridge(args.url, args.user, load_pass(args.pw))
    br.ws = br.ws.replace("/bookSourceDebug", "/rssSourceDebug")
    log = open(args.log, "a", encoding="utf-8")

    code, body = br.http("/getRssSources")
    print("GET /getRssSources ->", code, "CO SAN" if tag in body else "chua co tag")

    if args.save:
        delete_body = [{"sourceUrl": tag, "sourceName": src.get("sourceName", "")}]
        code, body = br.http("/deleteRssSources", delete_body)
        print("POST /deleteRssSources ->", code, body[:200])
        code, body = br.http("/saveRssSources", [src])
        print("POST /saveRssSources ->", code, body[:200])
        code, body = br.http("/getRssSources")
        print("xac minh GET /getRssSources ->", code, "CO TRONG DB" if tag in body else body[:160])

    br.debug(tag, None, args.timeout, log)
    log.close()


if __name__ == "__main__":
    main()
