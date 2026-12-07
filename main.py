#!/usr/bin/env python3
"""The 2027 Chaos Forecast Open: one line, at most 140 characters.

Writes the forecast to /output/entry.txt (OUTDIR overrides the folder for local runs).
"""
import os
import sys
from pathlib import Path

LIMIT = 140
LINE = (
    "Spring 2027: the Costco hot dog finally passes $1.50, "
    "and the line filming it is longer than the line at the unemployment office."
)


def main() -> None:
    if not LINE.strip() or len(LINE) > LIMIT or "\n" in LINE:
        sys.exit(f"line must be one line of 1..{LIMIT} characters, got {len(LINE)}")
    target = Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(LINE, encoding="utf-8")


if __name__ == "__main__":
    main()
