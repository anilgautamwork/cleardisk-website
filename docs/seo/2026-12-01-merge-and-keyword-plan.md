# Merge list and slow keyword plan, December 1, 2026

Two parts: which overlapping guides to fold into a main page, and how to add real search phrases to the 54 pages Google still indexes, a couple of pages a week.

Nothing here has been applied. Sources: Search Console (personal owner account, six-month Web report and Page indexing report read December 1) and a text-similarity pass over all 163 guides.

## What the data says first

- The guides are not near-duplicates. The closest pair scores 0.43 on a 0 to 1 text-similarity scale and only 13 pairs score above 0.30. Merging is about pages chasing the same search, not copied text.
- Merging alone will not bring pages back. It removes about 16 of 163 URLs. Do it because it makes the remaining pages stronger, not as a fix for indexing.
- The pages that earned the most impressions were narrow, literal ones (`/homebrew-list-installed-packages` 878, `/steam-games-storage-mac` 635, `/operation-not-permitted-terminal-mac` 620). Most of those are among the 125 not indexed now. Broad pages ("how to check storage on mac", "find large files") sat at positions 35 to 55.
- Search Console shows only queries with enough volume to report. There is no keyword volume tool behind this plan, so every phrase below is one Google has already shown the site for, not an estimate of demand.

## Part 1: merge list

Rules used:

1. Never redirect a page that is indexed today. It becomes the target instead.
2. Keep any page that earned more than about 100 impressions on its own.
3. Merge only where one reader's question is answered by both pages.

"Imp" is six-month impressions; "idx" means indexed today.

| Fold this page | Into | Why |
|---|---|---|
| `/docker-dangling-vs-unused-images` (72 imp) | `/delete-docker-images-mac` (50) | Same task: which images to remove. Becomes a section. |
| `/docker-image-in-use-conflict` (23) | `/delete-docker-images-mac` | The error you hit while doing that task. |
| `/remove-docker-containers-mac` (16) | `/clean-docker-disk-space-mac` | One prune step inside the Docker cleanup pillar. |
| `/remove-docker-volumes-mac` | `/clean-docker-disk-space-mac` | Same. |
| `/docker-overlay2-on-mac` (22) | `/docker-raw-file-mac` (idx) | Both answer "where does Docker keep its data on a Mac". |
| `/pip-no-cache-dir` (21) | `/clear-pip-cache-mac` (idx) | One flag of the same tool. |
| `/uninstall-anaconda-mac` (2) | `/clean-conda-disk-space-mac` (49) | Removal is the last step of the cleanup page. |
| `/other-storage-on-mac` (17) | `/what-is-system-data-on-mac` (412) | "Other" is the old name for System Data. |
| `/macos-storage-category-size` (10) | `/how-to-check-storage-on-mac` (311) | Both explain the Storage settings categories. |
| `/disk-almost-full-notification-mac` (6) | `/mac-storage-full` | The warning is the first section of that pillar. |
| `/how-much-free-space-to-keep-mac` (1) | `/mac-storage-full` | A short answer better placed in the pillar. |
| `/photos-optimize-storage-not-working` (17) | `/photos-library-taking-up-space-mac` (263) | Troubleshooting for the same setting. |
| `/delete-old-time-machine-backups` (29) | `/time-machine-backup-disk-full` (idx, 188) | Deleting old backups is the fix on that page. |
| `/disk-utility-mac` (6) | `/disk-utility-first-aid-mac` (idx) | The broad page ranks at 52; First Aid is what people use the app for. |
| `/cleardisk-vs-cleanmymac` | `/cleanmymac-alternative` | Both compare the same two products for the same reader. |
| `/mac-storage-glossary` (6) | `/what-is-system-data-on-mac` | Definitions readers need there; little demand alone. |

Left alone on purpose:

- **Homebrew pages** (`list-installed`, `uninstall`, `install`, `brew-uninstall-package`, `clean-cache`): similar wording but different commands, and the strongest cluster the site had.
- **`/clear-npm-cache-mac` and `/clear-yarn-pnpm-cache-mac`**: both indexed.
- **`/logic-pro-sound-library-space` (189) and `/garageband-sound-library-mac`**: different apps, both had demand.
- **`/clear-cache-on-mac` and `/clear-browser-cache-mac`**: the most similar pair in text, but two distinct searches.
- **`/daisydisk-alternative` and `/omnidisksweeper-alternative`**: each targets a different brand search.

Also worth knowing:

- `/system-data-keeps-growing` is still counted as indexed although it has redirected since November 7. It will drop out on its own; the real indexed count is 53.
- Two scheduled guides overlap existing pages: `/free-up-ram-on-mac` (December 14) with `/mac-out-of-application-memory` and `/mac-swap-memory`, and `/is-cleanmymac-safe` (December 21) with the two CleanMyMac pages. Consider holding those two until the merges above are done.

How to do a merge: move the unique sections into the target, bump the target's `updated` date, add a 301 in `mergedGuideRedirects`, remove the old guide from its cluster, and run `UPDATE_GUIDE_DATES=1 npm test`. One or two merges a week, not all at once.

## Part 2: slow keyword plan for the indexed pages

Of the 54 indexed URLs, 47 are guides. Only about 18 have shown for a reportable query. Work on those first, two pages a week, in this order (highest impressions at a position where a small gain reaches page one).

How to add a phrase: put it where a reader would look for it. That means a question under "Common questions" answered in two or three sentences, or one sentence in the opening summary. Do not repeat a phrase or rewrite the title around it. Change `updated` only on the pages actually edited.

| Week | Page | Imp / avg position | Phrases Google showed it for | On the page today | Add |
|---|---|---|---|---|---|
| 1 | `/ncdu-on-mac` | 136 / 6.7 | ncdu mac, ncdu macos, brew install ncdu | "brew install ncdu" in body; "ncdu mac" and "ncdu macos" nowhere | Use "ncdu on macOS" in the summary; a question "Does ncdu work on macOS?" |
| 1 | `/clear-cargo-cache-mac` | 171 / 7.5 | cargo clear cache, cargo cache clean, cargo clean cache, rustup clear cache | None of the "cargo … cache" word orders | A question "Is there a cargo clear cache command?" (there is no built-in one; say what does exist) |
| 2 | `/purge-command-mac-memory` | 113 / 7.3 | sudo purge, sudo purge mac | "sudo purge" in title; no "what does it do" or "is it safe" wording | Questions "What does sudo purge do on a Mac?" and "Is sudo purge safe?" |
| 2 | `/free-command-on-mac` | 175 / 5.8 | macos free command | "free command" in title; no "macOS free command", no `free -h` | A question "Is there a free command on macOS?" naming `free -h` and the macOS equivalents |
| 3 | `/application-support-folder-mac` | 282 / 7.9 | ~/library/application support, …/application support/steam | Path in title; Steam not mentioned | A short section on large app folders inside it, Steam first, linking `/steam-games-storage-mac` |
| 3 | `/time-machine-backup-disk-full` | 188 / 9.1 | can you delete old time machine backups, time machine not deleting old backups | Neither phrase | Comes with the `/delete-old-time-machine-backups` merge; add both as questions |
| 4 | `/trash-wont-empty-mac` | 12 / 11.2 | how often does trash empty on mac (position 5.6) | Not answered | A question on the 30-day automatic setting, linking `/empty-trash-automatically-mac` |
| 4 | `/xcode-xip-file-mac` | 32 / 5.9 | what is xip file, what is a xip file | "xip file" in title; the exact question is not | Open the summary with "A .xip file is …" as a one-sentence definition |
| 5 | `/mds-stores-high-cpu-mac` | 19 / 15.1 | mds stores, mds_stores mac | "mds_stores" in title; no plain definition question | A question "What is mds_stores on a Mac?" |
| 5 | `/mac-recovery-partition` | 61 / 19.0 | recovery partition mac, no recovery partition mac | Neither phrase in that order | A question "What if my Mac has no recovery partition?" |
| 6 | `/apfs-container-vs-volume` | 16 / 8.4 | other volumes in container mac, what is apfs volume mac | "apfs volume" in body only | A question "What is an APFS volume?"; link `/other-volumes-in-container` (idx) |
| 6 | `/mac-log-files` | 100 / 7.1 | what are log files on mac | No definition question | A question "What are log files on a Mac?" |
| 7 | `/keep-icloud-files-downloaded-mac` | 162 / 9.8 | none reported | "keep downloaded" in title | Add the Finder menu wording as readers see it; check the current label in macOS 27 first |
| 7 | `/icloud-drive-taking-up-space-on-mac` | 57 / 22.2 | icloud drive taking up space on mac (position 44.9) | Exact phrase in title | Phrase is covered; the page needs first-hand evidence, not keywords. Add a real Storage screenshot |
| 8 | `/check-disk-space-mac-terminal` | 76 / 9.2 | none reported | `df -h`, `du -sh` in title; no `diskutil` | One line pointing to `diskutil` and `/list-disks-terminal-mac` |
| 8 | `/list-disks-terminal-mac` | 61 / 9.4 | mac terminal list disks | "list disks" and `diskutil list` in title | Covered; add real `diskutil list` output from a test Mac |
| 9 | `/clean-homebrew-cache-mac` | 61 / 11.2 | none reported | `brew cleanup` in title; cache location not named as a phrase | A question "Where is the Homebrew cache on a Mac?" |
| 9 | `/virtual-machine-disk-space-mac` | 92 / 8.4 | none reported | Parallels, UTM, VMware all in title | Covered; add one measured example |

Indexed pages with nothing to add yet (no reported query, phrase already in the title, or under 30 impressions): leave them unchanged until they show a query. Editing a page with no evidence is guessing, and unnecessary edits are what the date guard is there to stop.

Pages that are broad and rank beyond position 30 (`/delete-files-on-mac` 45.5, `/uninstall-apps-on-mac` 47.7, `/recover-files-from-trash-mac` 42.7, `/free-up-space-on-mac` 31.0): keywords will not move these. They compete with Apple and large publishers and need links and first-hand evidence.

## Pace

- Two keyword edits a week from the table, plus at most one or two merges.
- One new guide a week, as already scheduled.
- Check the six-month report every Monday for the pages edited two weeks earlier; record impressions and position before and after. If a page does not move in four weeks, stop adding to it.

## Log

- **December 1, week 1 done:** `/ncdu-on-mac` (baseline 136 impressions, position 6.7) gained "Does ncdu work on macOS?" and a macOS mention in the summary; `/clear-cargo-cache-mac` (171, 7.5) gained "Is there a cargo clear cache command?". Both answers were checked on this Mac (Homebrew ncdu 2.9.2, Cargo 1.98.1). Review on December 15.
- **December 1, merges done:** all 16 applied in one deploy with the keep, merge and remove list (`2026-12-01-keep-merge-remove-list.md`), not one or two a week as planned above. Week 3's Time Machine questions are still to add.
