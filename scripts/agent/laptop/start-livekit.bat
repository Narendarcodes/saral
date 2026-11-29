@echo off
rem Start the local LiveKit server (media plane) for Saral voice calls.
cd /d C:\Users\golla\saral-voice
livekit-server.exe --config voice\livekit.yaml
