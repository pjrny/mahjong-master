# Switching the build from DeepSeek to Qwen3-Coder

The driver (run-tasks.ps1) reads `model.txt` before EVERY task, so the swap is one line.

1. Wait until the download is finished: `D:\AIWorkspace\tools\ollama\ollama.exe list` must show `qwen3-coder:30b`.
2. Put this single line in `D:\AIWorkspace\projects\mahjong-master\model.txt`:

       ollama_chat/qwen3-coder:30b

   PowerShell one-liner:
   `Set-Content D:\AIWorkspace\projects\mahjong-master\model.txt 'ollama_chat/qwen3-coder:30b' -Encoding ASCII`
3. The NEXT task picks it up automatically (the task currently running finishes on DeepSeek). If the driver has stopped, run `start-build.ps1` again; it resumes from `logs\done.txt`.
4. The settings for it (32K context, diff edits) are already in `.aider.model.settings.yml`.

To redo a task with the new model: delete its line from `logs\done.txt` and re-run `start-build.ps1`.
Revert to DeepSeek: put `ollama_chat/deepseek-coder-v2:16b` in model.txt.
If model.txt names a model that is not installed, the driver stops with "STOPPED: model ... not installed" in `logs\status.txt`.
