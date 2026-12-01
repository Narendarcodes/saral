"""List CSS selectors defined more than once at the same level (spec S06).

Rules inside the same @media/@supports block count together; a selector repeated inside a
media query is allowed to re-declare what the top level set.

    python scripts/development/css_duplicates.py                # report
    python scripts/development/css_duplicates.py --check        # fail on duplicates not in the allow-list
    python scripts/development/css_duplicates.py --prune-dead   # delete rules every property of which a later twin overrides
"""

from __future__ import annotations

import argparse
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FILES = [
    ROOT / "apps/loan_advisory_portal/loan_advisory_portal/public/css/portal.css",
    ROOT / "apps/web/assistant/src/assistant.css",
]
ALLOW = ROOT / "scripts/development/css_duplicates_allow.txt"


def scan(css: str):
    """Rules in order: (context, selector, props, start, end)."""
    out, pos, ctx = [], 0, []
    token = re.compile(r"/\*.*?\*/|\}|([^{};]+)\{", re.S)
    while True:
        m = token.search(css, pos)
        if not m:
            return out
        if m.group(0).startswith("/*"):
            pos = m.end()
            continue
        if m.group(0) == "}":
            if ctx:
                ctx.pop()
            pos = m.end()
            continue
        head = " ".join(m.group(1).split())
        if head.startswith("@"):
            if head.startswith(("@keyframes", "@font-face")):
                depth, j = 1, m.end()
                while depth:
                    nxt_open, nxt_close = css.find("{", j), css.find("}", j)
                    j = nxt_open if -1 < nxt_open < nxt_close else nxt_close
                    depth += 1 if css[j] == "{" else -1
                    j += 1
                pos = j
            else:
                ctx.append(head)
                pos = m.end()
            continue
        close = css.index("}", m.end())
        body = re.sub(r"/\*.*?\*/", "", css[m.end() : close], flags=re.S)
        props = {}
        for decl in body.split(";"):
            if ":" in decl:
                name, value = decl.split(":", 1)
                props[name.strip().lower()] = value.strip()
        start = m.start(1) + len(m.group(1)) - len(m.group(1).lstrip())
        out.append((" | ".join(ctx), head, props, start, close + 1))
        pos = close + 1


def duplicates(path: Path):
    seen = defaultdict(list)
    for context, selector, props, start, end in scan(path.read_text(encoding="utf-8")):
        seen[(context, selector)].append((props, start, end))
    return {key: hits for key, hits in seen.items() if len(hits) > 1}


def key_line(path: Path, context: str, selector: str) -> str:
    return f"{path.relative_to(ROOT).as_posix()}\t{context}\t{selector}"


def prune_dead(path: Path) -> int:
    css = path.read_text(encoding="utf-8")
    cut = []
    for hits in duplicates(path).values():
        for i, (props, start, end) in enumerate(hits[:-1]):
            later = set().union(*(p for p, _, _ in hits[i + 1 :]))
            important = any("!important" in v for v in props.values())
            if props and not important and set(props) <= later:
                cut.append((start, end))
    for start, end in sorted(cut, reverse=True):
        css = css[:start] + css[end:]
    path.write_text(re.sub(r"\n{3,}", "\n\n", css), encoding="utf-8")
    return len(cut)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--prune-dead", action="store_true")
    parser.add_argument("--write-allow", action="store_true")
    args = parser.parse_args()
    if args.prune_dead:
        for path in FILES:
            print(f"{path.name}: removed {prune_dead(path)} fully overridden rules")
    found = [key_line(p, c, s) for p in FILES for (c, s) in duplicates(p)]
    if args.write_allow:
        ALLOW.write_text("\n".join(sorted(found)) + "\n", encoding="utf-8")
    for path in FILES:
        print(
            f"{path.name}: {sum(1 for line in found if path.name in line.split(chr(9))[0])} duplicated selectors"
        )
    if args.check:
        allowed = (
            set(ALLOW.read_text(encoding="utf-8").splitlines())
            if ALLOW.exists()
            else set()
        )
        new = sorted(set(found) - allowed)
        if new:
            print(
                "New duplicated selectors (merge them into one rule):", *new, sep="\n  "
            )
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
