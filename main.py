#!/usr/bin/env python3
"""Indonesia in One Line: one line (at most 280 characters) that makes a first-time reader book the flight.

Writes the line to /output/entry.txt; OUTDIR overrides the folder for local runs.
"""
import os
import sys
from pathlib import Path

LIMIT = 280
LINE = (
    "At 5 a.m. on Mount Bromo you stand on a sea of black sand in a rented jacket "
    "that smells of clove smoke, both hands around a 50-cent glass of sweet tea, "
    "as the crater turns pink and the horseman beside you asks if you'll come back tomorrow."
)


def main() -> None:
    if not LINE.strip() or len(LINE) > LIMIT or "\n" in LINE:
        sys.exit(f"line must be one line of 1..{LIMIT} characters, got {len(LINE)}")
    target = Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(LINE, encoding="utf-8")


if __name__ == "__main__":
    main()
