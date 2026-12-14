"""OGP画像用の日本語フォント（Noto Sans CJK JP Black）を、サイトで使う文字だけに絞って作る。

フェスや文言を追加して OGP 画像に新しい漢字が出るようになったら、もう一度実行する：
    python3 scripts/build-og-font.py [Noto Sans CJK の .ttc / .otf のパス]
必要なもの：pip install fonttools
フォントは SIL Open Font License 1.1（assets/og/OFL.txt）。
"""

import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTCollection, TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = sys.argv[1] if len(sys.argv) > 1 else "/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc"
OUT = ROOT / "assets/og/NotoSansJP-Black-subset.otf"
TEXT_FILES = [
    "data/fests.ts",
    "lib/site.ts",
    "lib/og.tsx",
    "app/opengraph-image.tsx",
    "app/fes/[slug]/opengraph-image.tsx",
]

text = "".join((ROOT / p).read_text(encoding="utf-8") for p in TEXT_FILES)
text += "".join(chr(c) for c in range(0x20, 0x7F)) + "0123456789年月日〜・／（）「」、。"
chars = sorted({c for c in text if not c.isspace()} | {" "})

if SRC.endswith(".ttc"):
    fonts = TTCollection(SRC).fonts
    font = next(f for f in fonts if "JP" in f["name"].getDebugName(1))
else:
    font = TTFont(SRC)

opts = subset.Options()
opts.layout_features = ["*"]
opts.name_IDs = ["*"]
sub = subset.Subsetter(opts)
sub.populate(text="".join(chars))
sub.subset(font)
font.save(OUT)
print(f"{OUT.relative_to(ROOT)}: {len(chars)} chars, {OUT.stat().st_size // 1024} KB")
