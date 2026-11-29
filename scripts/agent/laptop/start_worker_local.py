r"""Start the Saral voice worker on the laptop (media plane local, brain on the VPS).

Merges config/agent.env + voice/livekit.env into the environment, then runs
apps/voice/agent_worker.py with the venv interpreter, mirroring the VPS
scripts/agent/start_voice_worker.sh.

Run from anywhere:  C:\Users\golla\saral-voice\venv-voice\Scripts\python.exe start_worker_local.py
"""
import os
import subprocess
import sys

ROOT = r"C:\Users\golla\saral-voice"
REPO = os.path.join(ROOT, "saral")
PY = os.path.join(ROOT, "venv-voice", "Scripts", "python.exe")


def merge_env(*paths):
    for path in paths:
        try:
            with open(path, encoding="utf-8") as fh:
                for line in fh:
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    key, value = line.split("=", 1)
                    os.environ[key] = value
        except FileNotFoundError:
            print(f"warning: {path} not found")


def main():
    merge_env(
        os.path.join(ROOT, "config", "agent.env"),
        os.path.join(ROOT, "voice", "livekit.env"),
    )
    worker_dir = os.path.join(REPO, "apps", "voice")
    env_path = os.environ.get("PYTHONPATH", "")
    os.environ["PYTHONPATH"] = os.pathsep.join(
        [worker_dir, os.path.join(REPO, "apps", "api", "src")]
        + ([env_path] if env_path else [])
    )
    os.environ.setdefault("AGENT_HTTP", os.environ.get("AGENT_HTTP", "https://8095-agqxilm2wyzclhvzcm7jxvg2ea.instabox.tech"))
    os.environ.setdefault("VOICE_TURN_LOG", os.path.join(ROOT, "voice", "turns.jsonl"))
    os.chdir(worker_dir)
    print("worker dir:", worker_dir)
    print("LIVEKIT_URL:", os.environ.get("LIVEKIT_URL"))
    print("AGENT_HTTP:", os.environ.get("AGENT_HTTP"))
    rc = subprocess.run([PY, "agent_worker.py", "start"]).returncode
    sys.exit(rc)


if __name__ == "__main__":
    main()
