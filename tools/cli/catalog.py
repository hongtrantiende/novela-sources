#!/usr/bin/env python3
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

from encrypt_source import read_source  # noqa: E402
SOURCES_PATH = ROOT / "sources.json"
# Hai lane của repo là nguồn sách và nguồn RSS cho app Legado.
BOOKS_DIR = ROOT / "legado" / "books"
RSS_DIR = ROOT / "legado" / "rss"


def load_json(path):
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def write_json(path, payload):
    path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=4) + "\n",
        encoding="utf-8",
    )


def book_files():
    files = [
        path
        for pattern in ("*.json", "*.nvs", "*.bin")
        for path in BOOKS_DIR.glob(pattern)
        if path.is_file() and path.name != "sources.json"
    ]
    return sorted(files)


def plain_book_files():
    return [path for path in book_files() if path.suffix.lower() == ".json"]


def expected_book_aggregate():
    # sources.json (cong khai) gom cac file .json; nguon nhay cam duoc ma hoa
    # tung truong noi dung ngay trong file JSON nen van an toan khi gop chung.
    return [load_json(path) for path in plain_book_files()]


def expected_rss_aggregate():
    return [
        load_json(path)
        for path in sorted(path for path in RSS_DIR.glob("*.json") if path.name != "sources.json")
    ]


def build_sources():
    books = expected_book_aggregate()
    write_json(SOURCES_PATH, books)
    rss = expected_rss_aggregate()
    write_json(RSS_DIR / "sources.json", rss)
    print(
        f"built {SOURCES_PATH.relative_to(ROOT)} with {len(books)} plain book sources; "
        f"built {(RSS_DIR / 'sources.json').relative_to(ROOT)} with {len(rss)} rss sources"
    )


def validate_books(errors):
    files = book_files()
    if not files:
        errors.append("no book source JSON files found")
        return 0

    names = []
    for path in files:
        try:
            book = read_source(path)
        except Exception as exc:
            errors.append(f"{path.name}: invalid source ({exc})")
            continue
        if not isinstance(book, dict):
            errors.append(f"{path.name}: book source must be an object")
            continue
        for field in ("bookSourceName", "bookSourceUrl"):
            if not book.get(field):
                errors.append(f"{path.name}: missing {field}")
        names.append(book.get("bookSourceName", path.stem))
        rules = [book.get(key) or "" for key in ("ruleSearch", "ruleToc", "ruleContent")]
        if not any(str(rule).strip() for rule in rules):
            errors.append(f"{path.name}: no search/toc/content rules")

    plain = plain_book_files()
    aggregate = load_json(SOURCES_PATH)
    if not isinstance(aggregate, list):
        errors.append("sources.json must be a JSON array")
    elif len(aggregate) != len(plain):
        errors.append(
            f"sources.json has {len(aggregate)} entries, expected {len(plain)} plain files"
        )
    elif any(
        entry.get("bookSourceUrl") in {
            read_source(path).get("bookSourceUrl") for path in files if path.suffix.lower() in (".nvs", ".bin")
        }
        for entry in aggregate
    ):
        errors.append("sources.json must not contain plaintext copies of encrypted sources")

    skipped = sorted((BOOKS_DIR / "skipped").glob("*.json"))
    print(f"books: {len(files)} active ({', '.join(names)}), {len(skipped)} skipped")
    return len(files)


def validate_rss(errors):
    files = sorted(path for path in RSS_DIR.glob("*.json") if path.name != "sources.json")
    if not files:
        aggregate = load_json(RSS_DIR / "sources.json")
        if not isinstance(aggregate, list) or aggregate:
            errors.append("rss/sources.json must be an empty array when no RSS sources exist")
        print("rss: 0 active")
        return 0

    for path in files:
        try:
            source = load_json(path)
        except Exception as exc:
            errors.append(f"rss/{path.name}: invalid JSON ({exc})")
            continue
        if not isinstance(source, dict):
            errors.append(f"rss/{path.name}: source must be an object")
            continue
        if not source.get("sourceName"):
            errors.append(f"rss/{path.name}: missing sourceName")
        if not source.get("sourceUrl"):
            errors.append(f"rss/{path.name}: missing sourceUrl")
        if source.get("ruleDescription", "") != "":
            errors.append(f"rss/{path.name}: ruleDescription must stay empty")
        # ruleContent được phép RỖNG có chủ đích: để trống thì app mở article bằng
        # WebView của chính nguồn RSS (nơi preloadJs gắn nút "+ Thêm vào kệ");
        # nếu có nội dung thì bắt buộc là khối @js: — CSS/JSON thuần không đủ.
        rule_content = str(source.get("ruleContent", ""))
        if rule_content.strip() and not rule_content.startswith("@js:"):
            errors.append(f"rss/{path.name}: ruleContent must be empty or start with @js:")
        if not source.get("ruleArticles"):
            errors.append(f"rss/{path.name}: missing ruleArticles")

    aggregate = load_json(RSS_DIR / "sources.json")
    if not isinstance(aggregate, list):
        errors.append("legado/rss/sources.json must be a JSON array")
    elif len(aggregate) != len(files):
        errors.append(
            f"rss/sources.json has {len(aggregate)} entries, expected {len(files)}"
        )

    print(f"rss: {len(files)} active ({', '.join(path.stem for path in files)})")
    return len(files)


def validate():
    errors = []
    warnings = []

    if not SOURCES_PATH.is_file():
        errors.append("missing sources.json")
        return report(errors, warnings)

    validate_books(errors)
    validate_rss(errors)
    return report(errors, warnings)


def report(errors, warnings):
    for warning in warnings:
        print(f"WARN  {warning}")
    for error in errors:
        print(f"ERROR {error}")

    if errors:
        print(f"FAILED: {len(errors)} error(s), {len(warnings)} warning(s)")
        return 1

    print(f"OK: 0 errors, {len(warnings)} warning(s)")
    return 0


def main():
    command = sys.argv[1] if len(sys.argv) > 1 else "validate"
    if command == "build":
        build_sources()
        return 0
    if command == "validate":
        return validate()
    print("usage: python3 tools/cli/novela.py [build|validate]")
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
