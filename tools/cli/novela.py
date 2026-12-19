#!/usr/bin/env python3
"""CLI cho kho nguon Legado/Novela: scaffold, build, validate, verify, web, encrypt."""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(ROOT / "tools"))

import catalog  # noqa: E402

TEMPLATES_DIR = ROOT / "templates"
BOOK_TEMPLATES = {
    "text": "book/text.json",
    "audio": "book/audio.json",
    "comic": "book/comic.json",
    "video": "book/video.json",
}
RSS_TEMPLATE = "rss/default.json"
DEFAULT_GROUPS = {
    "text": "Tiếng Việt",
    "audio": "Nguồn Âm Thanh",
    "comic": "Truyện Tranh",
    "video": "Video",
    "rss": "RSS",
}


def slugify_source(source):
    host = re.sub(r"^[a-z]+://", "", source.strip().lower())
    host = host.split("/")[0].split("@")[-1].split(":")[0]
    host = host[4:] if host.startswith("www.") else host
    slug = re.sub(r"[^a-z0-9]+", "-", host).strip("-")
    return slug or "nguon-moi"


def default_name(source):
    slug = slugify_source(source)
    return " ".join(part.capitalize() for part in slug.split("-"))


def replace_tokens(value, tokens):
    if isinstance(value, str):
        for key, replacement in tokens.items():
            value = value.replace("{{" + key + "}}", replacement)
        return value
    if isinstance(value, dict):
        return {key: replace_tokens(item, tokens) for key, item in value.items()}
    if isinstance(value, list):
        return [replace_tokens(item, tokens) for item in value]
    return value


def find_existing_book_url(url):
    for path in catalog.book_files():
        try:
            if catalog.read_source(path).get("bookSourceUrl") == url:
                return path
        except Exception:
            continue
    return None


def find_existing_rss_url(url):
    for path in sorted(path for path in catalog.RSS_DIR.glob("*.json") if path.name != "sources.json"):
        try:
            data = catalog.load_json(path)
        except Exception:
            continue
        if isinstance(data, dict) and data.get("sourceUrl") == url:
            return path
    return None


def display_path(path):
    try:
        return str(path.resolve().relative_to(ROOT))
    except ValueError:
        return str(path)


def cmd_create(args):
    source = args.source.strip()
    if not source:
        print("ERROR --source khong duoc rong", file=sys.stderr)
        return 2
    kind = args.type
    template = RSS_TEMPLATE if kind == "rss" else BOOK_TEMPLATES[kind]
    template_path = TEMPLATES_DIR / template
    if not template_path.is_file():
        print(f"ERROR thieu template {template_path.relative_to(ROOT)}", file=sys.stderr)
        return 2

    slug = args.slug or slugify_source(source)
    if kind == "rss" and not slug.endswith("-rss"):
        slug += "-rss"
    if args.output:
        target = Path(args.output)
        if not target.is_absolute():
            target = ROOT / target
    elif kind == "rss":
        target = catalog.RSS_DIR / f"{slug}.json"
    else:
        target = catalog.BOOKS_DIR / f"{slug}.json"

    existing = find_existing_rss_url(source) if kind == "rss" else find_existing_book_url(source)
    if existing and existing.resolve() != target.resolve():
        print(f"ERROR {source} da co trong {existing.relative_to(ROOT)}", file=sys.stderr)
        return 1
    if target.exists() and not args.force:
        print(f"ERROR {display_path(target)} da ton tai (dung --force de ghi de)", file=sys.stderr)
        return 1

    data = catalog.load_json(template_path)
    tokens = {
        "SOURCE_NAME": args.name or default_name(source),
        "SOURCE_URL": source,
        "SOURCE_GROUP": args.group if args.group is not None else DEFAULT_GROUPS[kind],
        "SOURCE_COMMENT": args.comment or "",
    }
    data = replace_tokens(data, tokens)
    if kind != "rss":
        data["customOrder"] = args.order
    text = json.dumps(data, ensure_ascii=False, indent=4) + "\n"

    if args.dry_run:
        print(text, end="")
        print(f"# dry-run: se ghi {display_path(target)}", file=sys.stderr)
        return 0

    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding="utf-8")
    print(f"created {display_path(target)} ({kind}, {len(text.encode('utf-8'))} B)")
    print("Tiep theo: dien rule, chay `python3 tools/cli/novela.py build`, roi `validate`.")
    return 0


def cmd_build(args):
    catalog.build_sources()
    return 0


def cmd_validate(args):
    return catalog.validate()


def cmd_verify(args):
    code = catalog.validate()
    if code != 0:
        return code
    stale = []
    if catalog.load_json(catalog.SOURCES_PATH) != catalog.expected_book_aggregate():
        stale.append("sources.json")
    rss_aggregate_path = catalog.RSS_DIR / "sources.json"
    if not rss_aggregate_path.is_file() or catalog.load_json(rss_aggregate_path) != catalog.expected_rss_aggregate():
        stale.append("legado/rss/sources.json")
    if stale:
        print(f"FAILED: aggregate lech file nguon ({', '.join(stale)}) — chay `python3 tools/cli/novela.py build`")
        return 1
    print("OK: aggregate khop file nguon")
    return 0


def cmd_web(args):
    script = ROOT / "tools" / "web" / "updated.mjs"
    return subprocess.call(["node", str(script), args.output])


def cmd_encrypt(args):
    script = ROOT / "tools" / "encrypt_source.py"
    return subprocess.call([sys.executable, str(script), *args.rest])


def cmd_test(args):
    script = ROOT / "tools" / "devtools" / "bridge_debug.py"
    return subprocess.call([sys.executable, str(script), *args.rest])


def cmd_test_rss(args):
    script = ROOT / "tools" / "devtools" / "rss_debug.py"
    return subprocess.call([sys.executable, str(script), *args.rest])


def cmd_harness(args):
    script = ROOT / "tools" / "devtools" / "harness_rule.py"
    return subprocess.call([sys.executable, str(script), *args.rest])


def build_parser():
    parser = argparse.ArgumentParser(
        prog="novela.py",
        description="CLI cho kho book source / RSS source Legado.",
    )
    sub = parser.add_subparsers(dest="command")

    p_create = sub.add_parser("create", help="Tao file nguon moi tu template")
    p_create.add_argument("--type", required=True, choices=[*BOOK_TEMPLATES, "rss"])
    p_create.add_argument("--name", help="Ten hien thi cua nguon")
    p_create.add_argument("--source", required=True, help="URL goc cua site")
    p_create.add_argument("--slug", help="Ten file khong duoi .json (mac dinh suy tu domain)")
    p_create.add_argument("--group", help="bookSourceGroup / sourceGroup")
    p_create.add_argument("--comment", help="bookSourceComment / sourceComment")
    p_create.add_argument("--order", type=int, default=0, help="customOrder (book source)")
    p_create.add_argument("--output", help="Duong dan file dich (mac dinh legado/books hoac legado/rss)")
    p_create.add_argument("--force", action="store_true", help="Ghi de file da co")
    p_create.add_argument("--dry-run", action="store_true", help="Chi in JSON, khong ghi file")
    p_create.set_defaults(func=cmd_create)

    p_build = sub.add_parser("build", help="Sinh sources.json va legado/rss/sources.json")
    p_build.set_defaults(func=cmd_build)

    p_validate = sub.add_parser("validate", help="Kiem tra toan bo nguon va aggregate")
    p_validate.set_defaults(func=cmd_validate)

    p_verify = sub.add_parser("verify", help="Validate + kiem aggregate khop file nguon")
    p_verify.set_defaults(func=cmd_verify)

    p_web = sub.add_parser("web", help="Sinh web/updated.json tu git log")
    p_web.add_argument("--output", default="web/updated.json")
    p_web.set_defaults(func=cmd_web)

    p_encrypt = sub.add_parser("encrypt", help="Chuyen tiep lenh sang tools/encrypt_source.py")
    p_encrypt.add_argument("rest", nargs=argparse.REMAINDER)
    p_encrypt.set_defaults(func=cmd_encrypt)

    p_test = sub.add_parser("test", help="Chuyen tiep lenh sang tools/devtools/bridge_debug.py")
    p_test.add_argument("rest", nargs=argparse.REMAINDER)
    p_test.set_defaults(func=cmd_test)

    p_test_rss = sub.add_parser("test-rss", help="Chuyen tiep lenh sang tools/devtools/rss_debug.py")
    p_test_rss.add_argument("rest", nargs=argparse.REMAINDER)
    p_test_rss.set_defaults(func=cmd_test_rss)

    p_harness = sub.add_parser("harness", help="Chuyen tiep lenh sang tools/devtools/harness_rule.py")
    p_harness.add_argument("rest", nargs=argparse.REMAINDER)
    p_harness.set_defaults(func=cmd_harness)

    return parser


def main(argv=None):
    parser = build_parser()
    args = parser.parse_args(argv)
    if not getattr(args, "func", None):
        parser.print_help()
        return 2
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
