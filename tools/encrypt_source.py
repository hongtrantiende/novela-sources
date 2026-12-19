#!/usr/bin/env python3
"""Mã hoá / giải mã file nguồn Legado theo định dạng NVS1 (AES-256-GCM)."""
import base64
import json
import os
import sys
from pathlib import Path

try:
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
except ImportError:
    AESGCM = None

# Khoa khong duoc luu trong repo cong khai; truyen qua bien moi truong NVS1_KEY_HEX.
DEFAULT_KEY_HEX = os.environ.get("NVS1_KEY_HEX", "")
MAGIC = b"NVS1"
NONCE_SIZE = 12
TEXT_PREFIX = "NVS1:"
# Cac truong co ban trong man Sua nguon sach duoc giu nguyen (khong ma hoa).
BASIC_FIELDS = {
    "bookSourceName",
    "bookSourceUrl",
    "bookSourceType",
    "bookSourceGroup",
    "bookSourceComment",
    "bookSourceLanguage",
    "bookUrlPattern",
    "customButton",
    "customOrder",
    "enabled",
    "enabledCookieJar",
    "enabledExplore",
    "eventListener",
    "exploreScreen",
    "lastUpdateTime",
    "respondTime",
    "weight",
}


def require_crypto():
    if AESGCM is None:
        raise RuntimeError("missing dependency: pip install cryptography")


def key_bytes(key_hex=DEFAULT_KEY_HEX):
    if not key_hex:
        raise ValueError("missing key: set NVS1_KEY_HEX (64 hex chars)")
    key = bytes.fromhex(key_hex)
    if len(key) != 32:
        raise ValueError("key must be 32 bytes (64 hex chars)")
    return key


def encrypt_bytes(data, key_hex=DEFAULT_KEY_HEX):
    require_crypto()
    nonce = os.urandom(NONCE_SIZE)
    ciphertext = AESGCM(key_bytes(key_hex)).encrypt(nonce, data, None)
    return MAGIC + nonce + ciphertext


def decrypt_bytes(package, key_hex=DEFAULT_KEY_HEX):
    require_crypto()
    if not package.startswith(MAGIC):
        raise ValueError("invalid NVS1 package: missing magic")
    nonce = package[4 : 4 + NONCE_SIZE]
    ciphertext = package[4 + NONCE_SIZE :]
    return AESGCM(key_bytes(key_hex)).decrypt(nonce, ciphertext, None)


def read_encrypted_text(text, key_hex=DEFAULT_KEY_HEX):
    text = text.strip()
    if text.startswith(TEXT_PREFIX):
        package = base64.b64decode(text[len(TEXT_PREFIX) :])
    else:
        try:
            package = base64.b64decode(text)
        except Exception as exc:
            raise ValueError("invalid encrypted source text") from exc
    return decrypt_bytes(package, key_hex)


def encrypt_text(text, key_hex=DEFAULT_KEY_HEX):
    package = encrypt_bytes(str(text).encode("utf-8"), key_hex)
    return TEXT_PREFIX + base64.b64encode(package).decode("ascii")


def decrypt_text(value, key_hex=DEFAULT_KEY_HEX):
    return read_encrypted_text(value, key_hex).decode("utf-8")


def is_encrypted_text(value):
    return isinstance(value, str) and value.startswith(TEXT_PREFIX)


def encrypt_value(value, key_hex=DEFAULT_KEY_HEX):
    """Ma hoa cac gia tri chuoi la (giu nguyen cau truc dict/list/kieu khac)."""
    if isinstance(value, str):
        return encrypt_text(value, key_hex) if value else value
    if isinstance(value, dict):
        return {k: encrypt_value(v, key_hex) for k, v in value.items()}
    if isinstance(value, list):
        return [encrypt_value(v, key_hex) for v in value]
    return value


def decrypt_value(value, key_hex=DEFAULT_KEY_HEX):
    if is_encrypted_text(value):
        return decrypt_text(value, key_hex)
    if isinstance(value, dict):
        return {k: decrypt_value(v, key_hex) for k, v in value.items()}
    if isinstance(value, list):
        return [decrypt_value(v, key_hex) for v in value]
    return value


def encrypt_source_fields(source, key_hex=DEFAULT_KEY_HEX):
    """Ma hoa noi dung cac tab nghiep vu, giu nguyen cac truong co ban."""
    if not isinstance(source, dict):
        raise ValueError("source must be a JSON object")
    return {
        key: (value if key in BASIC_FIELDS else encrypt_value(value, key_hex))
        for key, value in source.items()
    }


def decrypt_source_fields(source, key_hex=DEFAULT_KEY_HEX):
    if not isinstance(source, dict):
        raise ValueError("source must be a JSON object")
    return {key: decrypt_value(value, key_hex) for key, value in source.items()}


def read_source(path, key_hex=DEFAULT_KEY_HEX):
    """Đọc file nguồn JSON thuần hoặc file đã mã hoá (.nvs text / .bin nhị phân)."""
    path = Path(path)
    if path.suffix.lower() == ".nvs":
        return json.loads(read_encrypted_text(path.read_text(encoding="utf-8"), key_hex))
    if path.suffix.lower() == ".bin":
        return json.loads(decrypt_bytes(path.read_bytes(), key_hex).decode("utf-8"))
    return json.loads(path.read_text(encoding="utf-8"))


def main(argv):
    out_arg = argv[argv.index("-o") + 1] if "-o" in argv else None
    args = [
        arg
        for i, arg in enumerate(argv[1:])
        if not arg.startswith("--") and arg != "-o" and arg != out_arg
    ]
    binary = "--binary" in argv
    decrypt = "--decrypt" in argv
    partial = "--partial" in argv
    if not args:
        print("usage: python3 tools/encrypt_source.py <input> [-o output] [--binary] [--decrypt] [--partial]")
        return 2
    src = Path(args[0])
    out = Path(out_arg) if out_arg else None
    if decrypt:
        data = read_source(src)
        if src.suffix.lower() == ".json":
            data = decrypt_source_fields(data)
        payload = (json.dumps(data, ensure_ascii=False, indent=4) + "\n").encode("utf-8")
        target = out or src.with_suffix(".json")
        target.write_bytes(payload)
        print(f"decrypted {src} -> {target}")
        return 0
    raw = json.loads(src.read_text(encoding="utf-8"))
    if partial:
        data = encrypt_source_fields(raw)
        target = out or src
        target.write_text(json.dumps(data, ensure_ascii=False, indent=4) + "\n", encoding="utf-8")
        print(f"encrypted fields {src} -> {target}")
        return 0
    package = encrypt_bytes(json.dumps(raw, ensure_ascii=False).encode("utf-8"))
    target = out or src.with_suffix(".nvs")
    if binary:
        target.write_bytes(package)
    else:
        target.write_text(TEXT_PREFIX + base64.b64encode(package).decode("ascii") + "\n", encoding="utf-8")
    print(f"encrypted {src} -> {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
