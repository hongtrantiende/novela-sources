#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""bridge_debug.py -- chay debug nguon Legado/Novela-MD3 tren DIEN THOAI THAT tu cloud.

Cau noi:  May(Termux: app + Caddy :18080 + cloudflared)  <->  tunnel https
        Chi can URL + user + pass ma `bash ~/novela-up` in ra (khong can adb, khong can LAN).

Dung:
    python3 bridge_debug.py --url https://xxxx.trycloudflare.com --pass PASS \
        --src legado/books/sto9.json [--save] KEY [KEY ...]

KEY chinh la truong "key" cua Debug WS (sach cuu skill / docs/dev):
    URL tuyet doi bat dau bang http  -> Info (+Tu dong Toc +Content)
    chua '::'                        -> Explore   ("Nhan::https://...")
    '++<URL>'                        -> Toc
    '--<URL>'                        -> Content   (LUU Y: dung viet liet, doi thanh '=URL')
    con lai                          -> Search    (tu khoa thuan; hoac 'search:tu-khoa')

Env ho tro: BRIDGE_URL, BRIDGE_PASS, BRIDGE_USER, BRIDGE_LOG.
Pass co the lay tu file (mac dinh ~/.novela_pass khi chay tren may, /root/.novela_pass tren sandbox).
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import time
import urllib.parse
import urllib.request

try:
    from websockets.sync.client import connect
    from websockets.exceptions import ConnectionClosed
except ImportError:  # pragma: no cover
    sys.exit("thieu thu vien websockets:  pip install websockets")


def load_pass(explicit: str | None) -> str:
    for cand in (explicit, os.environ.get("BRIDGE_PASS")):
        if cand:
            return cand.strip()
    for path in (os.path.expanduser("~/.novela_pass"), "/root/.novela_pass"):
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as fh:
                txt = fh.read().strip()
            if txt:
                return txt
    sys.exit("khong tim thay pass (--pass, BRIDGE_PASS hoac file ~/.novela_pass)")


class Bridge:
    def __init__(self, url: str, user: str, password: str, timeout: int = 90) -> None:
        self.base = url.rstrip("/")
        self.auth = "Basic " + base64.b64encode(f"{user}:{password}".encode()).decode()
        self.timeout = timeout
        self.ws = self.base.replace("https://", "wss://").replace("http://", "ws://")
        self.ws += "/bookSourceDebug"

    def http(self, path: str, body=None):
        req = urllib.request.Request(self.base + path, headers={"Authorization": self.auth})
        data = None
        if body is not None:
            data = json.dumps(body, ensure_ascii=False).encode("utf-8")
            req.add_header("Content-Type", "application/json; charset=utf-8")
            req.method = "POST"
        try:
            with urllib.request.urlopen(req, data, timeout=self.timeout) as resp:
                return resp.status, resp.read().decode("utf-8", "replace")
        except Exception as exc:  # noqa: BLE001
            code = getattr(exc, "code", 0)
            if code == 401:
                print("401 -> pass trong Caddyfile khac pass dang dung. "
                      "Chay lai `bash ~/novela-up` (no reload Caddy) va copy khoi cred moi.")
            elif code in (530, 535) or "1033" in str(exc):
                print("Tunnel chet -> mo lai `bash ~/novela-up` va lay URL moi.")
            return code, str(exc)

    def debug(self, tag: str, key: str | None = None, seconds: int = 90, log=None):
        """Gui {"tag": tag, "key": key} (RSS: chi tag) va in tung event cho toi khi Error/Completed."""
        label = "tag=%s" % tag if key is None else "key=%s" % key
        if log:
            log.write("\n===== %s %s\n" % (time.strftime("%H:%M:%S"), label))
        print("\n===== %s" % label)
        payload = {"tag": tag} if key is None else {"tag": tag, "key": key}
        try:
            with connect(self.ws, additional_headers={"Authorization": self.auth},
                         open_timeout=40, max_size=16 * 1024 * 1024) as sock:
                sock.send(json.dumps(payload, ensure_ascii=False))
                deadline = time.time() + seconds
                while time.time() < deadline:
                    try:
                        raw = sock.recv(timeout=seconds)
                    except TimeoutError:
                        print("(het gio cho)")
                        break
                    if raw is None:
                        break
                    if isinstance(raw, bytes):
                        raw = raw.decode("utf-8", "replace")
                    line = raw
                    ev = None
                    try:  # mot so ban gui JSON event, mot so ban gui text thuan
                        ev = json.loads(raw)
                        if isinstance(ev, dict) and "message" in ev:
                            line = "[%s] %s" % (ev.get("kind", "?"), ev["message"])
                    except Exception:  # noqa: BLE001
                        pass
                    print(line[:400])
                    if log:
                        log.write(line + "\n")
                    if isinstance(ev, dict) and ev.get("kind") in ("Error", "Completed"):
                        break
                if log:
                    log.flush()
        except ConnectionClosed:
            pass  # ban nay dong WS sau khi xong -> ket thuc binh thuong
        except Exception as exc:  # noqa: BLE001
            print("WS LOI:", exc)
            if log:
                log.write("WS LOI: %s\n" % exc)
                log.flush()


def main() -> None:
    ap = argparse.ArgumentParser(add_help=True)
    ap.add_argument("--url", default=os.environ.get("BRIDGE_URL"))
    ap.add_argument("--user", default=os.environ.get("BRIDGE_USER", "qoder"))
    ap.add_argument("--pass", dest="pw")
    ap.add_argument("--src", required=True, help="duong dan file BookSource JSON")
    ap.add_argument("--save", action="store_true", help="POST /saveBookSource truoc khi debug")
    ap.add_argument("--timeout", type=int, default=90)
    ap.add_argument("--log", default=os.environ.get("BRIDGE_LOG", "/tmp/bridge_debug.log"))
    ap.add_argument("keys", nargs="*", default=[], help="tu khoa / URL / Nhan::URL")
    args = ap.parse_args()

    if not args.url:
        sys.exit("thieu --url (khoi tao tu `bash ~/novela-up`)")

    with open(args.src, encoding="utf-8") as fh:
        src = json.load(fh)
    tag = src["bookSourceUrl"]
    br = Bridge(args.url, args.user, load_pass(args.pw))
    log = open(args.log, "a", encoding="utf-8")

    code, body = br.http("/getBookSource?url=" + urllib.parse.quote(tag, safe=""))
    print("GET /getBookSource ->", code, "CO SAN" if '"bookSourceUrl"' in body else body[:160])
    if args.save:
        code, body = br.http("/saveBookSource", src)
        print("POST /saveBookSource ->", code, body[:200])
        if '"isSuccess":true' not in body.replace(" ", ""):
            sys.exit("LUU THAT BAI - dung debug lam, sua JSON truoc.")
        code, body = br.http("/getBookSource?url=" + urllib.parse.quote(tag, safe=""))
        print("xac minh GET ->", code, "CO TRONG DB" if '"bookSourceUrl"' in body else body[:160])

    if not args.keys:
        sys.exit("can it nhat 1 KEY de debug (vd: search:cuocsong, URL sach, Nhan::URL)")

    for key in args.keys:
        if key.startswith("search:"):
            key = key.split(":", 1)[1]
        elif key.startswith("="):          # '=URL' -> Content (tranh dau -- cua argparse)
            key = "--" + key[1:]
        br.debug(tag, key, args.timeout, log)
    log.close()


if __name__ == "__main__":
    main()
