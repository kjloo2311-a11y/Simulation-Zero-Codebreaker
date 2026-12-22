# Save migration

1. Keep the V3 HTML and export a backup in Settings. Store it privately because the format contains unfinished puzzle answers.
2. Open the separate V4 file. If the browser exposes the old storage on this origin, V4 reads simulation-zero.signature.v24.progress.v3 only when its own save is absent. It writes simulation-zero.signature.v40.progress.v3. The backup envelope remains version 1.
3. If progress is missing, import the exported JSON in Settings. Import replaces the active V4 progress. Export the current V4 state first if it matters. Browser file storage can be isolated by path or unavailable.
4. Check the language, current level, draft, previous guesses and remaining hints. Existing V3 rounds with progress resume under ECHO Only. To try both characters choose Dual AI and begin a fresh round. Daily rounds cannot be reset. Expired daily data follows the original date filtering.
5. Reopen the original file for rollback. Avoid importing V4 saves into V3, which does not interpret the new metadata. Clearing V4 leaves V3 storage intact.
