# Posts and listings for approval

Drafted December 30, 2026, for Anil. **Nothing here has been posted or sent.** This replaces sections 1 to 4 and 6 of the [November launch kit](2026-11-29-phase3-launch-kit.md).

Facts used: ClearDisk 2.2.1, macOS 15 or later, Apple silicon and Intel, free scans, $10 one-time license for up to three Macs. Checked against the live site and update feed on December 30.

## Order

Do one or two a week. The same text everywhere on one day looks like spam.

| # | Where | Can it go now? |
|---|---|---|
| 1 | AlternativeTo | Yes, once you have a verified account |
| 2 | MacUpdate | Yes, once you have an account |
| 3 | MacRumors | Only if your account was approved. It was waiting on November 29 |
| 4 | List editors (email) | Yes, after you pick the recipients |
| 5 | Product Hunt | New accounts may need to wait for posting access |
| 6 | r/macapps | Read the current rules first |
| 7 | Show HN | Not yet. Refused on November 29 because the account was new |

Many of these sites mark links "nofollow", so they may pass little or no ranking value. They can still bring visitors and mentions of the name. Never ask for upvotes, never pay for links, and never use a second account.

## 1. AlternativeTo

Rules read December 30 ([FAQ](https://alternativeto.net/faq/)): verified email needed; no links, emails or phone numbers in the description; no tracking tags on the website address.

First search for an existing "ClearDisk" entry. The November audit noted one may exist, and other apps share the name. Claim or correct yours; do not create a duplicate.

- **Name:** ClearDisk
- **Official website:** https://cleardisk.app
- **Platform:** Mac
- **License:** Freemium. If they object because cleanup is paid, accept "Commercial".
- **Tags:** disk-space-analyzer, disk-cleanup, treemap, icloud, developer-tools
- **Alternative to:** DaisyDisk, OmniDiskSweeper, GrandPerspective, CleanMyMac
- **Icon:** `public/press/cleardisk-app-icon.png`
- **Screenshots:** `cleardisk-treemap.jpg`, `cleardisk-large-files.jpg`, `cleardisk-dev-junk.jpg` from `public/guides/`

**Description**

> ClearDisk scans a Mac and shows what is using the disk. It has a treemap, a large-file list, a breakdown of System Data, and a view for developer files such as node_modules and Xcode build data.
>
> It also shows the state of files in iCloud Drive, and which apps are using the most memory and CPU.
>
> Scanning is free with no time limit. Removing files from inside the app needs a one-time license. Removed files go to the Trash first. Scan results stay on the Mac.
>
> It does not include a malware scanner or an app updater. Made by TechMarbles Web Solutions. Needs macOS 15 or later.

## 2. MacUpdate

Rules read December 30 ([submission page](https://www.macupdate.com/help/submit-app)): full app name with no subtitle, version or promotion; no app name in the short description; no pricing or promotional text in the description.

- **App name:** ClearDisk
- **Download URL:** https://cleardisk.app/ClearDisk.dmg
- **Product page:** https://cleardisk.app
- **Price:** 10 USD. The form has no documented way to show a free tier.
- **System requirements:** macOS 15 or later, Apple silicon or Intel

**Short description**

> Shows what is using space on your Mac.

**Description**

> ClearDisk scans a disk or a single folder and shows the results as a treemap, a folder list and a large-file list.
>
> - System Data: groups the files behind the number in Storage settings
> - Developer files: finds node_modules, Xcode build data and package caches
> - iCloud Doctor: lists whether iCloud Drive items are downloaded, cloud-only, waiting or in error
> - Why Slow: shows CPU load, memory pressure and the apps using the most
>
> Files are reviewed before removal and go to the Trash first. Scan results stay on the Mac. Without a license, scanning and diagnostics work and removal is locked.

**Version changes (2.2.1)**

> - Disk scan, Why Slow and Permissions stay visible above the scrolling sidebar
> - New status bar with disk space, CPU load and memory pressure
> - Optional menu-bar icon with live readings and running apps
> - Permissions explains disk access and offers a single-folder scan
> - Back returns to the previous view without losing scan results

## 3. MacRumors

Forum: Mac Apps and Mac App Store. Their developer guidelines allow one thread per app and ask you to identify yourself. I could not open the [guidelines page](https://macrumors.zendesk.com/hc/en-us/articles/201294426) on December 30, so read it before posting. Members warn that a new account whose first post is a link looks like advertising, so answer a few questions in the forum first, without links.

**Title:** ClearDisk: disk space scanner for macOS 15 and later (developer thread)

> Hi, I'm Anil Gautam. I make ClearDisk at TechMarbles Web Solutions. I'll keep updates in this one thread.
>
> It scans your disk and shows what is taking the space: a treemap, a large-file list, a breakdown of System Data, and developer files such as node_modules. It can also list what macOS reports for each iCloud Drive item, which helps when a file sits at "waiting".
>
> Scanning is free and has no time limit. Removing files inside the app costs $10 once, for up to three Macs. You can also just use the scan and delete things in Finder yourself.
>
> What it won't do: repair iCloud sync, reduce your iCloud quota, scan for malware or update your other apps.
>
> There is at least one other app called ClearDisk. Mine is at https://cleardisk.app.
>
> If a number doesn't match what Finder or Storage settings shows you, please tell me your macOS version and both figures. Those reports are the most useful to me.

## 4. Email to list editors

Send only to someone whose page already compares Mac disk analyzers and who has a public contact address. Read the page first and fill in the brackets truthfully. One email, at most one follow-up. Tell me which people you want and I will check their pages and fill these in.

**Subject:** A disk analyzer for your [page title]

> Hi [name],
>
> I read your [page title]. You mention [a specific point from the page].
>
> I make ClearDisk, a Mac disk scanner that might suit the list. The part I'd point to is System Data: it groups the files behind that number and shows their paths. Scanning is free with no time limit. Removing files in the app costs $10 once.
>
> Two limits to know about: it needs macOS 15 or later, and it has no malware scanner or updater, so it isn't a full replacement for CleanMyMac.
>
> It's at https://cleardisk.app/download. If you'd like to test removal, I can send you a license. No conditions, and no problem if it isn't a fit.
>
> Anil Gautam
> hello@cleardisk.app

## 5. Product Hunt

Must come from a personal account, not a company one ([help page](https://help.producthunt.com/en/articles/479557-how-to-post-a-product)). You get one good launch, so pick a day when you can reply for several hours. I did not confirm the current length limits; both lines fit the limits noted in November (60 and 260).

- **Name:** ClearDisk
- **Tagline:** See what's really filling your Mac's disk
- **Link:** https://cleardisk.app
- **Topics:** Mac, Productivity, Developer Tools
- **Gallery:** `cleardisk-treemap.jpg` first, then large files, Dev Junk and the removal review

**Description**

> Scan your Mac and see what is using the space, including the files behind System Data, big videos and developer leftovers. Scans are free and stay on your Mac. A $10 one-time license lets you remove files in the app, Trash first. No subscription.

**First comment**

> Hi, I'm Anil. I started ClearDisk because Storage settings told me System Data was huge and gave me no way to see what was in it.
>
> While testing a guide this week I filled a small sample disk and moved a 600 MiB file to the Trash. Free space didn't change until I emptied it. Then I duplicated a 700 MiB video and that used almost no space, because macOS shares the data between copies. Small things like that are why "just delete stuff" often doesn't work, and why the app shows you files before it offers to remove any.
>
> The scan is free with no time limit. I'd like to know what it finds on your Mac that you didn't expect, and anything it labels badly.

## 6. r/macapps

I could not open Reddit from here. In September the moderators described a trial scheme with extra requirements for developers, which may have changed. Read the sidebar and pinned posts first. **Do not post in r/MacOS:** its September 2025 rule limits self-promotion to Mac App Store apps, and ClearDisk is not one.

**Title:** I make ClearDisk, a disk scanner that shows what's inside System Data (free scan, $10 once to clean)

> Developer here.
>
> **Problem:** Storage settings gives you one number for System Data and no list of files.
>
> **What it does:** scans the disk and shows the folders and files behind that number, plus a treemap, large files and developer leftovers.
>
> **Compared with others:** DaisyDisk and GrandPerspective are also good at showing where space goes. ClearDisk adds the System Data grouping and an iCloud Drive status view. CleanMyMac does more overall, including malware scanning, which mine doesn't have.
>
> **Price:** scanning is free. Removing files in the app is $10 once for three Macs. No subscription.
>
> **Privacy:** scan results stay on your Mac. The app goes online for license activation and update checks.
>
> Needs macOS 15 or later: https://cleardisk.app
>
> I'd like to hear about anything it labels wrongly.

## 7. Show HN (hold)

Hacker News refused the November submission because the account was new. Do not get around that by dropping "Show HN". Take part in other threads for a few weeks, then try once. Their [rules](https://news.ycombinator.com/showhn.html) want something people can run, not a landing page or a feature release, so this version presents the app, not iCloud Doctor alone.

- **Title:** Show HN: ClearDisk – See which files make up System Data on a Mac
- **URL:** https://cleardisk.app/download

> I make this. macOS reports System Data as one number, often a large one, without listing what is in it. ClearDisk scans the disk and splits them into explained groups, with paths and allocated sizes.
>
> Two things made the numbers harder than I expected. APFS clones share blocks, so two 700 MiB copies can take the space of one, and any tool that adds up file sizes can overstate what you would get back. ClearDisk counts hard links once, but it does not detect clones yet. The app also cannot read some protected files, so it shows how many items it skipped and calls the result partial.
>
> No account is needed and the scan is free. Removing files from the app needs a $10 license, but the paths are shown, so you can use Finder or rm instead. It is closed source. Scan results are not uploaded; the app contacts my server for activation and updates.
>
> I'd like to hear about cases where its totals disagree with du or Storage settings.

## Before anything goes out

- Post from your own accounts, in your own words where you can. Change anything that doesn't sound like you.
- In 5 and 7, the lines about why you built it and what was hard are my wording. **Correct them if they aren't true.** The sample-disk test in 5 was run by Claude on your Mac on December 30, so change "I filled" to "we filled" or repeat the test yourself.
- Log each post here: date, link, and whether it was accepted.
