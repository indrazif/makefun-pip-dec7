#!/usr/bin/env python3
"""One Perfect Dish: Ayam Goreng Lengkuas, Sundanese galangal fried chicken.

Writes one recipe (at most 1000 characters) to /output/entry.txt.
OUTDIR overrides the folder for local runs.
"""
import os
import sys
from pathlib import Path

LIMIT = 1000

RECIPE = """Ayam Goreng Lengkuas (Sundanese galangal fried chicken, serves 4)
The galangal fries into a golden, crunchy floss that smells of lemongrass and salam; you will pick it off the rice with your fingers.

1 kg chicken, cut in 8 | 200 g galangal, coarsely grated | 8 shallots | 5 garlic cloves | 4 candlenuts | 3 cm turmeric | 1 tsp coriander seed | 2 lemongrass stalks, bruised | 3 salam leaves | 2 lime leaves | 2 tsp salt | 1 tsp palm sugar | 600 ml water | oil

1. Blend shallots, garlic, candlenuts, turmeric and coriander to a paste.
2. Put chicken, paste, galangal, leaves, lemongrass, salt, sugar and water in a wok. Simmer uncovered on medium 35 min, turning, until the liquid is almost gone and the meat is tender.
3. Heat 3 cm of oil to 170 C. Fry the chicken 4-5 min a side until deep golden; drain.
4. Squeeze the galangal left in the wok dry, fry it 2-3 min, stirring, until crisp and amber, not brown.
Heap the floss over the chicken. Eat with hot rice and sambal terasi."""


def output_path() -> Path:
    return Path(os.environ.get("OUTDIR", "/output")) / "entry.txt"


def main() -> None:
    text = RECIPE.strip()
    if not text or len(text) > LIMIT:
        sys.exit(f"recipe must be 1..{LIMIT} characters, got {len(text)}")
    target = output_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
