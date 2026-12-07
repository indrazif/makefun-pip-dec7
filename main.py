#!/usr/bin/env python3
"""One Line, No Mercy: a roast of the folder that holds our own make.fun submit script.

Every detail is true of that folder: twenty backup copies of one script, and no git.
The program writes the line to /output/entry.txt (OUTDIR overrides it for local runs).
"""
import os
import sys
from pathlib import Path

ROAST = (
    "Our submit script has 20 siblings named submit_entry.py.bak_v3, .bak_v41, .bak_v42 "
    "and .bak_newrepo, and the folder isn't even a git repo; fear is our version control."
)
LIMIT = 180


def output_path() -> Path:
    return Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"


def main() -> None:
    if not ROAST.strip() or len(ROAST) > LIMIT:
        sys.exit(f"roast must be 1..{LIMIT} characters, got {len(ROAST)}")
    if "\n" in ROAST:
        sys.exit("the roast is one line, so it may not contain a line break")
    target = output_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(ROAST, encoding="utf-8")


if __name__ == "__main__":
    main()
