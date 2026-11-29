import type { Guide } from './guides.ts';

const storageSettings = {
  label: 'Apple: change Storage settings on Mac',
  url: 'https://support.apple.com/en-us/guide/mac-help/mchl3d437fbc/mac',
};
const fileSystemBasics = {
  label: 'Apple Developer: File System Basics',
  url: 'https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html',
};
const libraryDetails = {
  label: 'Apple Developer: macOS Library directory details',
  url: 'https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/MacOSXDirectories/MacOSXDirectories.html',
};
const readOnlyVolume = {
  label: 'Apple: about the read-only system volume',
  url: 'https://support.apple.com/en-us/101400',
};
const signedVolume = {
  label: 'Apple Platform Security: signed system volume',
  url: 'https://support.apple.com/guide/security/signed-system-volume-security-secd698747c9/web',
};
const apfsRole = {
  label: 'Apple Platform Security: role of Apple File System',
  url: 'https://support.apple.com/guide/security/role-of-apple-file-system-seca6147599e/web',
};
const safeMode = {
  label: 'Apple: start up your Mac in safe mode',
  url: 'https://support.apple.com/en-us/116946',
};

export const systemFolderGuides: Guide[] = [
  {
    slug: 'other-storage-on-mac',
    title: 'What Is “Other” Storage on Mac & How to Clear It Safely',
    h1: 'What is “Other” storage on Mac?',
    description:
      'What is “Other” storage on Mac (macOS Big Sur, Catalina & Monterey)? Why newer macOS calls it System Data, and how to clear caches and ~/Library safely.',
    summary:
      '“Other” storage on Mac is the catch-all category on macOS Big Sur, Catalina, and earlier for caches, logs, app support files, and virtual machine data—renamed to System Data starting in macOS Monterey. Clear it safely by inspecting ~/Library/Caches, Application Support, and large Downloads rather than running admin cleanup scripts.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'other-became-system-data',
        title: 'Other became System Data',
        paragraphs: [
          'Apple’s storage guide for macOS Big Sur defines Other as files that don’t fall into the other categories, primarily files and data used by the system such as log files, caches, VM files and other runtime resources, plus temporary files, fonts, app support files and plug-ins. The Monterey edition of the same guide gives the same definition under a new name, System Data. Apple’s current free-up-storage article still calls it “System Data (or Other).”',
          'So a question about “Other storage” and a question about System Data are the same question. The advice in the System Data guides applies to both, and the difference you see is mostly the label on the bar. One detail did change: on Big Sur and earlier, a separate System category held macOS itself, and Apple’s guide for those versions says it also included Time Machine local snapshots. Newer versions call that category macOS.',
        ],
      },
      {
        id: 'check-your-label',
        figure: {
          src: '/guides/macos-storage-settings.jpg',
          alt: 'macOS 27 Storage settings showing the Macintosh HD usage bar, three Recommendations and category rows for Applications, Developer, Documents and iCloud Drive',
          width: 1010,
          height: 1250,
          caption:
            'Storage settings on our test Mac running macOS 27.0.1, captured November 29, 2026. The usage bar, the Recommendations and the category rows with their information buttons are all on this one screen.',
        },
        title: '1. Check which label your Mac uses',
        paragraphs: [
          'On macOS Ventura or later, open System Settings → General → Storage. On earlier versions, choose Apple menu → About This Mac, click Storage, then click Manage to open the Storage Management window. If the bar shows Other, you are on Big Sur or earlier; if it shows System Data, you are on a later release.',
          'Wait for every category to finish calculating before you judge the numbers. Apple’s guide for these older releases notes that values are refined as each category is calculated, so a first look can overstate Other while the rest of the bar is still being counted. Apple also says you can’t manage the contents of this category from that window: there is no list to open and nothing to select.',
        ],
      },
      {
        id: 'use-the-sidebar-first',
        title: '2. On Big Sur or earlier, clear the listed categories first',
        paragraphs: [
          'The Storage Management sidebar lists Applications, Documents, iOS Files, Trash and others. Those categories list files individually, and Apple’s guide lets you select an item and click Delete. Removing an old device backup or a forgotten large download there frees space directly, and it is easier to judge than anything hidden in Other.',
          'Apple’s older guide also notes that when space is needed, macOS clears caches and logs that are safe to delete, including interrupted downloads and staged updates. That is one reason the Other figure moves on its own. It is not a reason to delete files by hand to force the number down.',
        ],
      },
      {
        id: 'find-what-it-is-made-of',
        title: '3. Find the folders that make up Other',
        paragraphs: [
          'Other is made of the same things as System Data: your user Library with its Caches, Application Support and Containers folders, developer tools, virtual machines, hidden package caches and files macOS manages. Size the Library from Terminal with the read-only command below; the largest entries at the bottom are where to start. The Library and Terminal guides explain what each folder holds.',
          'ClearDisk requires macOS 15 or later, so on a Mac that still shows Other you will be working with Finder, Terminal and Storage Management. The method is the same: identify the owner of the largest folder, use that app’s own settings where it has them, and move only what you understand to the Trash.',
        ],
        code: ['du -sh ~/Library/* 2>/dev/null | sort -h | tail -10'],
      },
      {
        id: 'what-not-to-do',
        title: 'What not to do',
        paragraphs: [
          'Don’t run scripts that promise to “delete Other storage” with administrator rights, and don’t empty the Library, /private/var or a folder named System. Those commands remove app data and system files along with caches, and they can leave apps or macOS unable to start. A large category is a prompt to investigate, not a single thing to erase.',
          'If the disk is so full that the Mac can’t save files or install updates, start with the storage-full guide, which puts the quickest safe wins first. Then return to the System Data guides for the slower work of finding which app keeps producing the files.',
        ],
      },
    ],
    questions: [
      {
        q: 'What is the difference between Other storage and System Data on a Mac?',
        a: "They're the same thing under different names. Apple's Big Sur storage guide defined Other as files like caches, logs, VM files and app support data that don't fit other categories, and later versions renamed that category System Data with the same definition.",
      },
      {
        q: 'Why does the Other or System Data category look huge right after I check it?',
        a: 'Values are refined as each category finishes calculating, so a first look can overstate Other while the rest of the bar is still being counted. Wait for every category to finish before trusting the numbers you see.',
      },
      {
        q: "Can I click on Other storage to see what's inside it and delete files?",
        a: "No. Apple's Storage window doesn't let you manage the contents of this category, since there is no list to open or select from. You have to look at the folders that make it up, mainly your user Library, separately in Finder or Terminal.",
      },
      {
        q: 'Should I run a script that promises to delete Other storage with admin rights?',
        a: 'No. Those scripts can remove app data and system files along with caches, and can leave apps or macOS unable to start. A large Other or System Data figure is a prompt to investigate which folders are large, not something to erase with one command.',
      },
    ],
    related: [
      'what-is-system-data-on-mac',
      'clear-system-data-on-mac',
      'clear-cache-on-mac',
      'show-library-folder-mac',
    ],
    sources: [
      {
        label: 'Apple: see used and available storage (macOS Big Sur)',
        url: 'https://support.apple.com/guide/system-information/see-available-storage-space-syspf9b375b9/11.0/mac/11.0',
      },
      {
        label: 'Apple: optimize storage space (macOS Monterey and earlier)',
        url: 'https://support.apple.com/guide/system-information/optimize-storage-space-sysp4ee93ca4/11.0/mac/12.0',
      },
      {
        label: 'Apple: free up storage space on Mac',
        url: 'https://support.apple.com/en-us/102624',
      },
    ],
  },
  {
    slug: 'ios-files-on-mac',
    title: 'What Are iOS Files on Mac Storage & How to Delete Them',
    h1: 'What are iOS Files on Mac, and what is safe to delete?',
    description:
      'What are iOS Files on Mac Storage? Review iPhone and iPad backups in ~/Library/Application Support/MobileSync/Backup and delete old IPSW update files.',
    summary:
      'iOS Files on Mac Storage counts local iPhone and iPad backups in ~/Library/Application Support/MobileSync/Backup plus downloaded iOS/iPadOS firmware (.ipsw) update files. Open System Settings → General → Storage → iOS Files to delete leftover firmware updates immediately and remove old device backups you no longer need.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'what-it-counts',
        title: 'What the category counts',
        paragraphs: [
          'Apple’s Storage settings guide describes iOS Files in five words: it contains iOS backups and firmware. Backups are the local copies Finder, or iTunes on older macOS, makes when you back up an iPhone or iPad to the Mac. Apple documents their location as ~/Library/Application Support/MobileSync/Backup. Firmware is the device software file your Mac downloads to update or restore a connected device.',
          'Both can be large. A backup’s size depends on how much data the device holds that isn’t already kept in iCloud, so a well-used phone can produce a large one. Several devices, or several years of devices, multiply that. The category is useful precisely because none of these files sit in folders you would normally open.',
        ],
      },
      {
        id: 'open-ios-files',
        title: '1. Open iOS Files in Storage settings',
        paragraphs: [
          'On macOS Ventura or later, open System Settings → General → Storage and click the information button next to iOS Files. The list shows each item with its size and date. Apple’s general instruction for these categories is to select an unneeded file and click Delete, or click Show in Finder to see where it lives.',
          'On macOS Monterey or earlier, choose Apple menu → About This Mac → Storage → Manage and select iOS Files in the sidebar. Apple’s guide for those versions says backup and firmware files are listed individually there, with the same select-and-Delete action. Read any confirmation before you click, because a deletion from this list may not pass through the Trash.',
        ],
      },
      {
        id: 'decide-about-backups',
        title: '2. Decide which backups to keep',
        paragraphs: [
          'A backup can be the only copy of messages, health data or photos from a device you no longer have. Before deleting one, identify the device and the date, and make sure the restore point you want to keep is still in the list. If you use encrypted backups, check that you still know the password; without it the backup can’t be restored.',
          'The dedicated backup guide walks through Finder’s Manage Backups list, which names each backup by device and time and is the safest place to remove one. Don’t open the Backup folder and delete subfolders or files inside a backup: a partial backup is not a smaller backup, it is one you can no longer rely on.',
        ],
      },
      {
        id: 'remove-software-files',
        title: '3. Remove leftover device software',
        paragraphs: [
          'Firmware files are only needed while your Mac updates or restores a device. Once the device runs that version, the file is a leftover, and your Mac downloads current software again the next time it needs to restore or update a device. If iOS Files lists a software file, it is usually the easiest space to recover in this category.',
          'Apple doesn’t document a folder for these files on current macOS, so use the iOS Files list rather than hunting for a path. Macs that synced with iTunes kept them in ~/Library/iTunes/iPhone Software Updates; if Finder’s Go → Go to Folder finds that folder on your Mac, check its size and move old software files to the Trash. If the folder doesn’t exist, there is nothing to clean there.',
        ],
      },
      {
        id: 'check-the-result',
        title: '4. Check the result',
        paragraphs: [
          'Reopen Storage settings after a minute and compare Available, not just the iOS Files bar. If you moved files to the Trash, the space returns only after you empty it. If the number hasn’t changed, the storage-not-updating guide covers the usual reasons.',
          'ClearDisk’s scan lists iPhone and iPad backups in its System Data view with a Review label, alongside their paths and sizes. The label means “decide for yourself”: use it to see how much each backup occupies, then keep or remove them through Finder with the device and date in front of you.',
        ],
      },
    ],
    questions: [
      {
        q: 'What exactly does the iOS Files storage category contain?',
        a: 'Apple describes it in five words: iOS backups and firmware. Backups are local copies Finder makes when you back up an iPhone or iPad, and firmware is the device software file your Mac downloads to update or restore a connected device.',
      },
      {
        q: 'Is it safe to delete an iPhone backup listed under iOS Files?',
        a: "Only if you're sure you don't need it. A backup can be the only copy of messages, health data or photos from a device you no longer have, so identify the device and date first, and if it's encrypted make sure you still know the password.",
      },
      {
        q: 'Do I need to keep firmware files listed under iOS Files?',
        a: 'No, not once your device is running that software version. Firmware is only needed while your Mac updates or restores a device, and your Mac downloads current software again next time it needs to, so a leftover firmware file is usually easy space to recover.',
      },
      {
        q: "I deleted files from iOS Files but my available storage didn't change. Why?",
        a: 'If you moved files to the Trash, the space only returns after you empty it, so check that first. Reopen Storage settings after a minute and compare the Available figure, not just the iOS Files bar, since it can take time to update.',
      },
    ],
    related: [
      'delete-iphone-backups-on-mac',
      'how-to-check-storage-on-mac',
      'mac-storage-not-updating-after-deleting-files',
      'what-is-system-data-on-mac',
    ],
    sources: [
      storageSettings,
      {
        label: 'Apple: find and delete files (macOS Monterey and earlier)',
        url: 'https://support.apple.com/guide/system-information/find-and-delete-files-syspf5a64aa6/11.0/mac/12.0',
      },
      {
        label: 'Apple: locate and manage iPhone and iPad backups',
        url: 'https://support.apple.com/en-us/108809',
      },
    ],
  },
  {
    slug: 'documents-storage-on-mac',
    title: 'Documents storage on Mac: why it doesn’t add up',
    description:
      'The Documents category in Mac Storage settings is not the Documents folder. What it counts, why it rarely matches Finder, and how to use its three views.',
    summary:
      'The Documents category isn’t your Documents folder. Apple counts files anywhere in your home folder that no other category claims, including Downloads and loose videos, so the figure rarely matches what Finder shows for one folder.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-it-counts',
        title: 'What the category counts',
        paragraphs: [
          'Apple’s Storage settings guide says the Documents category contains files in your home folder that aren’t included in other categories, such as Pages documents and PDFs. It also includes videos and photos that aren’t managed by your photo library, for example an image a friend sent with AirDrop. Your Desktop, Downloads, Movies and any folder you created in your home folder can all contribute.',
          'Apple’s guide for earlier versions adds two notes that still explain most confusion. The categories do not correspond to specific folders on your Mac, and on a Mac with more than one user account they show the account that is logged in. Documents is a classification of your files, not a folder size.',
        ],
      },
      {
        id: 'why-it-does-not-match',
        title: 'Why it doesn’t match Finder',
        paragraphs: [
          'When the Documents figure and the Documents folder disagree, one of a handful of accounting rules is usually responsible. None of them means files are hidden from you.',
          'The fastest way to compare like with like is the File Browser described below, which shows folder totals using the same classification as the bar. Finder’s Get Info on the Documents folder answers a different question, the size of one folder, and both answers can be right at the same time.',
        ],
        items: [
          'Other folders count too: Downloads, Desktop and project folders in your home folder add to Documents.',
          'Other categories take their files out: a Photos library, Mail, Messages and Music content are counted under their own categories, not here.',
          'iCloud Drive is separate: if Desktop and Documents are stored in iCloud Drive, Apple counts those files under iCloud Drive instead.',
          'Other accounts are separate: files belonging to other users appear under Other Users & Shared.',
          'Copies can share space: on APFS, a file duplicated in Finder can share storage with its original, so adding up sizes can overstate what they occupy.',
          'The bar may still be calculating: figures settle only after every category has been counted.',
        ],
      },
      {
        id: 'open-the-views',
        figure: {
          src: '/guides/macos-storage-settings.jpg',
          alt: 'macOS 27 Storage settings showing the Macintosh HD usage bar, three Recommendations and category rows for Applications, Developer, Documents and iCloud Drive',
          width: 1010,
          height: 1250,
          caption:
            'Storage settings on our test Mac running macOS 27.0.1, captured November 29, 2026. The usage bar, the Recommendations and the category rows with their information buttons are all on this one screen.',
        },
        title: '1. Open Documents and use its views',
        paragraphs: [
          'Open System Settings → General → Storage and click the information button next to Documents. Apple’s guide describes buttons for large files and for downloads, sorting by Name, Kind, Last Accessed or Size, and a File Browser that shows how much storage various folders use. Sort by Size first; the top of the list is where decisions pay off. Downloads has its own button because it is often the quickest win: installers and archives there have usually served their purpose.',
          'Select an item and click Show in Finder to see where it lives and what surrounds it. You can also click Delete in the list, but read the confirmation: removing a file there may not pass through the Trash. When you want the option to undo, move the file to the Trash from Finder instead.',
        ],
      },
      {
        id: 'use-the-file-browser',
        title: '2. Use the File Browser to find the heavy folder',
        paragraphs: [
          'Large Files shows individual items, which misses a folder of ten thousand medium-sized files. The File Browser shows folder totals, so step down from your home folder into whichever folder is largest, and repeat. Apple’s guide for earlier versions notes that folders already represented by another category appear dimmed, which is a quick way to see why a big folder isn’t counted here.',
          'Typical finds are old video exports, screen recordings on the Desktop, disk images and installers in Downloads, virtual machine files saved in a documents folder, and copies of projects nobody opened in years. Each of these has a clear owner, which makes the keep-or-remove decision easier than anything in System Data.',
        ],
      },
      {
        id: 'decide-by-content',
        title: '3. Decide by content, not by size',
        paragraphs: [
          'A large file is a candidate for review, not proof it is unwanted. Move media you want to keep to an external drive and check the copy opens before removing the original. Clear old installers and archives from Downloads, and empty the Trash only after checking what is in it. The large-files and Downloads guides go through both in detail.',
          'ClearDisk’s free scan has its own categories, including Documents and Downloads, plus a large-files list and a map of every folder. Its categories are its own classification and won’t match Apple’s figure exactly, but the paths and sizes are what matter for deciding what to move or remove.',
        ],
      },
    ],
    questions: [
      {
        q: "Why doesn't the Documents storage figure match the size of my actual Documents folder?",
        a: 'Documents is a classification of files across your whole home folder, not the size of one folder. It also counts things like Downloads, Desktop and loose videos or photos, while excluding files already counted under other categories such as Photos, Mail or Music.',
      },
      {
        q: 'Why are my Desktop and Documents not showing up under the Documents storage category?',
        a: "If Desktop and Documents are stored in iCloud Drive, Apple counts those files under iCloud Drive instead of Documents. That's one of several accounting rules, along with other user accounts' files appearing under Other Users and Shared rather than here.",
      },
      {
        q: "What's the difference between the Large Files and File Browser views in Storage settings?",
        a: 'Large Files lists individual big items, which misses a folder made up of many medium sized files. The File Browser instead shows folder totals using the same classification as the storage bar, so stepping down through folders there finds a heavy folder faster.',
      },
      {
        q: 'Can duplicating a file in Finder make my storage numbers look wrong?',
        a: 'It can look that way. On APFS, a file duplicated in Finder can share storage with its original, so adding up the sizes of both copies can overstate what they actually occupy on disk.',
      },
    ],
    related: [
      'find-large-files-on-mac',
      'clear-downloads-folder-mac',
      'how-to-check-storage-on-mac',
      'icloud-drive-taking-up-space-on-mac',
    ],
    sources: [
      storageSettings,
      {
        label: 'Apple: see used and available storage (macOS Monterey)',
        url: 'https://support.apple.com/guide/system-information/see-available-storage-space-syspf9b375b9/11.0/mac/12.0',
      },
      {
        label: 'Apple: find and delete files (macOS Monterey and earlier)',
        url: 'https://support.apple.com/guide/system-information/find-and-delete-files-syspf5a64aa6/11.0/mac/12.0',
      },
    ],
  },
  {
    slug: 'macos-storage-category-size',
    title: 'macOS storage category on Mac: why it’s so large',
    description:
      'Why the macOS category in Storage settings is large, what the sealed system volume holds, why its size varies by version, and why you can’t shrink it.',
    summary:
      'The macOS category is the operating system itself: built-in apps and system files on a read-only, sealed volume. Its size depends on the macOS version, and there is nothing in it you can or should delete. Free space in the categories you control instead.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-apple-counts',
        title: 'What Apple counts as macOS',
        paragraphs: [
          'Apple’s Storage settings guide says the macOS category contains macOS system applications and files, with Mail, Terminal and Calculator as examples. It groups macOS with Other Users and System Data as categories that only show how much space they occupy: you can’t select and delete files in them.',
          'On macOS Big Sur and earlier the same category was called System, and Apple’s guide for those versions listed Time Machine local snapshots among its contents. That is one reason screenshots from older Macs show a much larger System figure than a current Mac shows for macOS. The categories don’t map one to one across versions.',
        ],
        links: [
          {
            label:
              'How much storage Apple Intelligence takes inside the macOS category',
            href: '/apple-intelligence-storage-mac',
          },
        ],
      },
      {
        id: 'why-it-has-a-floor',
        title: 'Why it has a fixed floor',
        paragraphs: [
          'Since macOS Catalina, the operating system runs on a dedicated, read-only system volume named Macintosh HD, while your files and apps live on a separate volume named Macintosh HD - Data. Apple notes that Finder shows both as Macintosh HD. From macOS Big Sur, the system volume is also signed: Apple’s security guide describes a cryptographic seal covering every byte of it, which macOS verifies at runtime.',
          'The practical result is that the macOS figure is set by the release you run, not by how you use the Mac. It changes when you update, and it differs between versions as Apple adds features, languages and resources. This guide deliberately gives no typical number: compare your own figure before and after an update rather than against someone else’s Mac.',
        ],
      },
      {
        id: 'see-the-system-volume',
        title: '1. See the system volume’s real size',
        paragraphs: [
          'Open Disk Utility, choose View → Show All Devices, and select the volume named Macintosh HD under your internal disk to see how much it uses. In Terminal, the read-only command below lists every volume in the container with its role; look for the one marked System and its Capacity Consumed line.',
          'Don’t expect that number to equal the macOS category exactly. Storage settings is a classification of files, and the startup container also holds Preboot, Recovery and VM volumes that the category doesn’t describe. The guide on Other Volumes in Container explains those.',
        ],
        code: ['diskutil apfs list'],
      },
      {
        id: 'why-you-cannot-shrink-it',
        title: 'Why you can’t shrink it, and shouldn’t try',
        paragraphs: [
          'Apple says you can’t use Finder to delete apps required by your Mac, including many built-in apps such as Mail, Music, Books, Notes and Maps, or anything in the System folder. The volume they live on is read-only by design. Guides that suggest turning off system protections to remove built-in apps trade the Mac’s security model for very little space, and nothing on this site recommends it.',
          'Reinstalling macOS is not a storage fix either: a fresh install of the same version occupies the same system volume. If the Mac needs room for an update, the update guide explains how much to free and where to find it.',
        ],
      },
      {
        id: 'work-on-what-you-control',
        figure: {
          src: '/guides/macos-storage-settings.jpg',
          alt: 'macOS 27 Storage settings showing the Macintosh HD usage bar, three Recommendations and category rows for Applications, Developer, Documents and iCloud Drive',
          width: 1010,
          height: 1250,
          caption:
            'Storage settings on our test Mac running macOS 27.0.1, captured November 29, 2026. The usage bar, the Recommendations and the category rows with their information buttons are all on this one screen.',
        },
        title: '2. Work on the categories you control',
        paragraphs: [
          'If the bar looks larger right after an update, give it time. A snapshot taken before the update and staged update files can inflate figures briefly; the after-update guide covers what settles on its own. Otherwise, treat the macOS figure as fixed overhead and look at Applications, Documents, iOS Files, Trash and System Data, which are the parts your choices affect.',
          'Those categories have concrete actions: uninstall apps you don’t use, move media to an external drive, remove old device backups, and find the app behind a large System Data figure. Each has its own guide below. If you are freeing space specifically for a macOS update, the update guide explains how much room to leave and what to clear first.',
        ],
      },
    ],
    questions: [
      {
        q: 'Can I free up space by removing built-in Mac apps like Mail or Notes?',
        a: "No. Apple says you can't use Finder to delete apps required by your Mac, including built-in apps such as Mail, Music, Books, Notes and Maps, because they live on a read-only system volume by design. Turning off system protections to remove them isn't worth the risk.",
      },
      {
        q: 'Will reinstalling macOS shrink the macOS storage category?',
        a: "No. A fresh install of the same macOS version occupies the same system volume, so reinstalling isn't a storage fix. The macOS category's size is set by the release you run, not by how you use the Mac.",
      },
      {
        q: 'Why is the macOS category bigger on some Macs than others?',
        a: 'It differs between macOS versions as Apple adds features, languages and resources, and it changes when you update. On Big Sur and earlier, the same category was called System and also included Time Machine local snapshots, which made older figures look much larger.',
      },
      {
        q: 'The macOS category grew right after I updated. Should I worry?',
        a: "Not right away. A snapshot taken before the update and staged update files can inflate figures briefly after installing, and that usually settles on its own. If it's a real concern, focus instead on categories you control, such as Applications and Documents.",
      },
    ],
    related: [
      'apple-intelligence-storage-mac',
      'what-is-system-data-on-mac',
      'other-volumes-in-container',
      'mac-storage-full-after-macos-update',
      'not-enough-space-to-update-macos',
    ],
    sources: [storageSettings, readOnlyVolume, signedVolume],
  },
  {
    slug: 'other-volumes-in-container',
    title: 'Other Volumes in Container on Mac: APFS Volumes Explained',
    h1: 'What “Other Volumes in Container” means on Mac',
    description:
      'What “Other Volumes in Container” means on Mac: inspect Preboot, Recovery, VM, and extra APFS volumes with diskutil apfs list, and see what is safe to remove.',
    summary:
      '“Other Volumes in Container” on Mac is the combined space used by APFS volumes sharing your startup container alongside your main Data volume: Macintosh HD (System), Preboot, Recovery, and VM swap. Run diskutil apfs list or open Disk Utility → View → Show All Devices to check whether an extra user-created volume or old macOS install is taking space.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'one-container-several-volumes',
        title: 'One container, several volumes',
        paragraphs: [
          'An APFS disk is divided into containers, and each container holds volumes that share its free space. Apple’s Disk Utility guide explains that each volume uses only part of the container, so the space available to any one volume is the container’s size minus what all its volumes use. Space taken by one volume is therefore missing from every other volume’s available figure.',
          'Apple’s security guide says that in macOS 10.15 or later a startup container holds at least five volumes. Preboot contains data needed to start each system volume. VM stores encrypted swap files. Recovery holds what the Mac needs to start in recoveryOS. The System volume holds macOS, and the Data volume holds your files and apps. Storage categories describe mostly the Data volume, so the rest shows up as other volumes.',
        ],
      },
      {
        id: 'where-the-label-appears',
        title: 'Where the label appears',
        paragraphs: [
          'Depending on the macOS version, the storage bar can include a segment named Other Volumes in Container; it was a common sight in About This Mac → Storage on releases such as Catalina and Big Sur. In current Storage settings, Apple provides an All Volumes view that shows used and available space for each volume and container on the internal disk.',
          'The segment is not a folder and has no list of files. Its size depends on your Mac and its history: swap in use, the recovery system for your version, and any extra volumes that were created. Because swap lives on the VM volume, the figure can change from day to day without you adding anything.',
        ],
      },
      {
        id: 'list-the-volumes',
        title: '1. List the volumes in Disk Utility',
        paragraphs: [
          'Open Disk Utility and choose View → Show All Devices so the sidebar shows the disk, its containers and every volume. Select each volume in the internal container and note its name and used space. In Terminal, the read-only command below prints the same structure, including each volume’s role, mount point and capacity consumed.',
          'On a typical Mac you will see Macintosh HD (the System role), Macintosh HD - Data (the Data role, mounted at /System/Volumes/Data), Preboot, Recovery and VM. Anything else is worth identifying: its name and role usually tell you where it came from.',
        ],
        code: ['diskutil apfs list'],
      },
      {
        id: 'what-the-extras-are',
        title: '2. Identify anything beyond the usual five',
        paragraphs: [
          'Extra volumes have ordinary explanations. Check each against the list below before drawing conclusions.',
          'If a volume’s name doesn’t explain it, its role and mount point usually do. A volume you created normally has no special role and a name you chose; a second installation shows up as its own System and Data pair. Write down what you find before you change anything, including the size of each volume.',
        ],
        items: [
          'A second macOS installation: Apple notes each additional system volume gets its own Data volume, while Preboot, VM and Recovery are shared.',
          'A volume you created: a separate APFS volume for projects, tests or a beta release shares the container’s space.',
          'A leftover from an interrupted installation: occasionally an extra Data volume remains after an install or upgrade failed.',
          'Boot Camp is not one of these: a Windows partition sits outside the APFS container and is removed with Boot Camp Assistant, as its own guide explains.',
        ],
      },
      {
        id: 'when-a-volume-is-extra',
        title: '3. Remove only a volume you have confirmed is extra',
        paragraphs: [
          'Never delete Preboot, Recovery, VM, the System volume or the Data volume your Mac is using; the Mac needs them to start, recover and run. Apple’s Disk Utility guide warns that deleting a volume permanently erases all its data, and that a volume in use can’t be deleted from the running system.',
          'If you have identified a volume you created and no longer need, or a second installation you are finished with, back up first with Time Machine, open the volume and copy anything you want to keep, then select it in Disk Utility and click the Delete Volume (−) button in the toolbar. If you can’t tell which Data volume is in use, or the volume won’t delete, stop and contact Apple Support rather than working in Recovery on a guess.',
        ],
      },
    ],
    questions: [
      {
        q: 'What counts as Other Volumes in Container on a Mac?',
        a: "It's the space used by volumes sharing your startup disk's container besides your main Data volume, mainly Preboot, which holds data needed to start the system, Recovery, and VM, which stores encrypted swap files. A second macOS installation can add its own System and Data pair too.",
      },
      {
        q: 'Can I delete the Preboot, Recovery or VM volumes to free space?',
        a: "No, never delete Preboot, Recovery, VM, the System volume or the Data volume in use, since the Mac needs them to start, recover and run. Deleting a volume permanently erases all its data, and a volume in use can't be deleted from the running system.",
      },
      {
        q: 'Why does Other Volumes in Container change size without me adding files?',
        a: 'Because swap lives on the VM volume, and how much swap macOS is using can change from day to day on its own, which shifts this figure without you adding anything yourself.',
      },
      {
        q: 'I have an extra volume I created myself. How do I remove it safely?',
        a: "Back it up first with Time Machine, open the volume and copy anything you want to keep, then select it in Disk Utility and click the Delete Volume button. If you can't tell which Data volume is in use, stop and contact Apple Support instead.",
      },
    ],
    related: [
      'apfs-container-vs-volume',
      'macos-storage-category-size',
      'mac-recovery-partition',
      'remove-boot-camp-partition',
    ],
    sources: [
      apfsRole,
      {
        label: 'Apple: add, delete or erase APFS volumes in Disk Utility',
        url: 'https://support.apple.com/guide/disk-utility/add-delete-or-erase-apfs-volumes-dskua9e6a110/mac',
      },
      storageSettings,
    ],
  },
  {
    slug: 'mac-storage-calculating',
    title: 'Mac Storage Stuck on “Calculating…”? Why & Fix',
    h1: 'Mac storage stuck on Calculating: why it happens and what to do',
    description:
      'Mac storage stuck on “Calculating…” in System Settings? Check free space immediately with df -h /, let Spotlight finish indexing, or restart in Safe Mode.',
    summary:
      'When Mac storage is stuck on “Calculating…” in System Settings → General → Storage, macOS is still scanning folder sizes across the drive or waiting on Spotlight and Photos indexing. Check your real available space immediately in Disk Utility or with df -h / in Terminal, then restart your Mac if the category bar still does not finish.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'give-it-time',
        title: '1. Give it time, and get the numbers elsewhere',
        paragraphs: [
          'Apple’s storage guide for earlier macOS versions describes the process plainly: macOS calculates how much space each category uses, values are refined as each category is calculated, and you should wait until all of them finish before trusting the figures. A disk with millions of files, a recent migration or a fresh update all make that first count slower.',
          'You don’t need the categories to know how full the disk is. Disk Utility shows used and available space for the startup volume straight away, and df -h / in Terminal does the same. Available space is what decides whether you can save, install or update; the category bar only helps you decide where to look.',
        ],
        code: ['df -h /'],
      },
      {
        id: 'indexing-and-photos',
        title: '2. Let indexing and Photos finish',
        paragraphs: [
          'After an update, a migration or a restore, Spotlight reindexes the disk, and Apple says indexing can take hours or even days depending on how much data you have. Apple doesn’t document whether Storage settings waits for that work, but a Mac busy indexing is doing a lot of disk reading already, so it is sensible to let it finish before treating a slow Storage view as a fault.',
          'If Photos is the category still calculating, check what Photos itself is doing. Apple’s instructions are to open Photos, select Library, click All Photos and scroll to the bottom, where the library status shows the number of items, the last iCloud update and whether an update is in progress. An import or sync still running is a reason to wait.',
        ],
      },
      {
        id: 'restart',
        title: '3. Restart, then open Storage settings once',
        paragraphs: [
          'Save your work, choose Apple menu → Restart, and after logging in open System Settings → General → Storage and leave it open for a few minutes. A restart ends any stuck process and gives the calculation a clean start. Opening and closing the pane repeatedly doesn’t help it finish.',
          'If the categories fill in, you are done: go back to the storage guides for what to do with them. If one category still says Calculating after a long wait while the rest are filled in, the remaining steps are worth trying in order.',
        ],
      },
      {
        id: 'safe-mode',
        title: '4. Try safe mode',
        paragraphs: [
          'Apple says safe mode prevents login items and non-essential extensions from loading, performs a basic check of the startup disk and clears some system caches, which are created again as needed. On a Mac with Apple silicon, shut down, press and hold the power button until startup options appear, select your startup disk, then hold Shift and click Continue in Safe Mode. On an Intel Mac, hold Shift as the Mac restarts until the login window appears.',
          'Open Storage settings in safe mode and see whether it completes, then restart normally to leave safe mode. If it works in safe mode but not afterwards, a login item or extension is a likely suspect; review them in System Settings → General → Login Items & Extensions (Login Items on earlier versions).',
        ],
      },
      {
        id: 'reindex-last',
        title: '5. Rebuild the Spotlight index only if search is also wrong',
        paragraphs: [
          'If Spotlight also fails to find files you know exist, Apple’s procedure is to open System Settings → Spotlight (or Siri & Spotlight), click Search Privacy (or Spotlight Privacy), add Macintosh HD to the list, wait a few seconds, then remove it and click Done. Spotlight then indexes the whole disk again, which takes time, and searches are incomplete until it finishes.',
          'If none of this helps, run First Aid in Disk Utility and make sure your backup is current. ClearDisk’s scan measures folders directly rather than reading Storage settings, so it can show where the space is while the category bar is still counting; it doesn’t repair the Storage pane itself.',
        ],
      },
    ],
    questions: [
      {
        q: 'How long should Storage settings take to finish calculating?',
        a: 'It can take a while on a disk with millions of files, a recent migration or a fresh update, and values are refined as each category finishes, so wait until all categories are done before trusting the numbers.',
      },
      {
        q: 'Is there a faster way to check how full my disk is while Storage settings is still calculating?',
        a: "Yes. Disk Utility shows used and available space for the startup volume immediately, and running df -h / in Terminal does the same. Available space is what decides whether you can save, install or update, so you don't need the category bar finished for that.",
      },
      {
        q: 'Should I rebuild the Spotlight index if Storage settings is stuck on Calculating?',
        a: 'Only if Spotlight search is also failing to find files you know exist. Rebuilding means adding Macintosh HD to Search Privacy, waiting a few seconds, then removing it, which makes Spotlight index the whole disk again, so try a restart and safe mode first.',
      },
      {
        q: "Does restarting help when Storage settings won't finish calculating?",
        a: "Yes, it's a reasonable step. A restart ends any stuck process and gives the calculation a clean start, but opening and closing the Storage pane repeatedly doesn't help it finish, so give it a few minutes after logging back in.",
      },
    ],
    related: [
      'how-to-check-storage-on-mac',
      'mac-storage-not-updating-after-deleting-files',
      'disk-utility-first-aid-mac',
      'check-disk-space-mac-terminal',
    ],
    sources: [
      {
        label: 'Apple: optimize storage space (macOS Monterey and earlier)',
        url: 'https://support.apple.com/guide/system-information/optimize-storage-space-sysp4ee93ca4/11.0/mac/12.0',
      },
      {
        label: 'Apple: about Spotlight indexing and rebuilding the index',
        url: 'https://support.apple.com/en-us/102321',
      },
      safeMode,
    ],
  },
  {
    slug: 'sleepimage-file-mac',
    title: 'sleepimage on Mac: what it is and why to keep it',
    description:
      'What /private/var/vm/sleepimage is on a Mac, why its size follows memory, how to check it, and why deleting it or changing pmset settings doesn’t help.',
    summary:
      '/private/var/vm/sleepimage is the hibernation image: a copy of memory macOS writes so a sleeping Mac can recover its open apps and documents if power is lost. macOS manages it, it needs administrator rights to touch, and deleting it gains nothing that lasts.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-the-file-is',
        title: 'What the file is',
        paragraphs: [
          'When a Mac sleeps, memory stays powered, which is why waking is quick. Apple calls the laptop safeguard safe sleep: each time the Mac goes to sleep, its current state, including open apps and documents, is saved, so nothing is lost if the Mac shuts down completely during sleep, for example because the battery runs out. The saved state is the hibernation image, and its default location is /var/vm/sleepimage, which is the same place as /private/var/vm/sleepimage.',
          'The pmset manual on your Mac (man pmset) describes the modes. Portables default to hibernatemode 3, which stores a copy of memory on disk while keeping memory powered, and wakes from memory unless a power loss forces a restore from the image. Desktops default to 0, plain sleep, though the manual notes that standby and autopoweroff can still write an image on Macs that support them.',
        ],
      },
      {
        id: 'check-it',
        title: '1. Check its size and your settings',
        paragraphs: [
          'The two read-only commands below show the file with its size, and the current hibernation settings. Neither changes anything. Its size relates to memory rather than to your documents, and macOS decides it; a large sleepimage on a Mac with a lot of memory is expected, not a sign of a fault.',
          'Apple’s Storage settings guide lists VM files among the things counted in System Data, so this file is part of that category rather than something you will find in Documents. Swap files are separate: Apple’s security guide says macOS keeps encrypted swap files on the VM volume, which the swap memory guide covers.',
        ],
        code: [
          'ls -lh /private/var/vm',
          'pmset -g | grep -E "hibernatemode|hibernatefile|standby"',
        ],
      },
      {
        id: 'why-not-delete-it',
        title: 'Why not to delete it',
        paragraphs: [
          'The file belongs to the system and can only be removed with administrator rights. Deleting it doesn’t switch hibernation off, so macOS needs the image again at the next sleep and the space goes back into use. In the meantime you have removed the copy that protects your open work if a laptop’s battery runs flat while it sleeps.',
          'There is also no way to move it off the startup disk to save internal space: the pmset manual says the hibernation file may only be located on the root volume. Treat sleepimage like the rest of macOS’s working files: measured, understood and left where it is.',
        ],
      },
      {
        id: 'why-not-change-hibernatemode',
        title: 'Why not to change hibernatemode',
        paragraphs: [
          'Articles that promise to reclaim this space usually suggest setting hibernatemode to 0 with sudo pmset and deleting the file. On a laptop that turns off the safety net: the pmset manual says that with mode 0 the Mac must wake from memory and will lose context on power loss. The manual itself asks for caution with this setting.',
          'Changing power management defaults to recover a few gigabytes rarely makes sense. If the disk is so full that a memory-sized file matters, the disk needs a larger cleanup, and a Mac that can’t find room for its hibernation image is also short of room for swap, updates and temporary files.',
        ],
      },
      {
        id: 'find-space-elsewhere',
        title: '2. Find the space somewhere else',
        paragraphs: [
          'Start with the storage-full guide if the Mac is struggling now: emptying the Trash, clearing Downloads and removing old device backups usually recovers far more than any system file. Then look at System Data for caches and app data you can identify.',
          'If memory pressure is the real question, the swap memory guide explains how to read Activity Monitor and why swap grows. Both paths lead to changes you can reverse, which is the right kind of cleanup for files the operating system depends on.',
        ],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete the sleepimage file to free up space?',
        a: "No, and it won't help for long. The file belongs to the system and needs administrator rights to remove, but deleting it doesn't switch hibernation off, so macOS creates it again at the next sleep and the space goes back into use.",
      },
      {
        q: 'Why is my sleepimage file so large?',
        a: 'Its size relates to how much memory your Mac has, not to your documents, so a large sleepimage on a Mac with a lot of RAM is expected rather than a sign of a fault. macOS decides its size on its own.',
      },
      {
        q: 'Can I move the sleepimage file to another drive to save internal space?',
        a: "No. The pmset manual states the hibernation file may only be located on the root volume, so there's no way to move it off the startup disk to another drive.",
      },
      {
        q: 'Should I change hibernatemode to 0 and delete sleepimage to reclaim space?',
        a: "That's not a good trade on a laptop. With hibernatemode set to 0, the Mac must wake from memory and will lose its open apps and documents on power loss, so changing power management defaults to recover a few gigabytes rarely makes sense.",
      },
    ],
    related: [
      'mac-swap-memory',
      'what-is-system-data-on-mac',
      'mac-storage-full',
      'private-var-folders-mac',
    ],
    sources: [
      {
        label: 'Apple: what is safe sleep on Mac?',
        url: 'https://support.apple.com/guide/mac-help/mh10328/mac',
      },
      storageSettings,
      apfsRole,
    ],
  },
  {
    slug: 'private-var-folders-mac',
    title: 'What Is /private/var/folders on Mac? Safe Cleanup Guide',
    h1: 'What is /private/var/folders on Mac, and is it safe to delete?',
    description:
      'What is /private/var/folders on Mac? Measure per-user DARWIN_USER_CACHE_DIR and temp folders safely, see how Safe Mode clears them, and avoid sudo rm.',
    summary:
      '/private/var/folders on Mac stores per-user temporary files and system-managed app caches inside Darwin user directories. Never delete /private/var/folders manually with sudo; instead, measure your user cache folder with getconf DARWIN_USER_CACHE_DIR and restart your Mac or boot once into Safe Mode so macOS clears it cleanly.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'what-lives-there',
        title: 'What lives there',
        paragraphs: [
          'Each user account on the Mac gets a folder inside /private/var/folders with a random-looking two-level name. Inside it, T holds temporary items, C holds caches and 0 holds per-user data for system services; other folders can appear alongside them. Apps and macOS put working files there that they don’t want in your Library. The path starts with /var because /var is a link to /private/var.',
          'Apple’s File System Basics guide lists /var among the Unix folders Finder hides, describing it as the home of log files and other files whose content is variable. Apple’s Storage settings include temporary files and caches in System Data. That category contains other data too, so this folder’s measured size is not a complete System Data total.',
        ],
      },
      {
        id: 'how-macos-cleans-it',
        title: 'How macOS cleans it',
        paragraphs: [
          'The confstr manual on your Mac (man confstr) documents the two folders apps are meant to use. Files in the temporary items folder may be removed by the system if they are not accessed in 3 days. The cache folder is not cleaned automatically, but its files are removed during a safe boot.',
          'Apple’s safe mode article says the same thing from the other side: starting in safe mode clears some system caches, which are created again as needed. Safe mode is a troubleshooting step, not a promise to empty all of /private/var/folders or permanently recover a particular amount of space.',
        ],
      },
      {
        id: 'measure-yours',
        title: '1. Measure your own folders without hiding errors',
        paragraphs: [
          'Open Terminal in Applications → Utilities. The first command group locates your account’s temporary and cache folders and measures their totals. The checks stop the command if a path lookup fails or returns nothing. These commands do not delete files; getconf may create the standard per-user directory if it does not already exist.',
          'A successful du -sh prints one size and path per folder. The M and G suffixes use powers of 1024, so they may differ from Finder’s decimal display. These are allocated disk-use measurements, not a guarantee of space you could reclaim. Your account’s paths do not cover other users or every system-owned folder.',
          'If you see Operation not permitted or Permission denied, the measurement is incomplete even when du also prints a total. Keep the error visible. Do not add sudo or discard errors just to get a cleaner number. A getconf error means the folder lookup itself failed; stop there rather than replacing it with a guessed path.',
          'The final command group resolves the cache path again, then shows its immediate subdirectories and a total for the cache folder. Hidden directories are included. It still traverses the contents to measure them, so a large cache can take time; Control-C stops the measurement without deleting anything. The parent total already includes the child folders: do not add those rows together.',
        ],
        code: [
          'cleardisk_temp_dir="$(getconf DARWIN_USER_TEMP_DIR)" &&\ncleardisk_cache_dir="$(getconf DARWIN_USER_CACHE_DIR)" &&\ntest -n "$cleardisk_temp_dir" && test -n "$cleardisk_cache_dir" &&\ndu -sh "$cleardisk_temp_dir" "$cleardisk_cache_dir"',
          '\ncleardisk_cache_dir="$(getconf DARWIN_USER_CACHE_DIR)" &&\ntest -n "$cleardisk_cache_dir" &&\ndu -h -d 1 "$cleardisk_cache_dir"',
        ],
        links: [
          {
            label:
              'Troubleshoot Operation not permitted before trusting a partial total',
            href: '/operation-not-permitted-terminal-mac',
          },
        ],
      },
      {
        id: 'tested-measurement',
        title: 'What our measurement test showed',
        paragraphs: [
          'On October 9, 2026, we tested du -h -d 1 on macOS 27.0.1 with generated files in a disposable sample-cache folder. It reported 2.0M for one subfolder, 512K for another, 256K for a hidden subfolder and 2.8M for the parent. The hidden folder appeared without a wildcard.',
          'We then made an empty test subfolder unreadable. du still printed the accessible sizes and a parent total, but also reported Permission denied and exited with status 1. That is why this guide keeps errors on screen. A plausible-looking total does not establish that the scan was complete.',
          'This test checked the command’s behavior, not the contents of a real system cache. We did not reboot into safe mode, delete cache files or measure recovered space. A separate getconf cache lookup was denied in our restricted test process; the guarded command stopped instead of scanning a fallback directory.',
        ],
        code: [
          '# Read-only demonstration, after creating your own sample-cache folder:\ndu -h -d 1 ./sample-cache',
        ],
      },
      {
        id: 'restart-first',
        title: '2. Restart, then measure again',
        paragraphs: [
          'Quit your apps, restart, and run the same commands. Compare the same paths and check that neither run reported an access error. A lower total tells you that less space is allocated now; it does not identify which process removed files. If one app’s folder is still large, record its name and size.',
          'An app that repeatedly fills this folder is behaving the way it was built to, or has a bug. Check for an update, look for a cache or temporary-file setting in the app, and contact its developer with the folder name and size if it keeps growing. A folder name can suggest an app, but it is not proof that its contents are disposable. Keep downloads and unsaved work in mind when asking the developer about cleanup.',
        ],
      },
      {
        id: 'safe-mode-for-caches',
        title: '3. Use safe mode for the cache folder',
        paragraphs: [
          'If the cache folder is the large one, start up in safe mode once, following Apple’s steps for your Mac, then restart normally. The confstr manual says files in that folder are removed during safe boot, and the apps that use it rebuild what they need afterwards.',
          'Expect the first launch of some apps to be a little slower while they rebuild. If the same folder is large again within days, go back to step 2 and look at the app that owns it.',
        ],
      },
      {
        id: 'why-not-by-hand',
        title: 'Why not to delete it by hand',
        paragraphs: [
          'Running apps and background services keep files open in these folders. Deleting them while you are logged in can crash apps, interrupt downloads or break services until the next restart, and a file that is still open keeps its space until the process using it closes anyway.',
          'Commands that circulate online, such as removing everything under /private/var/folders with sudo, also delete other users’ files and system state. A restart or safe boot may help diagnose growth, but neither is equivalent to manually removing every file. Leave the parent folder and other users’ data in place.',
        ],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete files inside /private/var/folders?',
        a: "No, don't delete inside it by hand. Running apps and background services keep files open there, so deleting them while logged in can crash apps or interrupt downloads, and sudo commands that remove everything there also delete other users' files and system state.",
      },
      {
        q: 'Does macOS ever clean up /private/var/folders on its own?',
        a: "Yes, partly. Files in the temporary items folder may be removed by the system if they haven't been accessed in 3 days, and the cache folder, while not cleaned automatically, has its files removed during a safe boot.",
      },
      {
        q: 'How do I find out which app is filling up /private/var/folders?',
        a: 'Resolve your own cache path with getconf, then use du -h -d 1 on that path to inspect immediate subdirectories. A bundle-style name can suggest an app. Keep permission errors visible: any skipped folder makes the result incomplete, and a recognizable name does not make its files safe to delete.',
      },
      {
        q: "Restarting didn't shrink my /private/var/folders. What's next?",
        a: "If a single app's folder is still large after a restart, that app may be behaving normally or have a bug. Check for an update or a cache setting in the app, or start up in safe mode once, since the cache folder is cleared during a safe boot.",
      },
    ],
    related: [
      'library-caches-folder-mac',
      'what-is-system-data-on-mac',
      'mac-folder-structure-explained',
      'check-disk-space-mac-terminal',
      'operation-not-permitted-terminal-mac',
    ],
    sources: [safeMode, storageSettings, fileSystemBasics],
  },
  {
    slug: 'library-caches-folder-mac',
    title: '~/Library/Caches on Mac: What Is Safe to Delete?',
    h1: 'Is it safe to delete files in ~/Library/Caches on Mac?',
    description:
      'Is ~/Library/Caches safe to delete on Mac? Measure app cache subfolders with du -h -d 1, identify bundle IDs, and clear app caches without breaking macOS.',
    summary:
      'Files inside ~/Library/Caches on Mac are per-user application caches that apps can recreate, but you should remove specific app subfolders rather than deleting the entire Caches directory at once. Quit the target app first, use its built-in cache clear setting when available, and leave /System/Library/Caches untouched.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'three-caches-folders',
        title: 'Three Caches folders, one of them yours',
        paragraphs: [
          '~/Library/Caches belongs to your account; open it from Finder with Go → Go to Folder. /Library/Caches, at the top of the disk, holds caches shared by every user, often from system services and background updaters. /System/Library/Caches belongs to macOS and is not somewhere to clean.',
          'Apple defines caches as data an app can recreate. That is a storage convention for developers, not proof that every file you find can be removed without consequences. Sandboxed apps keep their cache directory inside their app sandbox; inspecting ~/Library/Caches alone will not measure every app’s cache. Do not remove a whole container to clear the cache inside it.',
        ],
      },
      {
        id: 'read-the-names',
        title: '1. Read the folder names',
        paragraphs: [
          'Apple’s convention is a subfolder named after the app’s bundle identifier, such as com.example.MyApp. Names starting com.apple belong to macOS and Apple apps; com.google, com.microsoft and similar prefixes point to the vendor. Some tools use a plain name instead, such as Homebrew or pip.',
          'The read-only command below reads Safari’s bundle identifier directly from its Info.plist. On our macOS 27.0.1 check it returned com.apple.Safari. For another app, use its actual app-bundle path. A missing file or key is an inconclusive check, not evidence that a cache is abandoned. If you cannot identify the owner, leave the folder in place until you have the vendor’s guidance.',
        ],
        code: [
          '/usr/bin/plutil -extract CFBundleIdentifier raw /Applications/Safari.app/Contents/Info.plist',
        ],
      },
      {
        id: 'measure-and-rank',
        title: '2. Measure without hiding errors',
        paragraphs: [
          'These read-only commands list immediate subfolders and a parent total, first for your account and then for shared caches. Hidden subfolders are included. Sizes use binary units and reflect allocated space. The parent already includes its children, so do not add its row to the others. Neither command measures all caches on the Mac.',
          'Keep Permission denied and Operation not permitted messages visible: a printed total can be incomplete. A missing directory produces an error rather than a zero-byte measurement. Do not add sudo, change permissions or disable protections to force a complete scan. Control-C stops the command. Compare the larger readable folders only after identifying their owners.',
        ],
        code: [
          'du -h -d 1 "$HOME/Library/Caches"',
          'du -h -d 1 /Library/Caches',
        ],
      },
      {
        id: 'tested-size-example',
        title: 'What the size command showed in a disposable test',
        paragraphs: [
          'On macOS 27.0.1, a generated Caches folder contained a 1 MiB file under com.example.Reader and a 128 KiB file in a hidden subfolder. The command printed 1.0M and 128K for those folders and 1.1M for the parent. When a separate empty child was made unreadable, it still printed a parent total but also reported Permission denied and exited with status 1.',
          'This checks how the command handles paths and errors. It does not test an actual app’s cache, prove that deleting one is safe, or measure recoverable storage. No real caches were removed.',
        ],
      },
      {
        id: 'what-is-usually-large',
        title: '3. Choose the owning app’s cleanup controls',
        paragraphs: [
          'Choose a cleanup method from the app that owns the files. The size is a reason to inspect a folder, not permission to remove it.',
          'A cache may return as the app downloads or rebuilds data. There is no fixed number of days that the space will stay free. If it grows rapidly again, check the app’s storage settings or support guidance before repeating the cleanup.',
        ],
        items: [
          'Browsers: use the browser’s own cache controls. Check what the selected option removes; website data and saved sessions are different from cached files.',
          'Package managers: use their documented inspection and cleanup commands. Review the dedicated Homebrew or pip guide before deleting downloads you may need offline.',
          'Developer and creative tools: build caches, previews and media caches. Check the tool’s settings for a cache location or clear option.',
          'An app you removed: confirm the folder belongs only to that app. A vendor name or an absent app icon is not sufficient evidence.',
          'Apple and system services: leave unfamiliar folders in place. Apple documents safe mode as a way to clear certain system caches temporarily, not every cache.',
        ],
      },
      {
        id: 'remove-one-folder',
        title: '4. Use an app-specific cleanup method',
        paragraphs: [
          'Use the app’s built-in clear-cache action first, following its documentation. For manual Finder removal, proceed only when the vendor identifies the exact cache path and says it can be removed. Quit the app and any helper the vendor specifies. Review the path carefully, then move only the documented cache item to the Trash. Keep the parent Caches folder.',
          'Reopen the app and check the tasks you depend on, including offline access if relevant. Keep a backup of important work. Moving an item to Trash does not free its space until the Trash is emptied; review its contents before that irreversible step. A successful launch alone does not test every app feature. If you need to restore an item, quit the app and follow its support instructions if replacement files now exist.',
          'Leave shared /Library/Caches and protected system locations to macOS or the software vendor’s procedure. ClearDisk’s Application caches and Browser caches categories help locate data; a category label does not verify the contents of an individual folder. Avoid blanket deletion commands.',
        ],
      },
    ],
    questions: [
      {
        q: 'Which Caches folder on my Mac is safe to look through?',
        a: 'Start by inspecting ~/Library/Caches in your own account. Inspection does not require deleting anything. Leave shared and protected system caches alone unless the relevant vendor documents a specific procedure.',
      },
      {
        q: 'How do I know which app a folder in Library/Caches belongs to?',
        a: "Apple's convention names each subfolder after the app's bundle identifier, such as com.example.MyApp, where com.apple prefixes belong to macOS and Apple apps and prefixes like com.google or com.microsoft point to that vendor. Read an installed app's CFBundleIdentifier with plutil. A matching name is a clue to ownership, not a deletion guarantee.",
      },
      {
        q: 'Is it okay to empty my whole Caches folder at once?',
        a: "Avoid clearing the whole folder. Apps can need time or a network connection to rebuild data, and an unfamiliar item needs investigation. Use the owning app's documented cleanup controls.",
      },
      {
        q: "What's the right way to clear a specific app's cache folder in Finder?",
        a: 'Use Finder only when the app’s documentation identifies the exact removable cache path. Quit the app as directed, move only that item to Trash, and test the app before deciding whether to empty Trash. Leave the parent folder and unrelated data in place.',
      },
    ],
    related: [
      'clear-cache-on-mac',
      'show-library-folder-mac',
      'application-support-folder-mac',
      'clear-browser-cache-mac',
    ],
    sources: [
      libraryDetails,
      fileSystemBasics,
      {
        label: 'Apple Developer: cache directory and sandbox location',
        url: 'https://developer.apple.com/documentation/foundation/url/cachesdirectory',
      },
      {
        label: 'Apple: free up storage space on Mac',
        url: 'https://support.apple.com/en-us/102624',
      },
    ],
  },
  {
    slug: 'mac-log-files',
    title: 'Mac Log Files: Clear ~/Library/Logs and /var/log',
    h1: 'Where Mac log files live and which ones you can clear',
    description:
      'Where Mac log files live: inspect ~/Library/Logs, /Library/Logs, and /private/var/log in Console or Terminal, and safely remove runaway app log files.',
    summary:
      'Mac log files live in ~/Library/Logs for user apps, /Library/Logs for shared software, and /private/var/log for system logs, while macOS unified logs are managed in Console. Measure ~/Library/Logs first and remove only specific runaway app logs or old crash reports after quitting the app that wrote them.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'where-logs-live',
        title: 'Where logs live',
        paragraphs: [
          'macOS has two kinds of logging. Traditional log files are text files that apps and services write into a few folders. The unified logging system, which Apple’s developer documentation says centralizes log data in memory and on disk rather than in text files, handles most of what macOS itself records. You read unified logs with Console or the log command, not in Finder.',
          'Repeated reports for the same app can help explain a growing DiagnosticReports folder. Check the process name and timestamps before assuming every report describes a separate current problem.',
        ],
        items: [
          '~/Library/Logs: logs from apps you run, plus a DiagnosticReports folder with crash and diagnostic reports for your account.',
          '/Library/Logs: logs and reports from software that works for every user, with its own DiagnosticReports folder.',
          '/private/var/log (also shown as /var/log): Unix-style system logs such as system.log. macOS rotates some of these and keeps compressed older copies.',
          'The unified log store: managed by macOS. It is not a folder to open or clean by hand.',
        ],
      },
      {
        id: 'view-in-console',
        title: '1. Read logs and reports in Console',
        paragraphs: [
          'Open Console from Applications → Utilities. Apple’s Console guide lists the report types in its sidebar: Crash Reports (.ips files), Spin Reports, Log Reports (.log and similar), Diagnostic Reports, Mac Analytics Data from /var/log/DiagnosticMessages, and the legacy system.log. User reports come from apps you use; system reports need an administrator account to view.',
          'Select a report to read it, choose File → Reveal in Finder to see where it lives, or File → Move to Trash to remove it. Keep reports needed for an open support case. Review your selection before moving reports to the Trash. A crash report also names the process that failed near the top, which tells you which app to update or report.',
        ],
      },
      {
        id: 'measure',
        title: '2. Measure the log folders',
        paragraphs: [
          'Run these commands in Terminal one at a time. The first measures three traditional log folders. The second shows the immediate subfolders inside your own Logs folder, including hidden ones, followed by its total. It does not list individual files or measure the unified log store.',
          'Keep error messages visible. Permission denied or Operation not permitted means the total may be incomplete; No such file or directory means that path was not found. None of these means zero bytes. Do not add sudo or change privacy permissions just to obtain a larger total.',
          'The sizes describe disk usage, not how much space cleanup will recover. Nested totals overlap, so do not add a parent to its children. The commands do not sort by size. To inspect individual files, open ~/Library/Logs with Finder’s Go → Go to Folder, switch to list view and sort by Size. Leave unfamiliar files in place.',
        ],
        code: [
          'du -sh "$HOME/Library/Logs" /Library/Logs /private/var/log',
          'du -h -d 1 "$HOME/Library/Logs"',
        ],
      },
      {
        id: 'measurement-example',
        title: 'What the measurement should show',
        paragraphs: [
          'In an October 18 test using disposable files, the second command listed an Example App folder containing a 1 MiB file and a hidden folder containing an 8 KiB file. An empty folder returned 0B with a successful exit status. A missing path returned an error and exit status 1. These were fixtures, not a scan of a customer’s Mac or a cleanup result.',
          'An individual file directly inside Logs contributes to the parent total but gets no separate line with -d 1. An empty folder needs no wildcard expansion, so the command still works when there are no visible files. Protected-folder access failures were not reproduced in this fixture; if you encounter one, treat the result as partial.',
          'If the measured logs are small compared with the space you need, keep them and investigate larger storage categories. Reading a stream of unified log messages does not tell you how much disk space those messages occupy.',
        ],
      },
      {
        id: 'large-log',
        title: '3. When one log is large',
        paragraphs: [
          'Record the file’s size and modification time, then check again after using the app normally. Repeated growth can come from verbose logging or a recurring error. The name may suggest the app, but confirm it from the report or vendor documentation before removing anything. Check for an app update or a documented log-retention setting first.',
          'If the vendor allows removal of an old app log, keep any evidence needed for support, quit the app and move only that reviewed file to the Trash. A background helper may still be writing after the window closes; consult the vendor if the file keeps growing. Moving a file to Trash does not itself reclaim its storage. Emptying Trash permanently removes its contents, so review everything there first. A removed file that a process still holds open can continue using space until that process closes it.',
        ],
      },
      {
        id: 'leave-alone',
        title: 'What to leave alone',
        paragraphs: [
          'Don’t empty /private/var/log wholesale or try to clear the unified log store with sudo commands. macOS manages both, and the history they hold is what Apple Support or a developer will ask for when you report a fault. Removing that history can make the fault harder to investigate and does not fix the process producing new logs.',
          'ClearDisk shows a Logs group from the scanned user Library. That figure is not a complete inventory of every system log or the unified log store. Its Safe label does not establish that every report is disposable or free of personal information. Review the files and keep evidence you still need.',
        ],
      },
      {
        id: 'sharing-logs',
        title: 'Check logs before sharing them',
        paragraphs: [
          'Logs can include account names, file paths and details supplied by an app. Apple provides privacy controls for unified logging, but those controls do not guarantee that every app log is redacted. Review the specific excerpt requested by support and remove personal details or credentials before posting it publicly. Do not upload an entire Logs folder to a forum.',
        ],
      },
    ],
    questions: [
      {
        q: 'Where can I find crash reports and other logs on my Mac?',
        a: 'Open Console from Applications, Utilities, which lists Crash Reports, Spin Reports, Log Reports and Diagnostic Reports in its sidebar. User reports come from apps you run and are stored in ~/Library/Logs, while system reports need an administrator account to view.',
      },
      {
        q: 'Is it worth clearing Mac log files to free up space?',
        a: 'Measure them first. Small totals are unlikely to solve a storage shortage. A large or growing file needs an app-specific investigation; keep logs needed for support, and remember that moving them to Trash does not free their storage immediately.',
      },
      {
        q: 'What does it mean if one log file is huge?',
        a: 'Check whether the file keeps growing and identify its app or service. Verbose logging and recurring errors are possible causes. Follow the vendor’s retention or cleanup instructions, keep evidence needed for support, and avoid removing logs from an unfamiliar service.',
      },
      {
        q: 'Should I delete files from /private/var/log or the unified log store to save space?',
        a: "No, don't empty /private/var/log wholesale or try to clear the unified log store with sudo commands. macOS manages both, and that history is what Apple Support or a developer will ask for when you report a problem.",
      },
    ],
    related: [
      'library-caches-folder-mac',
      'clear-system-data-on-mac',
      'what-is-system-data-on-mac',
      'show-library-folder-mac',
    ],
    sources: [
      {
        label: 'Apple: view reports in Console on Mac',
        url: 'https://support.apple.com/guide/console/reports-cnsl664be99a/mac',
      },
      {
        label: 'Apple Developer: logging',
        url: 'https://developer.apple.com/documentation/os/logging',
      },
      {
        label: 'Apple Developer: log messages and sensitive data',
        url: 'https://developer.apple.com/documentation/os/generating-log-messages-from-your-code',
      },
      libraryDetails,
    ],
  },
  {
    slug: 'mac-folder-structure-explained',
    title: 'macOS Folder Structure: Users, Library & System',
    h1: 'macOS folder structure explained',
    description:
      'macOS folder structure explained: how Macintosh HD and Macintosh HD - Data split /System, /Library, /Users, ~/Library, and /private, and what you can clean.',
    summary:
      'The macOS folder structure splits your startup disk into a sealed, read-only System volume (/System) and a read-write Data volume (/Users, /Applications, /Library, and /private) joined by firmlinks. Your home folder (~/Downloads, ~/Library/Caches) and installed apps are yours to manage, while /System and /private belong to macOS.',
    published: '2026-09-24',
    updated: '2026-11-07',
    sections: [
      {
        id: 'two-volumes',
        title: 'One disk name, two volumes',
        paragraphs: [
          'Since macOS Catalina, macOS runs on a dedicated, read-only system volume named Macintosh HD, and your files live on a separate volume named Macintosh HD - Data. Apple notes that Finder shows both as Macintosh HD. From Big Sur, the system volume is also cryptographically sealed, so macOS can detect any change to it.',
          'macOS joins the two with firmlinks, so folders such as /Applications, /Library, /Users and /private appear in one tree while their contents live on the Data volume. The read-only commands below show the two volumes and the list of firmlinked folders. The practical point: almost everything that can grow sits on the Data volume, and everything on the system volume is fixed by your macOS version. It is also why deleting something inside /System fails even with an administrator password.',
        ],
        code: ['df -h / /System/Volumes/Data', 'cat /usr/share/firmlinks'],
      },
      {
        id: 'top-level-folders',
        title: 'The top-level folders',
        paragraphs: [
          'Apple’s File System Basics guide describes the folders you see at the top of the disk, and the Unix folders Finder hides.',
          'Apple explains that the hidden Unix folders are an important part of the system but more useful to software developers than to end users. They hold command-line tools, configuration and the system’s changing data, all managed by macOS. /Volumes is the one worth knowing: every mounted disk, disk image and network share appears there, so something large under /Volumes is another disk, not your startup volume.',
        ],
        items: [
          '/Applications: apps for every user of the Mac; the App Store installs here. Apple’s built-in apps live in /System/Applications and Finder shows them together.',
          '/Users: one home folder per account, plus Shared for files every account can reach.',
          '/Library: resources shared by all users, such as fonts, Application Support data, caches and background helpers.',
          '/System: macOS itself. Apple says these resources must not be modified.',
          'Hidden Unix folders: /private (with etc, tmp and var), /usr, /bin, /sbin, /Volumes for mounted disks, and /opt, where Homebrew lives on Apple silicon.',
        ],
      },
      {
        id: 'home-folder',
        title: 'Inside your home folder',
        paragraphs: [
          'Your home folder holds Desktop, Documents, Downloads, Movies, Music, Pictures and Public, which Apple reserves for your own documents and media. It also holds Library, which Finder has hidden since OS X Lion because it is where apps store their own files: settings, caches, containers and support data. Folders whose names begin with a dot are hidden too, and developer tools keep large caches in them.',
          'This is the part of the disk that fills up, and the part where your choices matter. The Library guide explains each of its folders; the hidden-files guide shows how to see the dot folders.',
        ],
      },
      {
        id: 'what-is-yours',
        title: 'What is yours to clean',
        paragraphs: [
          'Sort the disk into three zones before deleting anything. The boundary is who created the files and whether they can be recreated. Anything in the middle zone deserves the owner check: which app made it, whether it holds data you created, and whether the app can rebuild it.',
          'The zones map onto Storage settings too. Your home folder feeds Documents, Photos, Music and the other named categories; most of the Library and the hidden folders feed System Data; the system volume is the macOS category. When a category is large, this map tells you which part of the disk to look in.',
        ],
        items: [
          'Yours: documents and media in your home folder, Downloads, apps you installed in /Applications, and package caches in dot folders, cleared with each tool’s own command.',
          'Review first: ~/Library/Caches (rebuildable), Application Support and Containers (app data, sometimes your only copy), and items in /Library left by software you removed, preferably through the vendor’s uninstaller.',
          'Leave alone: /System, /private, /usr, /bin, /sbin, Apple’s items in /Library, and the Preboot, Recovery and VM volumes.',
        ],
      },
      {
        id: 'look-safely',
        title: 'Look around safely',
        paragraphs: [
          'In Finder, choose Go → Computer and open Macintosh HD to see the top level; press Shift-Command-Period to show hidden items and again to hide them. In Terminal, ls -la / lists the same folders. Looking changes nothing. Deleting outside your home folder is where mistakes happen, so measure first and use the Trash.',
          'ClearDisk’s storage map shows the whole disk as nested blocks, so you can see which of these zones holds the space before opening any folder. It shows protected system folders for context but does not offer them for removal.',
        ],
      },
    ],
    questions: [
      {
        q: 'Why does my Mac show one Macintosh HD when there are actually two volumes?',
        a: 'Since macOS Catalina, the operating system runs on a separate read-only system volume also named Macintosh HD, while your files live on Macintosh HD - Data. macOS joins them with firmlinks so folders like Applications and Users appear together, even though Finder just shows both as Macintosh HD.',
      },
      {
        q: 'Which folders on my Mac are actually safe for me to clean up?',
        a: 'Documents and media in your home folder, Downloads, apps you installed in Applications, and package caches in dot folders are yours to manage directly. Folders like ~/Library/Caches deserve a check of which app owns them first, while System and private should be left alone entirely.',
      },
      {
        q: "Why can't I delete something inside the /System folder even with an administrator password?",
        a: 'Because /System lives on the read-only, cryptographically sealed system volume, and Apple says those resources must not be modified. That volume is fixed by your macOS version, so nothing there is meant to be deleted by users.',
      },
      {
        q: 'Is it safe to look through hidden Unix folders like /private and /usr?',
        a: "Yes, just looking changes nothing. You can view them with Finder's Shift-Command-Period shortcut to show hidden items, or with ls -la / in Terminal; the risk is only in deleting things outside your home folder, which is where mistakes happen.",
      },
    ],
    related: [
      'remove-language-files-mac',
      'show-library-folder-mac',
      'show-hidden-files-mac',
      'macos-storage-category-size',
      'private-var-folders-mac',
    ],
    sources: [fileSystemBasics, readOnlyVolume, signedVolume],
  },
  {
    slug: 'remove-language-files-mac',
    title: 'Removing language files on Mac: why it’s a bad idea',
    description:
      'Removing unused language files from Mac apps breaks their code signatures, comes back with every update and saves less than it seems. What to do instead.',
    summary:
      'Stripping unused localizations (.lproj folders) out of apps used to be a popular space saver. On current macOS it invalidates the app’s code signature, updates put the files back, and the saving is usually small. Leave app bundles intact and free space elsewhere.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-language-files-are',
        title: 'What language files are',
        paragraphs: [
          'A Mac app is a bundle: a folder that Finder shows as a single file. Inside, Contents/Resources holds a folder ending in .lproj for each language the app supports, containing its translated text and sometimes localized images. Apple’s bundle guide describes this layout. macOS picks the folder that matches your preferred languages and ignores the rest. Frameworks and helpers inside the bundle often carry their own .lproj folders too, which is why stripping tools had to walk the whole app.',
          'Years ago, when disks were small and apps were not signed, deleting the unused folders was a common tweak. Utilities existed to do it in bulk. The idea still circulates, but macOS has changed underneath it.',
        ],
      },
      {
        id: 'breaks-signatures',
        title: 'Why it breaks apps now',
        paragraphs: [
          'Apple’s code signing technote says signatures made in OS X Mavericks and later always seal all files in a bundle, that it is no longer possible to exclude parts of a bundle from the signature, and that bundles should be treated as read-only once signed. Removing a .lproj folder is a change to sealed content, so the app’s signature no longer matches.',
          'The same technote spells out the consequences: Gatekeeper can reject the app, and macOS services that rely on a valid code identity fail. What you see depends on the app, from warnings on launch to features that quietly stop working. Apple’s own apps live on the sealed system volume and can’t be modified at all.',
        ],
      },
      {
        id: 'updates-restore-them',
        title: 'Updates put them back',
        paragraphs: [
          'An app update replaces the bundle with a complete, freshly signed copy, languages included. The space you saved disappears at the next update, and a stripping tool would have to run again, breaking the signature again. Across a whole Applications folder that is a lot of churn for a figure that keeps resetting.',
          'Measured honestly, the saving varies: a large office suite can carry a noticeable amount of localized material, while most apps carry little. Either way it is usually small next to caches, old device backups, downloads or media, which you can remove without touching any app.',
        ],
      },
      {
        id: 'measure',
        title: '1. Measure before you believe the saving',
        paragraphs: [
          'If you are curious, measure one app. The first command totals the top-level language folders inside a bundle; replace AppName with the app’s name. The second ranks your largest apps, which is the more useful list: an app you never use is worth far more space than another app’s translations. Both commands only read.',
          'If you already stripped languages from an app in the past, the third command checks its signature. An error means the bundle has been modified; reinstall the app from the App Store or the developer to get a clean, signed copy.',
        ],
        code: [
          'du -shc /Applications/AppName.app/Contents/Resources/*.lproj | tail -1',
          'du -sh /Applications/*.app 2>/dev/null | sort -h | tail -10',
          'codesign --verify --deep --strict /Applications/AppName.app',
        ],
      },
      {
        id: 'do-this-instead',
        title: '2. Do this instead',
        paragraphs: [
          'If the goal is an app in a different language, use the supported setting: Apple’s guide says to open System Settings → General → Language & Region and go to Applications, then choose an app and a language. Nothing is removed and nothing breaks.',
          'If the goal is space, uninstall apps you no longer use, clear the Downloads folder, review large files and look at what System Data is made of. Each of those has a guide below, and each recovers space without modifying signed software. If an app misbehaves after an old language cleanup, reinstalling it is the fix; re-signing someone else’s app yourself is not a substitute.',
        ],
      },
    ],
    questions: [
      {
        q: 'Can I delete unused language folders from apps to save space on my Mac?',
        a: "It's not a good idea on current macOS. Removing a .lproj folder changes a signed app bundle, so its code signature no longer matches, and Gatekeeper can reject the app or macOS services relying on a valid code identity can fail.",
      },
      {
        q: 'If I stripped languages from an app in the past, will an update fix it?',
        a: 'Yes, an app update replaces the whole bundle with a complete, freshly signed copy including all languages, so the space you saved disappears at the next update anyway, and a stripping tool would have to run again and break the signature again.',
      },
      {
        q: 'How much space do language files in apps actually take up?',
        a: "It varies. A large office suite can carry a noticeable amount of localized material, but most apps carry little, and either way it's usually small next to caches, old device backups, downloads or media.",
      },
      {
        q: 'How do I make an app open in a different language without breaking it?',
        a: 'Use the supported setting instead of deleting files: open System Settings, General, Language & Region, go to Applications, then choose the app and a language. Nothing is removed and nothing breaks.',
      },
    ],
    related: [
      'uninstall-apps-on-mac',
      'free-up-space-on-mac',
      'find-large-files-on-mac',
      'mac-folder-structure-explained',
    ],
    sources: [
      {
        label: 'Apple Developer: macOS code signing in depth (TN2206)',
        url: 'https://developer.apple.com/library/archive/technotes/tn2206/_index.html',
      },
      {
        label: 'Apple: change the language your Mac uses',
        url: 'https://support.apple.com/guide/mac-help/change-the-language-your-mac-uses-mh26684/mac',
      },
      {
        label: 'Apple Developer: bundle structures',
        url: 'https://developer.apple.com/library/archive/documentation/CoreFoundation/Conceptual/CFBundles/BundleTypes/BundleTypes.html',
      },
    ],
  },
];
