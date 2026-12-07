#!/usr/bin/env python3
"""The One-Sentence Office Joke-Off: one office-life joke in a single sentence.

Writes the joke (under 200 characters) to /output/entry.txt; OUTDIR overrides the folder for local runs.
"""
import os
import sys
from pathlib import Path

LIMIT = 199
JOKE = (
    "I blocked two hours of Focus Time on my calendar, "
    "and by Wednesday my manager had booked three meetings to ask what I was focusing on."
)


def main() -> None:
    if not JOKE.strip() or len(JOKE) > LIMIT or "\n" in JOKE:
        sys.exit(f"joke must be one sentence of 1..{LIMIT} characters, got {len(JOKE)}")
    target = Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(JOKE, encoding="utf-8")


if __name__ == "__main__":
    main()
