# Keep, merge and remove list, December 1, 2026

Approved and applied December 1, 2026. See the log at the end.

This sorts all 164 live guides. It does not cover the blog, the FAQ pages or the product pages, which stay as they are.

Sources: Search Console, owner account, read December 1: the six-month Web report by page (164 rows) and the Page indexing report (54 indexed URLs). "Impressions" means six-month impressions. A page with 0 had no row in the report.

## Result

| Group  | Guides | What happens                                                |
| ------ | ------ | ----------------------------------------------------------- |
| Keep   | 111    | Stay live                                                   |
| Merge  | 16     | Content folded into a main page, old URL redirects (301)    |
| Hold   | 11     | Taken offline now, eligible to come back one a week         |
| Remove | 26     | Return "410 Gone", out of the sitemap, content stays in git |

The site goes from 164 guides to 111.

This is a smaller cut than the "roughly 90" I estimated before reading every row. More unindexed pages had earned real impressions than I assumed. If you want the harder cut, drop group 4 below as well; that leaves 97.

## Rules used

1. A page Google indexes today is never removed.
2. A page that is not indexed stays if it earned 100 or more impressions.
3. A page stays if the site needs it: the main page of a topic group, a page receiving a merge, or the product's own keyword page.
4. A page with 50 to 99 impressions stays if it ranked at position 15 or better; so does any page with two or more clicks.
5. A page published in November that Google has not shown once is neither kept nor removed. There is no evidence either way, so it is held.
6. Everything else is removed.

Limits of this evidence: impressions show that Google displayed the page for a search, not that the search is large. Most of these pages were only indexed for a few weeks, so low numbers partly reflect short exposure. Whether removal helps the remaining pages get indexed again is a judgment and cannot be shown in advance.

## Keep

### 1. Indexed today (47)

| Page                                      | Impressions | Clicks | Avg position |
| ----------------------------------------- | ----------- | ------ | ------------ |
| `/application-support-folder-mac`         | 282         | 0      | 7.9          |
| `/time-machine-backup-disk-full`          | 188         | 2      | 9.1          |
| `/free-command-on-mac`                    | 175         | 1      | 5.8          |
| `/clear-cargo-cache-mac`                  | 171         | 2      | 7.5          |
| `/keep-icloud-files-downloaded-mac`       | 162         | 0      | 9.8          |
| `/ncdu-on-mac`                            | 136         | 3      | 6.7          |
| `/purge-command-mac-memory`               | 113         | 0      | 7.3          |
| `/mac-log-files`                          | 100         | 0      | 7.1          |
| `/virtual-machine-disk-space-mac`         | 92          | 0      | 8.4          |
| `/apple-music-downloads-mac`              | 88          | 0      | 9.8          |
| `/containers-folder-mac`                  | 87          | 0      | 8.9          |
| `/expand-mac-storage-external-ssd`        | 81          | 0      | 10.6         |
| `/check-disk-space-mac-terminal`          | 76          | 0      | 9.2          |
| `/mac-folder-structure-explained`         | 65          | 0      | 9.9          |
| `/clean-homebrew-cache-mac`               | 61          | 0      | 11.2         |
| `/mac-recovery-partition`                 | 61          | 0      | 19.0         |
| `/list-disks-terminal-mac`                | 61          | 0      | 9.4          |
| `/time-machine-drive-size`                | 59          | 0      | 8.9          |
| `/icloud-drive-taking-up-space-on-mac`    | 57          | 0      | 22.2         |
| `/optimize-storage-mac`                   | 45          | 0      | 17.4         |
| `/show-library-folder-mac`                | 42          | 0      | 16.7         |
| `/documents-storage-on-mac`               | 42          | 0      | 8.3          |
| `/icloud-storage-full-but-not-mac`        | 35          | 0      | 10.4         |
| `/xcode-xip-file-mac`                     | 32          | 0      | 5.9          |
| `/delete-iphone-backups-on-mac`           | 30          | 0      | 11.8         |
| `/move-photos-library-to-external-drive`  | 30          | 0      | 11.7         |
| `/delete-immediately-skip-trash-mac`      | 23          | 0      | 7.9          |
| `/delete-files-on-mac`                    | 22          | 0      | 45.5         |
| `/recover-deleted-icloud-drive-files-mac` | 22          | 0      | 10.2         |
| `/uninstall-apps-on-mac`                  | 21          | 0      | 47.7         |
| `/mds-stores-high-cpu-mac`                | 19          | 0      | 15.1         |
| `/apfs-container-vs-volume`               | 16          | 1      | 8.4          |
| `/disk-utility-first-aid-mac`             | 15          | 0      | 22.3         |
| `/trash-wont-empty-mac`                   | 12          | 0      | 11.2         |
| `/find-node-modules-folders-mac`          | 11          | 0      | 8.5          |
| `/free-up-space-without-deleting-files`   | 10          | 0      | 6.9          |
| `/cloud-drive-taking-up-space-on-mac`     | 9           | 0      | 13.1         |
| `/recover-files-from-trash-mac`           | 9           | 0      | 42.7         |
| `/clear-docker-build-cache-mac`           | 9           | 0      | 13.0         |
| `/find-what-is-filling-disk-mac`          | 9           | 0      | 7.8          |
| `/clear-npm-cache-mac`                    | 8           | 0      | 7.4          |
| `/clear-yarn-pnpm-cache-mac`              | 7           | 0      | 9.6          |
| `/clear-pip-cache-mac`                    | 6           | 0      | 8.8          |
| `/other-volumes-in-container`             | 6           | 0      | 16.2         |
| `/free-up-space-on-mac`                   | 5           | 0      | 31.0         |
| `/clear-slack-cache-mac`                  | 4           | 0      | 20.0         |
| `/docker-raw-file-mac`                    | 3           | 0      | 6.0          |

Seventeen of these have under 20 impressions. They stay because removing a page Google chose to index throws away the only trust the site has.

### 2. Not indexed, 100 or more impressions (33)

These are the pages to link to from the indexed ones first.

| Page                                    | Impressions | Clicks | Avg position |
| --------------------------------------- | ----------- | ------ | ------------ |
| `/homebrew-list-installed-packages`     | 878         | 0      | 7.8          |
| `/steam-games-storage-mac`              | 635         | 2      | 7.0          |
| `/operation-not-permitted-terminal-mac` | 620         | 3      | 7.0          |
| `/what-is-system-data-on-mac`           | 412         | 1      | 18.5         |
| `/how-to-check-storage-on-mac`          | 311         | 0      | 36.6         |
| `/private-var-folders-mac`              | 278         | 2      | 7.8          |
| `/downloads-folder-missing-mac`         | 268         | 0      | 9.1          |
| `/photos-library-taking-up-space-mac`   | 263         | 4      | 8.6          |
| `/library-caches-folder-mac`            | 259         | 0      | 9.5          |
| `/delete-macos-installer-mac`           | 255         | 2      | 8.3          |
| `/uninstall-homebrew-mac`               | 212         | 1      | 10.0         |
| `/whatsapp-taking-up-space-on-mac`      | 209         | 2      | 5.2          |
| `/reinstall-command-line-tools-mac`     | 206         | 1      | 13.0         |
| `/logic-pro-sound-library-space`        | 189         | 2      | 7.1          |
| `/stop-mac-hidden-files-on-usb`         | 186         | 2      | 5.3          |
| `/uninstall-node-js-mac`                | 162         | 0      | 11.7         |
| `/ios-files-on-mac`                     | 161         | 1      | 8.8          |
| `/empty-trash-automatically-mac`        | 156         | 0      | 6.3          |
| `/mac-swap-memory`                      | 152         | 0      | 8.0          |
| `/uninstall-rosetta-2-mac`              | 152         | 2      | 6.5          |
| `/clear-downloads-folder-mac`           | 148         | 0      | 9.8          |
| `/mac-out-of-application-memory`        | 147         | 0      | 41.4         |
| `/mac-storage-full-after-macos-update`  | 146         | 0      | 7.9          |
| `/clear-lightroom-cache-mac`            | 143         | 3      | 8.2          |
| `/move-files-to-trash-terminal-mac`     | 140         | 1      | 8.2          |
| `/clear-davinci-resolve-cache-mac`      | 135         | 0      | 9.3          |
| `/apple-tv-downloads-mac`               | 129         | 2      | 7.6          |
| `/best-free-mac-cleaner`                | 126         | 1      | 47.0         |
| `/google-chrome-taking-up-space-mac`    | 116         | 0      | 9.1          |
| `/show-folder-sizes-finder-mac`         | 104         | 0      | 9.8          |
| `/icloud-drive-status-icons-mac`        | 103         | 0      | 11.0         |
| `/purgeable-space-on-mac`               | 101         | 0      | 11.5         |
| `/not-enough-space-to-update-macos`     | 100         | 2      | 7.7          |

### 3. Not indexed, needed by the site (16)

| Page                                      | Impressions | Clicks | Avg position | Why                                            |
| ----------------------------------------- | ----------- | ------ | ------------ | ---------------------------------------------- |
| `/clear-xcode-derived-data`               | 85          | 0      | 11.9         | Main page of its topic group                   |
| `/developer-storage-on-mac`               | 82          | 0      | 7.2          | Main page of its topic group                   |
| `/photoshop-scratch-disk-full-mac`        | 57          | 0      | 19.8         | Main page of its topic group                   |
| `/delete-docker-images-mac`               | 50          | 1      | 22.2         | Receives a merge                               |
| `/find-large-files-on-mac`                | 49          | 0      | 36.6         | Main page of its topic group                   |
| `/clean-conda-disk-space-mac`             | 49          | 0      | 7.1          | Receives a merge                               |
| `/disk-space-analyzer-mac`                | 45          | 1      | 35.8         | Product keyword page with real app screenshots |
| `/external-hard-drive-not-showing-up-mac` | 45          | 0      | 43.7         | Main page of its topic group                   |
| `/mail-taking-up-space-on-mac`            | 37          | 0      | 10.5         | Main page of its topic group                   |
| `/show-hidden-files-mac`                  | 24          | 1      | 31.3         | Main page of its topic group                   |
| `/clear-cache-on-mac`                     | 22          | 0      | 55.7         | Main page of its topic group                   |
| `/clear-system-data-on-mac`               | 12          | 0      | 30.0         | Main page of its topic group                   |
| `/clean-docker-disk-space-mac`            | 4           | 0      | 25.0         | Receives a merge                               |
| `/mac-running-slow-low-storage`           | 3           | 0      | 9.0          | Main page of its topic group                   |
| `/mac-storage-full`                       | 0           | 0      | n/a          | Main page of its topic group; Receives a merge |
| `/cleanmymac-alternative`                 | 0           | 0      | n/a          | Receives a merge                               |

`/mac-storage-full` has no impressions at all in six months although it is the main page of its group. It stays because two merges land on it, and it needs a rewrite before anything else.

### 4. Not indexed, borderline (14)

Kept under rule 4. This is the group to cut if you want a smaller site.

| Page                                             | Impressions | Clicks | Avg position |
| ------------------------------------------------ | ----------- | ------ | ------------ |
| `/icloud-remove-download-missing-mac`            | 94          | 1      | 5.9          |
| `/mac-storage-not-updating-after-deleting-files` | 92          | 0      | 8.0          |
| `/icloud-drive-stuck-uploading-mac`              | 91          | 0      | 10.0         |
| `/android-studio-disk-space-mac`                 | 88          | 1      | 7.4          |
| `/clear-jetbrains-cache-mac`                     | 86          | 0      | 9.5          |
| `/ds-store-files-mac`                            | 81          | 1      | 11.4         |
| `/relocated-items-folder-mac`                    | 81          | 2      | 11.0         |
| `/how-much-storage-mac`                          | 79          | 0      | 13.9         |
| `/remove-background-items-mac`                   | 74          | 0      | 6.5          |
| `/com-apple-bird-taking-space`                   | 70          | 4      | 7.2          |
| `/clear-premiere-pro-media-cache-mac`            | 68          | 1      | 9.1          |
| `/mac-storage-calculating`                       | 59          | 0      | 7.1          |
| `/time-machine-snapshots`                        | 47          | 2      | 7.4          |
| `/clear-cocoapods-cache-mac`                     | 32          | 2      | 5.5          |

### 5. New (1)

`/clean-mac-before-selling` went live November 30, one of the five agency drafts. One day is too early to judge.

## Merge (16)

Unchanged from `2026-12-01-merge-and-keyword-plan.md`.

| Page                                   | Impressions | Clicks | Avg position | Into                                  |
| -------------------------------------- | ----------- | ------ | ------------ | ------------------------------------- |
| `/docker-dangling-vs-unused-images`    | 72          | 3      | 7.4          | `/delete-docker-images-mac`           |
| `/remove-docker-volumes-mac`           | 47          | 0      | 28.6         | `/clean-docker-disk-space-mac`        |
| `/delete-old-time-machine-backups`     | 29          | 1      | 15.6         | `/time-machine-backup-disk-full`      |
| `/docker-image-in-use-conflict`        | 23          | 0      | 16.3         | `/delete-docker-images-mac`           |
| `/docker-overlay2-on-mac`              | 22          | 0      | 10.6         | `/docker-raw-file-mac`                |
| `/pip-no-cache-dir`                    | 21          | 0      | 9.1          | `/clear-pip-cache-mac`                |
| `/other-storage-on-mac`                | 17          | 0      | 52.5         | `/what-is-system-data-on-mac`         |
| `/photos-optimize-storage-not-working` | 17          | 0      | 13.5         | `/photos-library-taking-up-space-mac` |
| `/remove-docker-containers-mac`        | 16          | 0      | 7.9          | `/clean-docker-disk-space-mac`        |
| `/macos-storage-category-size`         | 10          | 0      | 11.5         | `/how-to-check-storage-on-mac`        |
| `/mac-storage-glossary`                | 6           | 0      | 8.8          | `/what-is-system-data-on-mac`         |
| `/disk-utility-mac`                    | 6           | 0      | 52.5         | `/disk-utility-first-aid-mac`         |
| `/disk-almost-full-notification-mac`   | 6           | 0      | 8.3          | `/mac-storage-full`                   |
| `/uninstall-anaconda-mac`              | 2           | 0      | 71.0         | `/clean-conda-disk-space-mac`         |
| `/how-much-free-space-to-keep-mac`     | 1           | 0      | 10.0         | `/mac-storage-full`                   |
| `/cleardisk-vs-cleanmymac`             | 0           | 0      | n/a          | `/cleanmymac-alternative`             |

## Hold (11)

Published November 13 to 21 and never shown in search. Most are probably the 13 URLs Search Console lists as "Discovered - currently not indexed", which means Google has not fetched them yet. I did not check that list page by page.

- `/install-homebrew-mac` (2026-11-13)
- `/daisydisk-alternative` (2026-11-13)
- `/brew-uninstall-package` (2026-11-17)
- `/apple-intelligence-storage-mac` (2026-11-17)
- `/find-intel-apps-on-mac` (2026-11-17)
- `/omnidisksweeper-alternative` (2026-11-19)
- `/reindex-spotlight-mac` (2026-11-19)
- `/windowserver-high-cpu-mac` (2026-11-19)
- `/clear-outlook-cache-mac` (2026-11-19)
- `/mac-processes-explained` (2026-11-21)
- `/dasd-high-cpu-memory-mac` (2026-11-21)

Proposal: take them offline and let them return one a week after the four scheduled guides, each with a first-hand measurement or screenshot added first. The release gate that already holds the scheduled guides can do this without new code. That queue would run to mid-March 2027.

## Remove (26)

| Page                                          | Impressions | Clicks | Avg position |
| --------------------------------------------- | ----------- | ------ | ------------ |
| `/change-screenshot-location-mac`             | 77          | 0      | 30.4         |
| `/ollama-models-location-mac`                 | 47          | 0      | 7.6          |
| `/messages-taking-up-space-on-mac`            | 46          | 0      | 8.2          |
| `/chrome-on-device-ai-model-mac`              | 41          | 0      | 6.9          |
| `/sleepimage-file-mac`                        | 39          | 0      | 7.5          |
| `/garageband-sound-library-mac`               | 38          | 0      | 9.3          |
| `/remove-language-files-mac`                  | 38          | 0      | 10.6         |
| `/podcasts-taking-up-space-mac`               | 36          | 1      | 8.1          |
| `/icloud-desktop-documents-files-missing-mac` | 31          | 0      | 9.9          |
| `/mac-slow-after-macos-update`                | 27          | 1      | 8.6          |
| `/remove-boot-camp-partition`                 | 20          | 0      | 11.4         |
| `/eject-external-drive-mac`                   | 19          | 0      | 24.3         |
| `/telegram-taking-up-space-on-mac`            | 18          | 0      | 6.1          |
| `/mac-wont-start-disk-full`                   | 17          | 0      | 41.5         |
| `/find-duplicate-files-mac`                   | 16          | 0      | 14.5         |
| `/clear-gradle-cache-mac`                     | 15          | 0      | 11.5         |
| `/adobe-creative-cloud-space-mac`             | 12          | 0      | 16.5         |
| `/remove-unused-ios-simulators`               | 10          | 0      | 9.3          |
| `/delete-built-in-apps-mac`                   | 10          | 0      | 8.5          |
| `/final-cut-pro-storage-full`                 | 7           | 0      | 7.1          |
| `/archive-icloud-drive-to-mac`                | 3           | 0      | 9.0          |
| `/clear-browser-cache-mac`                    | 2           | 0      | 35.0         |
| `/format-external-hard-drive-mac`             | 0           | 0      | n/a          |
| `/imovie-library-taking-up-space`             | 0           | 0      | n/a          |
| `/clear-spotify-cache-mac`                    | 0           | 0      | n/a          |
| `/clear-teams-cache-mac`                      | 0           | 0      | n/a          |

## How the removal would be done

1. All merges, holds and removals go out in one deploy. Removing pages at once is not a risk the way publishing 100 at once was.
2. Removed URLs return 410. They are not redirected to the homepage or a loosely related page.
3. Every internal link to a removed, held or merged page is repointed or dropped, including topic groups, related-guide lists, FAQ pages and the sitemap.
4. The guide text stays in git history, so a page can return if a search query appears for it.
5. The two scheduled guides that overlap existing pages (`/free-up-ram-on-mac`, `/is-cleanmymac-safe`) stay scheduled but should be reviewed before their dates.

## After the cut

- Link from the 47 indexed guides to the 33 pages in group 2, two or three links per indexed page, where the topic fits.
- Continue the keyword plan: two edits a week on indexed pages, from queries Google already showed.
- At most one new or returning guide a week.
- Links from sites you do not own remain the missing piece. Nothing in this list replaces them.

## Log

- **December 1, applied as written.** 16 guides merged (301), 11 held (404), 26 removed (410). The lists live in `lib/guides-retired.ts`; the guide text stays in its source file, so a page returns by deleting its line there.
- Merges copy selected sections and questions into the target instead of the whole page. Twelve target pages changed and carry `updated: 2026-12-01`. No other page's date moved; the date guard now ignores link lists so repointed links do not count as an edit.
- Links to retired pages were repointed or dropped everywhere: topic groups, related lists, section links, FAQ answers, one blog post, the pricing page, the iCloud Doctor page and `llms.txt`. The Disks topic group now leads with `/disk-utility-first-aid-mac`.
- Held guides are not on a timer. Each needs a first-hand measurement or screenshot before its line is removed, at most one a week.
- Not done yet: links from indexed pages to the group 2 pages, and the rewrite of `/mac-storage-full`.
