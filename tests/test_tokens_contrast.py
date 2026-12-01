"""Every text colour token stays readable (WCAG AA, 4.5:1) on the portal's surfaces (spec S05)."""

import re
from pathlib import Path

TOKENS = (
    Path(__file__).resolve().parents[1]
    / "apps/loan_advisory_portal/loan_advisory_portal/public/css/tokens.css"
)
TEXT = [
    "--ink",
    "--ink-2",
    "--muted",
    "--deep",
    "--ok",
    "--warn",
    "--bad",
    "--info",
    "--bad-ink",
    "--bad-strong",
    "--ok-strong",
]
SURFACES = ["--paper", "--card"]


def _tokens() -> dict[str, str]:
    return dict(
        re.findall(
            r"(--[\w-]+):\s*(#[0-9a-fA-F]{6})\s*;", TOKENS.read_text(encoding="utf-8")
        )
    )


def _luminance(hex_colour: str) -> float:
    def channel(c: int) -> float:
        s = c / 255
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4

    r, g, b = (int(hex_colour[i : i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def _contrast(a: str, b: str) -> float:
    hi, lo = sorted((_luminance(a), _luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def test_text_tokens_meet_aa_on_every_surface():
    tokens = _tokens()
    failures = [
        f"{text} on {surface}: {_contrast(tokens[text], tokens[surface]):.2f}"
        for text in TEXT
        for surface in SURFACES
        if _contrast(tokens[text], tokens[surface]) < 4.5
    ]
    assert not failures, failures


def test_type_scale_is_the_six_steps():
    sizes = dict(
        re.findall(r"(--text-[\w]+):\s*(\d+)px", TOKENS.read_text(encoding="utf-8"))
    )
    assert sizes == {
        "--text-xs": "12",
        "--text-sm": "14",
        "--text-md": "16",
        "--text-lg": "20",
        "--text-xl": "24",
        "--text-2xl": "32",
    }
