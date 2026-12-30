# Phase 3 launch kit

**Sections 1 to 4 and 6 are replaced by [the December 30 drafts](2026-12-30-post-drafts.md).**

Prepared November 29, 2026, for Anil to post or send. Nothing here has been posted or sent. Every claim below is on the live site or in the app source as of that date; re-check versions and the price before posting.

Use the qualified name **ClearDisk by TechMarbles** wherever a listing has a name field, because other apps are also called ClearDisk. Link to `https://cleardisk.app/about#which-cleardisk` if anyone confuses them.

## 1. Show HN (iCloud Doctor)

**Status, November 29:** submission refused. Hacker News is restricting Show HN posts from new accounts ("take some time to get to know the community"). Do not resubmit without the Show HN prefix to get around it. Use the account normally for a few weeks, then try again.

Post from your own account, on a weekday morning US time, and stay in the thread for the first few hours. Hacker News rules: no asking for upvotes, and the title must start with "Show HN:".

**Title**

Show HN: iCloud Doctor – see what iCloud Drive is actually doing on your Mac

**URL**

https://cleardisk.app/icloud-doctor

**First comment**

I make ClearDisk, a Mac disk scanner. iCloud Doctor is a part of it I built because "iCloud Drive is stuck" was the support question I could never answer from the outside.

It runs a dedicated scan of iCloud Drive and shows what macOS reports for each item: cloud-only, downloaded, waiting, or in error, plus how much local space the downloaded copies take compared with their logical size. An item is only called "potentially stuck" after repeated comparable pending observations, and the app says that is evidence to investigate, not proof.

What it does not do: it cannot fix Apple's sync, it does not reduce your iCloud quota, and anything it cannot read stays marked Unknown instead of being guessed.

Scanning and diagnostics are free. Actions (requesting a download, removing a local copy while keeping the cloud original, making a verified archive) need the $10 one-time license. Results stay on the Mac. Requires macOS 15 or later, Apple silicon or Intel.

I would like to hear where the reported states disagree with what you see in Finder.

## 2. Product Hunt

**Name:** ClearDisk by TechMarbles

**Tagline (60 characters max):** See what fills your Mac and what iCloud Drive is doing

**Description (260 characters max):** A Mac disk scanner that explains System Data, finds large files and developer junk, and diagnoses iCloud Drive sync states. Scans are free and stay on your Mac. A $10 one-time license adds Trash-first cleanup. No subscription.

**Topics:** Mac, Productivity, Developer Tools

**Maker comment**

Hi, I'm Anil. ClearDisk started as a way to answer one question: what is in System Data? It now also has Why Slow (CPU, memory pressure and the heaviest apps) and iCloud Doctor.

Three things I held to: scanning is free and unlimited, nothing about your files leaves the Mac, and removal goes to the Trash first with a separate, explicit step for permanent deletion. A size alone does not make a file safe to delete, and the app says so.

Gallery: use the real captures in `public/guides/` (Treemap, Large Files, Dev Junk, removal review). They show generated sample files only.

## 3a. MacRumors developer thread

**Status, November 29:** not posted. The new account (anilgautam1180) is awaiting administrator approval; MacRumors emails when that is decided.

MacRumors' Guidelines for Software Developers allow one thread per app in Mac Apps, with the app's name in the title and the developer and company named in the first post. The profile must say you are a software developer and carry the website; yours already does.

**Forum:** Mac Apps and Mac App Store

**Title:** ClearDisk – Mac disk scanner with iCloud Doctor (developer thread)

**Body**

I'm Anil Gautam, the developer of ClearDisk at TechMarbles Web Solutions (https://cleardisk.app). This is the thread for the app; I'll post updates here instead of starting new ones.

ClearDisk scans a Mac's disk and shows what is using the space: a treemap, a large-file list, a System Data breakdown and a view for developer junk such as node_modules. The newest part, iCloud Doctor, lists what macOS reports for each iCloud Drive item (cloud-only, downloaded, waiting, error) and how much local space downloaded copies use.

Scanning and diagnostics are free. A $10 one-time license adds cleanup, which moves files to the Trash first. It needs macOS 15 or later and runs on Apple silicon and Intel. Scan results stay on the Mac.

What it does not do: it cannot repair Apple's iCloud sync, it will not shrink your iCloud quota, and it has no malware scanner or updater.

If something it reports does not match what Finder or Storage settings shows on your Mac, tell me the macOS version and what you saw.

## 3b. r/macapps post

Check each community's self-promotion rule first; r/macapps requires disclosing that you are the developer.

**Title:** I built a free way to see what iCloud Drive is doing on a Mac (developer here)

**Body**

Developer of ClearDisk here. The newest part, iCloud Doctor, lists what macOS reports for each iCloud Drive item (cloud-only, downloaded, waiting, error) and how much local space downloaded copies use. Viewing is free. It cannot repair Apple's sync and it will not shrink your iCloud quota; it shows you which files to look at.

https://cleardisk.app/icloud-doctor

If a state it shows does not match Finder on your Mac, I would like to know the macOS version and what you saw.

## 4. Directory listings

Submit by hand; most need an account and some review manually. Use the same text everywhere.

- **Name:** ClearDisk by TechMarbles
- **One line:** Mac disk scanner and cleaner that explains System Data, with free scans and a $10 one-time cleanup license.
- **Category:** Utilities / Disk management
- **Platform:** macOS 15 or later, Apple silicon and Intel
- **Price:** Free to scan; $10 once for cleanup and guided actions, up to three Macs
- **Website:** https://cleardisk.app
- **Download:** https://cleardisk.app/download

Where to list: AlternativeTo (as an alternative to CleanMyMac, DaisyDisk and OmniDiskSweeper), MacUpdate, Softpedia Mac, and SaaSHub.

## 5. Wikidata (Q141806146)

The item exists and already points at cleardisk.app. It is now linked from the site's schema. To strengthen it, add these statements while signed in to Wikidata, each with cleardisk.app/about as the reference URL:

- developer (P178): TechMarbles Web Solutions Pvt. Ltd. (create the item if it does not exist)
- software version identifier (P348): 2.2.1
- operating system (P306): macOS (already present)
- Add the alias "ClearDisk by TechMarbles"

## 6. Pitch to editors of alternative lists

Send only to pages that already list Mac disk analyzers or cleaners and name a contact. One email each, no follow-up more than once.

**Subject:** ClearDisk for your [page title] list

Hi [name],

Your list of [CleanMyMac alternatives / disk analyzers] at [URL] does not include ClearDisk yet, and it may fit. It is a Mac disk scanner that breaks down System Data, with a treemap, a large-file list and a developer-junk view. Scanning is free and unlimited; cleanup is a $10 one-time license, Trash-first.

Two things worth checking before you decide: it needs macOS 15 or later, and it has fewer extras than a suite like CleanMyMac (no malware scanner, no updater).

Download: https://cleardisk.app/download. I can send a license for testing if that helps.

Anil Gautam
ClearDisk, hello@cleardisk.app

## 7. Pitch to developer newsletters

For newsletters that link to how-to articles (iOS Dev Weekly, Node Weekly, macOS-focused ones). Offer one guide, not the site.

**Subject:** A measured guide to Xcode DerivedData and simulator storage

Hi [name],

I wrote a guide on where Xcode's disk use goes and what is safe to clear: https://cleardisk.app/clear-xcode-derived-data. It uses Apple's own commands, says what each removal costs you in rebuild time, and works without installing anything.

I make ClearDisk, a Mac disk scanner, so I have an interest; the guide does not require it. If it suits a links section, it is yours to use.

Anil Gautam
