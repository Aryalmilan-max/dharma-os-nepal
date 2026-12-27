# Dharma OS Nepal 0.6.0

## Prepare a school visit

Open the top-level index.html and choose नेपाली for Nepali controls. Search **विद्यालय** and select a task. Search **QR** to compare a worked study with a national figure. A source check date may only cover link availability. Open the publication before relying on it.

Add UTF-8 TXT, MD or CSV files. The desk searches the whole text and includes the first 500 characters of a selected file in the brief. Check this excerpt before sharing. Remove files to clear imported entries. Selections and notes disappear when you leave. Choose Print and your browser’s Save as PDF option to keep a copy.

For editable studies, use the Workbench and save JSON. Existing catalog entries and detailed assessment forms retain their original language. Research dates have not been refreshed.

## Optional local questions

With Python 3.10+ and an existing local Ollama installation, run
`python3 scripts/local_brief.py note.md --model YOUR_LOCAL_MODEL` from the project folder. Replace the model name with an installed local model. Use a short, non-sensitive UTF-8 note (12 KB maximum). Check that your service uses local inference with cloud features disabled. The command sends the note to 127.0.0.1 on port 11434. Review the draft questions before use. No model is bundled or automatically downloaded.
