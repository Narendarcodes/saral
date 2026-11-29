@echo off
rem Start the Saral voice worker locally (brain on VPS via AGENT_HTTP).
cd /d C:\Users\golla\saral-voice
venv-voice\Scripts\python.exe start_worker_local.py
