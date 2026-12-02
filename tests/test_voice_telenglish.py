"""The voice channel speaks: Telenglish code-mix for Indic locales, a spoken word budget, and
literacy-personalised mixing; the text channel keeps its pure per-locale prose."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "apps" / "api" / "src"))

from loan_advisory.agent import open_agent as oa  # noqa: E402
from loan_advisory.agent.contracts import AgentRequest, Session  # noqa: E402


class StubTools:
    def get_application_summary(self, ref, session):
        return {"application_ref": ref, "loan_amount": 300000, "tenure_months": 36}

    def get_decision_evidence(self, ref, session, cached=None, with_stamp=False):
        return None


class Capture:
    def __init__(self):
        self.calls = []

    def __call__(self, messages, deadline, gate):
        self.calls.append(list(messages))
        return {"role": "assistant", "content": "Okay."}, {"tag": "open_turn", "model": "x", "total_s": 0.1}


def make(tmp_path):
    caps = Capture()
    agent = oa.OpenAgent(StubTools(), None, audit_path=tmp_path / "audit.jsonl", session_dir=tmp_path)
    agent._stream_call = caps
    return agent, caps


def ask(tmp_path, *, channel, locale, literacy="medium"):
    agent, caps = make(tmp_path)
    req = AgentRequest(request_id="t", message="why?", application_ref="APP-1", conversation_id="c1",
                       locale=locale, literacy=literacy, channel=channel)
    agent.run(req, Session(applicant_ref="CUS"))
    return caps.calls[0][0]["content"]  # the system prompt


def test_voice_telugu_gets_telenglish_and_the_spoken_budget(tmp_path):
    prompt = ask(tmp_path, channel="voice", locale="te")
    assert "Telugu script" in prompt and "EMI" in prompt       # the code-mix, finance terms kept in English
    assert "SPOKEN aloud" in prompt and "70 words" in prompt   # spoken: no markdown, a budget


def test_text_channel_keeps_pure_telugu(tmp_path):
    prompt = ask(tmp_path, channel="text", locale="te")
    assert "Telugu script" not in prompt and "SPOKEN aloud" not in prompt


def test_voice_low_literacy_favours_local_words(tmp_path):
    prompt = ask(tmp_path, channel="voice", locale="te", literacy="low")
    assert "Favour the local language" in prompt


def test_voice_english_gets_the_budget_but_no_mix_instruction(tmp_path):
    prompt = ask(tmp_path, channel="voice", locale="en")
    assert "SPOKEN aloud" in prompt and "Telugu script" not in prompt
