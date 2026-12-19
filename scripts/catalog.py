#!/usr/bin/env python3
"""Wrapper tuong thich cu: chuyen tiep sang tools/cli/novela.py."""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


if __name__ == "__main__":
    raise SystemExit(
        subprocess.call([sys.executable, str(ROOT / "tools" / "cli" / "novela.py"), *sys.argv[1:]])
    )
