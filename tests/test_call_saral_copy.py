"""The assistant page keeps one quiet entry to the call flow; the dial instructions live on the
call page itself and match call flow v2 (press 9 for language, then the last 4 of the application)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PORTAL = ROOT / "apps" / "loan_advisory_portal" / "loan_advisory_portal"
ASSISTANT = PORTAL / "www" / "borrower" / "assistant.html"
CALL = PORTAL / "www" / "borrower" / "call.html"


def test_the_assistant_page_opens_the_call_flow():
    html = ASSISTANT.read_text(encoding="utf-8")
    assert '<a class="assistant__call" href="/borrower/call">Call Saral</a>' in html
    assert "Press 9" not in html and "tel:" not in html


def test_the_call_page_carries_the_dial_instructions():
    html = CALL.read_text(encoding="utf-8")
    assert "Press 9 to change language, then key the last 4 digits of your application number." in html
    assert 'or dial <a href="tel:{{ call_saral.tel }}">{{ call_saral.display }}</a>' in html
    assert "bank account" not in html and "Press 1 for your application" not in html
