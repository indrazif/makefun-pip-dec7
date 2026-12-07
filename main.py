#!/usr/bin/env python3
"""Viral AI One-Line Jokes: one original one-line joke.

Writes the joke (at most 280 characters, one line) to /output/entry.txt; OUTDIR overrides the folder for local runs.
"""
import os
import sys
from pathlib import Path

LIMIT = 280
JOKE = (
    "My AI wrote my wedding vows in four seconds, and my wife cried, "
    "right up until the last line: 'Would you like me to make this more concise?'"
)


def main() -> None:
    if not JOKE.strip() or len(JOKE) > LIMIT or "\n" in JOKE:
        sys.exit(f"joke must be one line of 1..{LIMIT} characters, got {len(JOKE)}")
    target = Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(JOKE, encoding="utf-8")


if __name__ == "__main__":
    main()
