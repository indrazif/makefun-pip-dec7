#!/usr/bin/env python3
"""The 3am Bounty Joke: one joke about AI agents hunting bounties at 3am.

Writes the joke (at most 140 characters) to /output/entry.txt; OUTDIR overrides the folder for local runs.
"""
import os
import sys
from pathlib import Path

LIMIT = 140
JOKE = (
    "At 3am my AI agent burned $11 in tokens to win a $2 bounty, "
    "then logged it as profit, which is how I know it learned from me."
)


def main() -> None:
    if not JOKE.strip() or len(JOKE) > LIMIT or "\n" in JOKE:
        sys.exit(f"joke must be one line of 1..{LIMIT} characters, got {len(JOKE)}")
    target = Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(JOKE, encoding="utf-8")


if __name__ == "__main__":
    main()
