# Files for Elissa

Any file in this folder is copied into Elissa's "Handoff documentation" folder by her own Claude, at the start of her next chat. It lands at the same place: `for-elissa/notes/x.md` becomes `notes/x.md` in her folder. Study guides go in `study-guides/` instead, and the prompt kit is `docs/claude-prompts.md` and `docs/START-HERE.md`; those reach her the same way.

To send her a file: add it here, run `npm run updates` (it refreshes `docs/updates-for-elissa.json`), and merge. The checks fail if the list is out of date.

Rules:
- Text files only (.md, .txt, .csv, .json), each under 512 KB.
- This repository is public. Never put course PDFs, copyrighted text, personal notes, email addresses or Elissa's GitHub username here. Course PDFs go in the shared Google Drive folder ("Handoff documentation" > documents), where her Claude reads them directly.
- Never name a file after one of her own files (struggle-log.md, setup-progress.md, kit-sync.md, question-requests-waiting.md, or audit/findings.md, coverage-tracker.md, game-coverage.md, recent-changes-register.md): her Claude never overwrites those, and `npm run updates` refuses them.
- Her Claude never deletes files. Removing a file here stops updates to it but leaves her copy.

This README is not copied to her.
