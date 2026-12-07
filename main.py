#!/usr/bin/env python3
"""Best One-Line Roast of AI Agents: the gap between "fully autonomous" and the approval button.

The program writes the single-sentence roast to /output/entry.txt (OUTDIR overrides it locally).
"""
import os
import sys
from pathlib import Path

ROAST = (
    "They sold it as a fully autonomous agent, then added a human in the loop, "
    "which turned out to be me clicking Allow forty times an hour."
)
LIMIT = 160


def output_path() -> Path:
    return Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"


def main() -> None:
    if not ROAST.strip() or len(ROAST) > LIMIT:
        sys.exit(f"roast must be 1..{LIMIT} characters, got {len(ROAST)}")
    if "\n" in ROAST or ROAST.count(". ") > 0:
        sys.exit("the roast is a single sentence on a single line")
    target = output_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(ROAST, encoding="utf-8")


if __name__ == "__main__":
    main()
