# Video-Maker Workspace Rules

1. **Separate Folder per Video Project:** Every new video project must be scaffolded in its own dedicated subfolder inside `d:\kontenvideo IG\` (e.g., `die-for-you-typography/`, `merry-christmas-music-ui/`).
2. **Keep Original Audio Inside Its Project Folder:** Move/store each song's original audio file inside its corresponding video project folder so the workspace root stays tidy (only rendered `.mp4` outputs, reference folders, `README.md`, `.gitignore`, and `AGENTS.md` live at the root).
3. **IG Story Safe Zone by Default:** Unless requested otherwise, frame vertical `1080×1920` content cleanly inside Instagram Story safe areas (below top `y=250px` UI and above bottom `y=1660px` reply UI).
4. **Auto-Push to GitHub After Every New Video Creation:** After finishing and verifying every new rendered `.mp4` video, update `README.md` with its direct download link, then run `git add -A`, commit with a clear message, and `git push origin main` to `https://github.com/KingVolveyRAY/Video-Maker.git`. Never commit `node_modules/` or temporary `out/` frames.
