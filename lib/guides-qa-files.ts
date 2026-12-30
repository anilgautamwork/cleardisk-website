import type { Guide } from './guides.ts';

export const fileQaGuides: Guide[] = [
  {
    slug: 'google-chrome-taking-up-space-mac',
    title: 'Google Chrome Taking Up Space on Mac? Clear Profile',
    h1: 'Google Chrome taking up space on Mac: what to clear',
    description:
      'Why Google Chrome takes up gigabytes of space on Mac: measure profiles, site storage, extensions, cache and OptGuideOnDeviceModel, then clear them safely.',
    summary:
      'Chrome’s disk usage on Mac splits between ~/Library/Application Support/Google/Chrome (profiles, site storage, extensions, and the OptGuideOnDeviceModel AI weights) and ~/Library/Caches/Google/Chrome (cached images and files). Measure both folders first, then clear site data from chrome://settings/content/all, clear cached files in Delete browsing data, and remove unused profiles.',
    published: '2026-09-24',
    updated: '2026-10-24',
    sections: [
      {
        id: 'memory-versus-storage',
        title: 'Is Chrome using disk storage or RAM?',
        paragraphs: [
          'This guide covers files stored on your disk. If Activity Monitor shows high memory use while Chrome is running, start with its tabs and extensions instead of deleting your profile. The browser memory guide walks through Chrome Task Manager and Memory Saver.',
        ],
        links: [
          {
            label: 'Chrome using too much memory on Mac',
            href: '/blog/chrome-using-too-much-memory-mac',
          },
        ],
      },
      {
        id: 'where-chrome-keeps-files',
        title: 'Where Chrome keeps its files',
        paragraphs: [
          'Chrome keeps almost everything in its user data folder, ~/Library/Application Support/Google/Chrome. Each profile is a subfolder: Default for the first one, then Profile 1, Profile 2 and so on, and the numbers don’t have to be consecutive. History, bookmarks, passwords and settings are small. The large parts are usually what websites store on your Mac: the Service Worker folder, including the CacheStorage web apps use for offline copies, plus IndexedDB, File System and Local Storage. Installed extensions sit in each profile’s Extensions folder.',
          'Two things live outside the profiles. The top of the same folder holds components Chrome shares between profiles, such as OptGuideOnDeviceModel, the on-device AI model, which can be several gigabytes by itself. The cache that Chrome calls “Cached images and files” is in a separate folder, ~/Library/Caches/Google/Chrome, again with one subfolder per profile, as Chromium’s documentation describes. The app in /Applications is a third, usually smaller, share.',
        ],
      },
      {
        id: 'measure-first',
        title: '1. Measure the folders before clearing anything',
        paragraphs: [
          'These commands only read. The first gives the two totals. The second lists everything at the top of the user data folder from smallest to largest, so you can see whether one profile, the AI model or something else accounts for most of it. The last two look inside a single profile at the usual large folders; replace Default with the profile folder you want to check.',
          'To match a folder name with a profile, open that profile’s window, type chrome://version in the address bar and read the Profile Path line. ClearDisk’s free scan shows the same folders by path and size, but the clearing itself is best done from Chrome, as below. Measure again after each change; Chrome writes to these folders while it runs, so small differences are normal.',
        ],
        code: [
          'du -sh "$HOME/Library/Application Support/Google/Chrome" "$HOME/Library/Caches/Google/Chrome"',
          'du -sh "$HOME/Library/Application Support/Google/Chrome"/* 2>/dev/null | sort -h',
          'cd "$HOME/Library/Application Support/Google/Chrome/Default"',
          'du -sh "Service Worker" IndexedDB Extensions',
        ],
      },
      {
        id: 'delete-site-storage',
        title: '2. Delete stored data for the sites that use the most',
        paragraphs: [
          'Site storage is usually where the gigabytes are, and Chrome can show it per site. Type chrome://settings/content/all in the address bar, or open Settings from the three-dot menu and choose Privacy and security → Site settings → View permissions and data stored across sites. Sort the list by Data stored to bring the heaviest sites to the top.',
          'Open a site you recognize and delete its data. That removes its cookies, offline copies, databases and permissions, so you’ll be signed out of that site, and any offline mail, documents or media it kept will download again when you next use it. The confirmation mentions it when the site also has an installed web app. Delete all data does the same for every site at once, which is rarely what you want when only a handful are large.',
        ],
      },
      {
        id: 'cache-scope',
        title: '3. Clear the cache without signing out',
        paragraphs: [
          'Chrome’s Delete browsing data dialog mixes categories with very different costs. Cached images and files is the folder in ~/Library/Caches: pages load a little slower for a while and nothing else changes, so it’s the safe choice when you only want space. Cookies and other site data is the same site storage as step 2, for every site in the time range. Google lists web storage and IndexedDB data under it, and it signs you out of most websites.',
          'For space, choose All time as the range, select Cached images and files only, and confirm. The browser cache guide walks through the dialog in Safari, Chrome and Firefox. Each profile has its own cache and site storage, so repeat this in each profile window you want to trim. The cache refills as you browse; that is its job, not a sign that clearing failed.',
        ],
      },
      {
        id: 'profiles-and-extensions',
        title: '4. Remove profiles and extensions you don’t use',
        paragraphs: [
          'An old profile keeps its own history, cache, site storage and extensions. To remove one, choose Profile at the top right of a Chrome window, then Manage Chrome profiles; on the profile you want to remove, choose More → Delete and confirm. Google’s help is direct that the profile’s bookmarks, history, passwords and other settings are erased from the computer, so open the profile and export anything you still need first.',
          'Extensions are smaller, but each keeps code and data in every profile that has it. Review chrome://extensions in each profile and remove the ones you no longer use.',
          'Leave two things alone. Don’t delete folders inside Google Chrome.app: after an update you may see two version folders there, and Chrome manages them; changing an app bundle also breaks its code signature. And don’t move the whole Chrome data folder to the Trash as a cleanup step. That resets Chrome, and bookmarks or passwords that weren’t synced go with it.',
        ],
      },
      {
        id: 'memory-vs-disk-cache',
        title: 'Memory cache vs disk cache',
        paragraphs: [
          'In DevTools’ Network panel, the Size column shows “(memory cache)” or “(disk cache)” for responses Chrome didn’t fetch from the network. Memory cache is a copy Chrome holds in RAM while it’s running; it uses no disk space and is gone when the tab or browser closes. Disk cache is the folder in ~/Library/Caches/Google/Chrome, which survives restarts and is what Cached images and files clears.',
          'Chrome chooses between them; there is no setting to prefer one. Neither is the same as Cache Storage, which a site’s own code writes through the Cache API and which lives with that site’s data in the profile folder. Google’s DevTools documentation treats the two as separate systems. To remove Cache Storage, delete the site’s data as in step 2; clearing the cache won’t touch it.',
        ],
      },
    ],
    questions: [
      {
        q: "What's actually using up all the space in Chrome on my Mac?",
        a: "It's usually site storage: the Service Worker, IndexedDB, File System, and Local Storage data that websites save on your Mac, kept inside each profile in ~/Library/Application Support/Google/Chrome, separate from the smaller cache folder.",
      },
      {
        q: "Does clearing Chrome's cache sign me out of websites?",
        a: 'No, choosing only "Cached images and files" in the Delete browsing data dialog just makes pages load a little slower for a while and doesn\'t sign you out. "Cookies and other site data" is the option that does that, since it clears the same site storage as deleting a site\'s data individually.',
      },
      {
        q: 'What happens if I delete an old Chrome profile I no longer use?',
        a: "That profile's bookmarks, history, passwords, and other settings are erased from the computer, per Google's help, so export anything you still need before deleting it through Manage Chrome profiles.",
      },
      {
        q: 'Is it safe to delete files inside the Google Chrome app itself to save space?',
        a: "No, don't delete folders inside Google Chrome.app. Chrome manages its own version folders after updates, and changing an app bundle also breaks its code signature.",
      },
    ],
    related: [
      'chrome-on-device-ai-model-mac',
      'clear-browser-cache-mac',
      'application-support-folder-mac',
      'library-caches-folder-mac',
    ],
    sources: [
      {
        label: 'Chromium: user data directory locations',
        url: 'https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md',
      },
      {
        label: 'Google: delete browsing data in Chrome',
        url: 'https://support.google.com/chrome/answer/2392709?hl=en&co=GENIE.Platform%3DDesktop',
      },
      {
        label: 'Google: manage Chrome profiles',
        url: 'https://support.google.com/chrome/answer/2364824?hl=en',
      },
    ],
  },
  {
    slug: 'chrome-on-device-ai-model-mac',
    title: 'What is Chrome’s OptGuideOnDeviceModel folder on Mac?',
    description:
      'OptGuideOnDeviceModel holds weights.bin, the Gemini Nano model Chrome runs on your Mac. See its size, why it downloaded, and how to remove it for good.',
    summary:
      'OptGuideOnDeviceModel is where Chrome keeps Gemini Nano, the generative AI model it runs on your Mac for features such as writing help and scam warnings; weights.bin is the model itself. To remove it and keep it from returning, turn off On-device AI in Chrome’s settings. Chrome deletes the files and won’t download them again while the setting is off.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-it-is',
        title: 'What the folder and weights.bin are',
        paragraphs: [
          'The folder sits at the top of Chrome’s data folder, ~/Library/Application Support/Google/Chrome/OptGuideOnDeviceModel, not inside a profile, so every Chrome profile in your macOS account shares one copy. Inside is a folder named for the model version, and in it weights.bin, the model’s weights, which make up nearly all of the size, along with a manifest and a few smaller cache files. On the Mac used to check this guide the folder was about 4 GB; Google says the size changes as Chrome updates the model.',
          'The model is Gemini Nano. Google’s Chrome Help lists the features that use on-device models: help writing or rephrasing text, scam warnings, page summaries and tab organization. Websites can also use it through Chrome’s built-in AI APIs. Nearby folders such as OptGuideOnDeviceClassifierModel and OnDeviceHeadSuggestModel hold other, much smaller models that Chrome manages the same way.',
        ],
      },
      {
        id: 'check-it',
        title: '1. Check whether you have it, and how big it is',
        paragraphs: [
          'The first command gives the folder’s size; the second shows which model version is installed. Both only read. If the folder doesn’t exist, Chrome hasn’t downloaded the model in this macOS account.',
          'Chrome also has a status page: type chrome://on-device-internals in the address bar. Google’s developer documentation points to it for the model’s current state and size. It is a diagnostic page meant for developers, so treat it as information rather than a place to change settings.',
        ],
        code: [
          'du -sh "$HOME/Library/Application Support/Google/Chrome/OptGuideOnDeviceModel"',
          'ls "$HOME/Library/Application Support/Google/Chrome/OptGuideOnDeviceModel"',
        ],
      },
      {
        id: 'why-it-downloaded',
        title: 'Why it appeared, and why it can come and go',
        paragraphs: [
          'Chrome downloads the model in the background when a Mac meets Google’s requirements, so it’s ready before a feature needs it. Google’s help lists an unmetered network connection, roughly 20 GB of free disk space and enough device performance. The developer documentation is more specific: macOS 13 or later, at least 22 GB free on the volume that holds your Chrome profile, and either a GPU with more than 4 GB of video memory or 16 GB of RAM with at least four CPU cores.',
          'Chrome also removes the model on its own. Google’s developer documentation says that if free space falls below 10 GB after the download, the model is removed, and it downloads again once the requirements are met. On a Mac that hovers around those numbers, the folder can disappear and return, which looks like a mystery file coming back. That is Chrome’s designed behavior, not a sign of anything wrong.',
        ],
      },
      {
        id: 'turn-off-on-device-ai',
        title: '2. Turn off On-device AI to remove it',
        paragraphs: [
          'Open the three-dot menu, choose Settings, then AI Innovations, and turn off On-device AI. That is the path in Google’s Chrome Help; if your version places it elsewhere, type “on-device” into the search field at the top of Settings. Google says turning it off deletes the on-device model files, stops the features that depend on them, and keeps Chrome from downloading them again while the setting is off.',
          'The setting applies per user and per device, so repeat it in each macOS account and on each Mac where you want the model gone. Afterwards, quit and reopen Chrome and run the size command again. Turning the setting back on allows the download again when your Mac meets the requirements.',
        ],
      },
      {
        id: 'manual-delete',
        title: 'Why deleting weights.bin yourself isn’t the fix',
        paragraphs: [
          'Moving the folder to the Trash does recover the space once the Trash is emptied, but Google’s help says locating and deleting the model files manually is not recommended and may not prevent future downloads, which the setting controls. With On-device AI still on and enough free space, expect Chrome to fetch the model again.',
          'If you have already deleted it, turn the setting off now so the download doesn’t repeat. Leave the neighboring model folders and the rest of Chrome’s data folder alone; the Chrome storage guide covers the parts you can clear from Chrome itself.',
        ],
      },
      {
        id: 'managed-macs',
        title: '3. On managed Macs, use the policy',
        paragraphs: [
          'Administrators can control the download with the Chrome Enterprise policy GenAILocalFoundationalModelSettings, supported on Mac from Chrome 124. Set to 0, or left unset, Chrome downloads the model automatically. Set to 1, Chrome doesn’t download it and deletes a copy that is already there. On a Mac, Chrome policies are normally delivered in a configuration profile through device management.',
          'Google’s policy text also mentions ComponentUpdatesEnabled. Turning that off stops the download too, but it also disables updates for every other Chrome component that isn’t security-critical, so it’s a blunter tool than the dedicated policy. On a personal Mac, the On-device AI switch is the simpler route.',
        ],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete the OptGuideOnDeviceModel folder on Mac?',
        a: "Moving the folder to the Trash frees the space, but Google says deleting the files manually isn't recommended and won't stop them coming back. If On-device AI stays on and there's enough free space, Chrome downloads the model again, so turn off On-device AI in Chrome's settings instead.",
      },
      {
        q: 'Why does Chrome keep re-downloading OptGuideOnDeviceModel?',
        a: "Chrome downloads Gemini Nano in the background whenever a Mac meets Google's requirements for network, free space and performance, so the folder can disappear and return on its own. Google's documentation says the model is removed if free space drops below 10 GB after download, then downloads again once requirements are met.",
      },
      {
        q: 'How do I stop Chrome downloading the on-device AI model?',
        a: "Open Chrome's three-dot menu, go to Settings, then AI Innovations, and turn off On-device AI. Google says this deletes the model files, stops the features that use them, and keeps Chrome from downloading them again while the setting stays off.",
      },
      {
        q: "What is weights.bin in Chrome's Application Support folder?",
        a: "weights.bin is the weights file for Gemini Nano, the generative AI model Chrome runs on your Mac for features like writing help, scam warnings and page summaries. It sits inside the OptGuideOnDeviceModel folder and makes up nearly all of that folder's size, about 4 GB on the Mac checked for this guide.",
      },
    ],
    related: [
      'google-chrome-taking-up-space-mac',
      'application-support-folder-mac',
      'find-what-is-filling-disk-mac',
      'mac-storage-full',
    ],
    sources: [
      {
        label: 'Google: manage on-device generative AI models in Chrome',
        url: 'https://support.google.com/chrome/answer/16961953?hl=en',
      },
      {
        label: 'Google: built-in AI hardware and storage requirements',
        url: 'https://developer.chrome.com/docs/ai/get-started',
      },
      {
        label: 'Chrome Enterprise: GenAILocalFoundationalModelSettings policy',
        url: 'https://chromeenterprise.google/policies/#GenAILocalFoundationalModelSettings',
      },
    ],
  },
  {
    slug: 'move-files-to-trash-terminal-mac',
    title: 'Move Files to Trash from Terminal on Mac (Built-In trash)',
    h1: 'How to move files to Trash from Terminal on Mac',
    description:
      'Move files to the Trash from Terminal on Mac using the built-in /usr/bin/trash command on macOS 15+, check exit status, or reveal items in Finder safely.',
    summary:
      'On macOS 15 and later, run the built-in /usr/bin/trash -v -s command with a quoted path to move files or folders to the Trash from Terminal instead of deleting them permanently with rm. On earlier macOS versions, run open -R to reveal the item in Finder and press Command-Delete.',
    published: '2026-09-24',
    updated: '2026-10-16',
    sections: [
      {
        id: 'built-in-trash',
        title: '1. Check the command and the file before moving it',
        paragraphs: [
          'Apple’s installed trash manual says the command first appeared in macOS 15.0. Check /usr/bin/trash directly so a shell alias or a separately installed tool cannot silently change which program these examples use. If the check prints “Use Finder instead”, skip to the Finder fallback below.',
          'The examples assume Old report.pdf is in your current folder. Run pwd and ls first, then replace the example with the exact item you have reviewed. The ./ prefix makes a relative filename unambiguous even when its name starts with a hyphen; double quotes keep spaces in one argument. A folder includes everything inside it, so open it before choosing to remove it.',
        ],
        code: [
          'if [ -x /usr/bin/trash ]; then\n  printf "Built-in trash is available\\n"\nelse\n  printf "Use Finder instead\\n"\nfi',
          'pwd\nls -ld "./Old report.pdf"',
        ],
      },
      {
        id: 'move-and-check',
        title: '2. Move the selected item and check the result',
        paragraphs: [
          'Run the following only after checking the item above. -v prints details; -s stops on a failed move and returns an error. Check the status immediately, before running another command. A nonzero result means you need to read the error, not retry with sudo or switch to rm.',
          'A batch is not a transaction. Earlier items may already have moved before a later one fails; -s does not roll them back. Open the Trash in Finder and compare it with the source folder before retrying any remaining items. Moving to Trash usually leaves the data on the same volume, so this is not a promise that free disk space will increase.',
        ],
        code: [
          '/usr/bin/trash -v -s "./Old report.pdf"\nprintf "Exit status: %s\\n" "$?"',
        ],
        items: [
          'Expected success: the source item disappears and is visible in Finder’s Trash. Review its name and contents there before emptying anything.',
          'Missing path: correct the spelling or current folder. In our macOS 27.0.1 fixture check, a missing first path returned status 5 and -s left the second test file untouched. That is an observed example, not a portable list of exit codes.',
          'Permission or privacy error: use Finder to inspect the item and the permissions you already have. Do not disable security or broaden disk access just to list the Trash.',
          'Partial batch: keep the error output and review both locations. Never treat the whole batch as unchanged after a failure.',
        ],
      },
      {
        id: 'restore-and-limits',
        title: '3. Keep a way to recover the item',
        paragraphs: [
          'Click the Trash in the Dock. If Finder offers File → Put Back, use it; otherwise drag the item to a folder you choose. Do not assume that every command-line trash tool preserves the same restoration metadata. We tested the missing-path failure above, not successful restoration or external-volume behavior.',
          'Apple notes that Finder can automatically remove local items after 30 days if that setting is enabled. Items trashed from iCloud Drive are removed after 30 days regardless of that Finder setting. Emptying Trash removes the ordinary recovery path. Keep a separate backup for anything important, and do not empty the Trash as part of testing these instructions.',
          'For a file in an iCloud-synced folder, deletion can propagate to other devices. If your goal is to keep the cloud file and remove only its local download, use Finder’s iCloud Remove Download action where available instead of trashing it.',
        ],
      },
      {
        id: 'finder-osascript',
        title: 'On older macOS, reveal the item in Finder',
        paragraphs: [
          'If /usr/bin/trash is unavailable, reveal the exact item in Finder with open -R, review the selection, and choose File → Move to Trash or press Command-Delete. The command below only reveals the item; it does not delete it.',
          'Finder automation through osascript is another possible approach, but it introduces Automation permission and path-escaping requirements. This fallback works without granting Terminal control of Finder. If Finder cannot trash the item, investigate its location and the specific error rather than bypassing the failure.',
        ],
        code: ['open -R "./Old report.pdf"'],
      },
      {
        id: 'homebrew-tools',
        title: 'If you already use a Homebrew trash tool',
        paragraphs: [
          'Homebrew’s trash formula is separate from /usr/bin/trash. Its formula page marks it keg-only because macOS provides similar software, so installing it does not necessarily make it the command your shell runs. Check the chosen tool’s own help and installation path before using it; do not assume Apple’s -s flag or exit behavior applies.',
          'You do not need to install a package for this task on a Mac that already has /usr/bin/trash. On an older Mac, Finder is the simplest fallback if you do not already maintain command-line tools.',
        ],
      },
      {
        id: 'dont-alias-rm',
        title: 'Keep rm and trash as separate commands',
        paragraphs: [
          'rm removes directory entries without moving items to Finder’s Trash. An alias can behave differently in scripts, other shells or another machine, and the two commands do not share all their flags. Use trash explicitly when you want Trash behavior. Do not replace a failed trash operation with rm -rf.',
          'These instructions cover selecting and moving known items. They do not identify which caches, app data or system folders are safe to remove. The linked storage and permissions guides cover those decisions separately.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I move a file to the Trash using Terminal on Mac?',
        a: 'On macOS 15 or later, first review the file path, then use /usr/bin/trash -v -s with that quoted path. Check the exit status immediately and confirm the item in Finder’s Trash. On older versions, reveal it with open -R and use Finder’s Move to Trash action.',
      },
      {
        q: 'Does -s undo a partly completed trash command?',
        a: 'No. It stops on a failed move, but earlier items can already be in the Trash. Check the source folder and Finder’s Trash before retrying the items that remain.',
      },
      {
        q: 'Is it safe to alias rm to trash on Mac?',
        a: 'Keep the commands separate. Their flags and behavior differ, and an alias does not protect scripts or other environments. Use trash by name when you want items moved to the Trash.',
      },
      {
        q: 'Why can’t I list ~/.Trash in Terminal on Mac?',
        a: 'macOS privacy controls can restrict Terminal access, but the error alone does not diagnose every failure. Open the Trash in Finder to check the result. You do not need to broaden Terminal’s permissions merely to confirm a trashed item.',
      },
    ],
    related: [
      'delete-immediately-skip-trash-mac',
      'operation-not-permitted-terminal-mac',
      'recover-files-from-trash-mac',
      'delete-files-on-mac',
    ],
    sources: [
      {
        label: 'Apple: delete files and folders on Mac',
        url: 'https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac',
      },
      {
        label: 'Homebrew: trash formula',
        url: 'https://formulae.brew.sh/formula/trash',
      },
    ],
  },
  {
    slug: 'delete-immediately-skip-trash-mac',
    title: 'How to skip the Trash when deleting files on Mac',
    description:
      'Skip the Trash on Mac with Option-Command-Delete or File → Delete Immediately, what you can’t undo afterwards, and why snapshots can delay the free space.',
    summary:
      'Select the item in Finder and press Option-Command-Delete, or hold Option and choose File → Delete Immediately. Finder asks you to confirm, then deletes it without passing through the Trash, so there is no Put Back. Only a backup can bring it back.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'delete-immediately',
        title: '1. Delete an item immediately from any Finder window',
        paragraphs: [
          'Select the files or folders, then press Option-Command-Delete. The menu route is the same command: open the File menu and hold Option, and Move to Trash changes to Delete Immediately. Finder shows a confirmation; click Delete to go ahead. Apple’s published shortcut list covers Command-Delete and the Empty Trash shortcuts but not this one, which Finder shows in its File menu while Option is held.',
          'This is the right tool when you’re certain and the Trash itself is in the way: a very large file on a nearly full disk, or files on an external drive whose own Trash you don’t want to fill. For everyday deleting, Command-Delete and the Trash give you a way back at no cost. Delete Immediately also works on folders, and everything inside goes with them, including files you may never have looked at, so open a folder and check it first.',
        ],
      },
      {
        id: 'empty-trash-options',
        title: '2. Remove items that are already in the Trash',
        paragraphs: [
          'Apple documents two ways to finish the job. To remove one item, open the Trash, Control-click the item, choose Delete Immediately and confirm. To remove everything, click Empty in the Trash window or choose Finder → Empty Trash; Shift-Command-Delete does the same from the keyboard.',
          'The warning before emptying can be skipped: hold Option as you click Empty or choose Empty Trash, or press Option-Shift-Command-Delete. To stop it for good, choose Finder → Settings → Advanced and turn off “Show warning before emptying the Trash.” Keep the warning if you share the Mac or delete in bulk.',
        ],
      },
      {
        id: 'what-is-irreversible',
        title: 'What you can’t undo afterwards',
        paragraphs: [
          'Apple’s warning is plain: items emptied from the Trash are permanently deleted. Delete Immediately reaches the same result without the Trash stage, so Put Back and dragging the item out are no longer options. The same is true of rm in Terminal and of apps whose delete commands bypass the Trash.',
          'What remains is anything outside Finder’s reach. A Time Machine backup made before the deletion can restore the file, and so can a local snapshot if the deletion was recent. Files deleted from iCloud Drive may still be in Recently Deleted on iCloud.com, and Dropbox, Google Drive and OneDrive keep their own deleted-files history. The recovery guide covers each route.',
        ],
      },
      {
        id: 'snapshots-and-space',
        title: 'Why the space may not show up straight away',
        paragraphs: [
          'When Time Machine is set up, it saves a local snapshot of the startup disk about every hour and keeps each for 24 hours, according to Apple. A file deleted after a snapshot was taken still has its data held by that snapshot until the snapshot goes. That is also why a very recent deletion can sometimes be restored.',
          'Apple says the Mac counts snapshot space as available and deletes snapshots as they age or when space is needed, so Finder usually reports the gain. Terminal tools such as df can show less free space until the snapshot is removed. The snapshots guide explains how to check them; don’t delete more files just because df and Finder disagree.',
        ],
      },
      {
        id: 'other-tools',
        title: '3. Know which other tools skip the Trash',
        paragraphs: [
          'rm in Terminal never uses the Trash, and neither does find with -delete. For the Terminal equivalent of Move to Trash, macOS 15 and later include a trash command; the Terminal guide covers it and the alternatives for older versions.',
          'Cleanup apps often offer both routes. ClearDisk’s review dialog has Move to Trash and Remove Permanently; the permanent option needs you to type delete, skips the Trash and cannot be undone. Whatever the tool, the safe order is the same: review the selection, move it to the Trash, check nothing you need is missing, then empty it.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I delete a file permanently on Mac without using the Trash?',
        a: "Select the item in Finder and press Option-Command-Delete, or hold Option and choose File then Delete Immediately. Finder asks you to confirm, then deletes the item without moving it through the Trash, so there's no Put Back afterward.",
      },
      {
        q: 'Can I recover a file after using Delete Immediately on Mac?',
        a: 'Not through Finder, since Delete Immediately and emptying the Trash both permanently remove the item, leaving no Put Back option. A Time Machine backup made beforehand, or a recent local snapshot, can still restore it if one exists.',
      },
      {
        q: "Why doesn't my Mac show more free space right after deleting files?",
        a: 'Time Machine saves an hourly local snapshot of the startup disk and keeps each for 24 hours, and a file deleted after a snapshot was taken still has its data held by that snapshot. macOS counts snapshot space as available and removes snapshots as they age, so Finder usually reports the gain even if df shows less right away.',
      },
      {
        q: 'How do I stop the warning before emptying the Trash on Mac?',
        a: 'Hold Option while clicking Empty or choosing Empty Trash, or press Option-Shift-Command-Delete, to skip the warning once. To turn it off for good, go to Finder then Settings then Advanced and turn off Show warning before emptying the Trash.',
      },
    ],
    related: [
      'delete-files-on-mac',
      'recover-files-from-trash-mac',
      'time-machine-snapshots',
      'move-files-to-trash-terminal-mac',
    ],
    sources: [
      {
        label: 'Apple: delete files and folders on Mac',
        url: 'https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac',
      },
      {
        label: 'Apple: Mac keyboard shortcuts',
        url: 'https://support.apple.com/en-us/102650',
      },
      {
        label: 'Apple: about Time Machine local snapshots',
        url: 'https://support.apple.com/en-us/102154',
      },
    ],
  },
  {
    slug: 'operation-not-permitted-terminal-mac',
    title: 'Fix “Operation Not Permitted” in Terminal on Mac (FDA)',
    h1: 'How to fix “Operation not permitted” in Terminal on Mac',
    description:
      'Fix “Operation not permitted” in Terminal on Mac: grant Full Disk Access in Privacy & Security, unlock uchg files in Finder, and check SIP system folders.',
    summary:
      '“Operation not permitted” in Mac Terminal usually means macOS TCC privacy controls blocked your terminal app from reading a protected folder like ~/.Trash, a file has the user-immutable (uchg) lock set, or System Integrity Protection protects the path. Grant Terminal Full Disk Access in System Settings → Privacy & Security for user folders, or unlock the file in Finder Get Info.',
    published: '2026-09-24',
    updated: '2026-10-09',
    sections: [
      {
        id: 'what-it-means',
        title: 'What the message actually means',
        paragraphs: [
          'If ls ~/.Trash returns “Operation not permitted,” app privacy access is one thing to check. Owning a folder does not, by itself, give Terminal access through macOS privacy controls. Record the exact path and whether you were listing, copying or deleting: the message alone does not identify which protection blocked the operation.',
          'For a privacy-access denial, sudo does not solve the problem. It changes the user running a command, not the app’s privacy authorization. Your Trash is one location where this can occur; Apple’s description of Full Disk Access names others, including Mail, Messages and Safari data and Time Machine backups. Desktop, Documents, Downloads and removable drives work differently: macOS asks the first time an app tries to use them.',
        ],
      },
      {
        id: 'grant-full-disk-access',
        title: '1. Check the app’s privacy access',
        paragraphs: [
          'For Desktop, Documents or Downloads, check the terminal app under System Settings → Privacy & Security → Files & Folders first. If your task requires broader access to protected data, open Full Disk Access in the same settings pane. Click the add button (+), go to Applications → Utilities, select Terminal and click Open, then make sure its switch is on. macOS asks for your password or Touch ID. On macOS 12 and earlier, the same list is in System Preferences → Security & Privacy → Privacy.',
          'Quit Terminal completely and open it again; the change applies after a relaunch, and System Settings may offer to quit it for you. If you use a different terminal, such as iTerm2 or the one built into VS Code, check that app instead, because access is associated with the app hosting the command. If a managed Mac prevents changes, ask its administrator rather than bypassing the restriction.',
        ],
      },
      {
        id: 'check-again',
        title: '2. Test with a read-only command',
        paragraphs: [
          'After relaunching Terminal, test access without changing files. Do not automatically repeat a deletion or other modifying command. Both lines below only read: the first lists what is in your Trash, the second shows how much space it uses. A directory listing indicates that this app can read that location at that moment. If du prints a total alongside an access error, that total is incomplete. Neither result proves that you can safely delete the contents. Items in the Trash still occupy space until permanently removed; review them in Finder first.',
          'If you only wanted a look, you may not need Terminal at all: the Trash in the Dock shows the same files, and Finder shows hidden items with Shift-Command-Period. The hidden-files guide covers the other dot folders you’re likely to look at next.',
        ],
        code: ['ls -la ~/.Trash', 'du -sh ~/.Trash'],
      },
      {
        id: 'sip-read-only',
        title: 'Why system folders stay read-only even then',
        paragraphs: [
          'Full Disk Access lets Terminal read your data; it doesn’t make macOS itself writable. System Integrity Protection restricts changes to protected parts of macOS, including /System and /usr/bin, even for root. Some locations remain writable for third-party software; do not infer that every path underneath /var or /usr has identical rules. The system itself also sits on a signed, read-only volume.',
          'So “Operation not permitted” when you try to change something under /System or /usr/bin is expected, with or without sudo. Use ls -lOd to inspect a protected directory itself. A restricted flag is one clue; csrutil status reports whether SIP is enabled. These checks do not identify every possible access restriction. Don’t disable SIP to delete system files: it lowers the Mac’s protection, and those files are managed by macOS updates.',
        ],
        code: ['ls -lOd /System /usr/bin', 'csrutil status'],
      },
      {
        id: 'other-causes',
        title: 'Check a file lock before changing app permissions',
        paragraphs: [
          'If reading works but editing a particular file fails, select it in Finder and choose File → Get Info. Check Locked. In Terminal, ls -lO followed by a quoted file path shows file flags; uchg means the user-immutable flag is set. Unlock only a file you own and intend to change. A file lock is different from an app privacy denial.',
          'On October 9, 2026, we created a disposable text file on macOS 27.0.1 and set its user-immutable flag. Finder showed Locked checked, and an attempted append returned “operation not permitted.” The original text remained unchanged. We then removed the flag from that test file. No personal file, system protection or Full Disk Access setting was changed.',
          'This reproduces one cause of the error, not a privacy-access failure. Network shares, external filesystems, ordinary permissions and administrator policies need separate checks. Do not apply recursive chmod, chown or unlock commands to your home folder or the system just because one file failed.',
        ],
        figure: {
          src: '/guides/locked-sample-file-mac.jpg',
          alt: 'Finder Get Info for our disposable locked-note.txt file, showing the Locked checkbox selected',
          width: 800,
          height: 812,
          caption:
            'Our generated sample file on macOS 27.0.1. The checked Locked box corresponds to the uchg flag; it is not a Full Disk Access setting.',
        },
        links: [
          {
            label:
              'Check incomplete cache measurements under /private/var/folders',
            href: '/private-var-folders-mac#measure-yours',
          },
        ],
      },
      {
        id: 'revoke-access',
        title: '3. Remove the access when you’re done',
        paragraphs: [
          'Full Disk Access is broad: Apple describes it as letting an app access all files, including other apps’ data, Time Machine backups and certain administrative settings for all users. Anything you run in Terminal, including a script you downloaded, runs with it. If you granted it for one task, switch Terminal off in the Full Disk Access list afterwards, or select it and click the remove button (–).',
          'Keep only the access your ongoing work requires. If you turn it off, relaunch the terminal app before checking the restricted location again.',
        ],
      },
    ],
    questions: [
      {
        q: 'Why does Terminal say Operation not permitted on Mac?',
        a: 'The message does not identify a single cause. Check the failed path and whether you were reading or changing it. App privacy access, a locked file and protected system locations require different fixes; Full Disk Access does not override them all.',
      },
      {
        q: 'Does sudo fix Operation not permitted errors on Mac?',
        a: "No, for a privacy-access denial sudo doesn't help because it only changes which user is running the command, not whether the app has been granted access under macOS privacy controls. Grant the terminal app Full Disk Access, or the specific Files & Folders access, in System Settings instead.",
      },
      {
        q: 'Should I disable System Integrity Protection to fix a permissions error on Mac?',
        a: 'No. Keep SIP enabled. It protects parts of macOS even from root; Full Disk Access does not make the signed system volume writable. For a file you own, check its lock, app access and filesystem permissions instead.',
      },
      {
        q: 'How do I give Terminal Full Disk Access on Mac?',
        a: 'Open System Settings, then Privacy & Security, then Full Disk Access, click the add button, go to Applications then Utilities, select Terminal, click Open, and make sure its switch is on. Quit Terminal completely and reopen it afterward, since the change only applies after a relaunch.',
      },
    ],
    related: [
      'show-hidden-files-mac',
      'recover-files-from-trash-mac',
      'move-files-to-trash-terminal-mac',
      'check-disk-space-mac-terminal',
      'private-var-folders-mac',
    ],
    sources: [
      {
        label: 'Apple: change Privacy & Security settings on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchl211c911f/mac',
      },
      {
        label: 'Apple: about System Integrity Protection on your Mac',
        url: 'https://support.apple.com/en-us/102149',
      },
      {
        label: 'Apple: signed system volume security',
        url: 'https://support.apple.com/guide/security/signed-system-volume-security-secd698747c9/web',
      },
    ],
  },
  {
    slug: 'ds-store-files-mac',
    title: 'What Are .DS_Store Files on Mac & Are They Safe?',
    h1: 'What .DS_Store files are on Mac and when you can delete them',
    description:
      '.DS_Store files store the Finder’s view settings. Deleting one is safe but resets that folder’s layout. Stop them on network shares, and keep them out of Git.',
    summary:
      'Yes, deleting a .DS_Store file is safe. It only stores how the Finder displays that folder, such as view style, sort order and icon positions, so the folder’s window goes back to your default view and the Finder writes a new file when it next needs one. They are a few kilobytes each, so deleting them frees almost no space.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-it-holds',
        title: 'What a .DS_Store file holds',
        paragraphs: [
          'The Finder writes a hidden file named .DS_Store into folders you open or rearrange. It records how that folder’s window should look: icon or list view, sort order, column widths, icon positions and a background picture if you set one. Apple’s note on network browsing describes the Finder gathering labels, tags and other metadata to decide how each window and its contents appear; .DS_Store files are where the per-folder layout is kept.',
          'Your documents don’t depend on it. On Mac-formatted disks, tags and other file metadata are stored with each file, so removing a .DS_Store doesn’t strip tags or change any file. You can see the files in Finder with Shift-Command-Period, or in Terminal with ls -la.',
        ],
      },
      {
        id: 'consequences',
        title: 'What happens when you delete one',
        paragraphs: [
          'The folder forgets its custom layout. Next time you open it, the Finder uses your default view options and writes a fresh .DS_Store as soon as it has something to remember. If you deleted it while the folder was open, the Finder may simply write it back. Apart from the window layout, nothing is lost.',
          'That makes deleting them pointless as a space cleanup. There are good reasons to remove them anyway: before zipping a folder for someone on Windows or Linux, before copying files to a device that shows hidden files, or when they have slipped into a code repository. The first command below lists them under a folder and only reads. The second moves them to the Trash with the trash command in macOS 15 and later. Change ~/Projects to the folder you mean; run across your whole home folder, it would reset every custom Finder layout there.',
        ],
        code: [
          'find ~/Projects -name .DS_Store -type f',
          'find ~/Projects -name .DS_Store -type f -exec trash {} +',
        ],
      },
      {
        id: 'network-shares',
        title: 'Stop them on network shares',
        paragraphs: [
          'Apple documents a setting for this, aimed at SMB file shares. The first command below turns it on; log out of your macOS account and back in for it to take effect. Apple presents it as a way to speed up browsing large shares: the Finder stops using .DS_Store files there and shows each folder’s contents in plain alphanumeric order.',
          'The trade-off is that view settings you choose for folders on the share aren’t kept. To undo it, run the second command and log out and in again. It applies to your user account on this Mac only; other Macs that use the same share need the same setting.',
        ],
        code: [
          'defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool TRUE',
          'defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool FALSE',
        ],
      },
      {
        id: 'usb-drives',
        title: 'USB drives and memory cards',
        paragraphs: [
          'Apple doesn’t document an equivalent setting for USB drives. You’ll find one quoted online, but this guide sticks to settings Apple supports. On removable drives, .DS_Store is one of several hidden items macOS writes, alongside Spotlight, event-log and Trash folders, and ._ files on drives formatted for Windows.',
          'The guide to hidden files on USB drives covers what each of those is and how to reduce them: exclude the drive from Spotlight, empty the Trash before ejecting, clean up ._ files with dot_clean, and eject properly.',
        ],
      },
      {
        id: 'keep-out-of-git',
        title: 'Keep .DS_Store out of Git',
        paragraphs: [
          'Git reads a global ignore file for patterns you never want in any repository. On most Macs its default location is ~/.config/git/ignore, so the two commands below create the folder if needed and add .DS_Store to that file. If you have pointed core.excludesFile at a different file, add the line there instead; git config --global core.excludesFile shows the setting.',
          'Ignoring affects only files Git isn’t already tracking. If a .DS_Store was committed earlier, remove it from the index with git rm --cached and the file’s path, then commit; the file stays on disk and Git stops tracking it. Adding the pattern to a project’s own .gitignore also helps collaborators who haven’t set up a global file.',
        ],
        code: [
          'mkdir -p ~/.config/git',
          'echo .DS_Store >> ~/.config/git/ignore',
        ],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete .DS_Store files on Mac?',
        a: "Yes, deleting a .DS_Store file is safe because it only stores how Finder displays that folder, such as view style, sort order and icon positions. The folder's window goes back to your default view, and Finder writes a new file the next time it needs one, so no documents or tags are affected.",
      },
      {
        q: 'Why does .DS_Store keep coming back after I delete it?',
        a: "Finder writes a fresh .DS_Store as soon as it has something to remember about that folder's layout, and if you deleted it while the folder was open, Finder may simply write it back right away. This makes deleting them for space pointless, since they're only a few kilobytes each.",
      },
      {
        q: 'How do I stop .DS_Store files from appearing on network shares?',
        a: 'Apple documents a setting for SMB file shares that turns off .DS_Store there, after which you log out and back in for it to take effect. The trade-off is that Finder no longer remembers custom view settings for folders on that share.',
      },
      {
        q: 'How do I keep .DS_Store out of a Git repository?',
        a: "Add .DS_Store to Git's global ignore file, usually at ~/.config/git/ignore, which keeps it out of every repository you haven't already committed it to. If a .DS_Store was committed earlier, remove it from the index with git rm --cached and commit, which stops tracking it without deleting the file from disk.",
      },
    ],
    related: [
      'show-hidden-files-mac',
      'stop-mac-hidden-files-on-usb',
      'mac-folder-structure-explained',
      'delete-files-on-mac',
    ],
    sources: [
      {
        label: 'Apple: adjust SMB browsing behavior in macOS',
        url: 'https://support.apple.com/en-us/102064',
      },
      {
        label: 'Git: gitignore documentation',
        url: 'https://git-scm.com/docs/gitignore',
      },
    ],
  },
  {
    slug: 'stop-mac-hidden-files-on-usb',
    title: 'Remove ._ Files & .DS_Store on USB Drives (dot_clean)',
    h1: 'How to remove ._ files and hidden Mac files from a USB drive',
    description:
      'Remove ._ AppleDouble files, .DS_Store, .Trashes and .Spotlight-V100 from USB drives and SD cards on Mac using dot_clean -m, Spotlight Privacy and Trash.',
    summary:
      'To clean hidden Mac files off a USB drive or SD card, empty the Trash while the drive is connected to clear .Trashes, exclude the volume in Spotlight Privacy to stop .Spotlight-V100 indexing, and run dot_clean -m /Volumes/NAME in Terminal to remove ._ AppleDouble files before ejecting.',
    published: '2026-09-24',
    updated: '2026-12-30',
    sections: [
      {
        id: 'what-they-are',
        title: 'What the hidden files are',
        paragraphs: [
          'A Mac treats a USB stick or memory card like any other disk, so it adds the same housekeeping files it keeps on its own drives. Their names start with a dot, which hides them on the Mac, but Windows PCs, TVs, cameras and car stereos often show them or try to open them.',
          'None of them harms the files you copied, and apart from .Trashes, which holds whatever you deleted, they are usually small. The steps below deal with them in order of how much difference they make.',
        ],
        items: [
          '.Spotlight-V100: the Spotlight index for that drive, so its files show up in searches.',
          '.fseventsd: a log of file-system changes on the drive, kept for macOS services that watch for changes.',
          '.Trashes: the drive’s own Trash. Anything you delete from the drive in Finder waits here, using the drive’s space, until you empty the Trash.',
          '._ files, such as ._photo.jpg: AppleDouble files holding Mac metadata, such as extended attributes and Finder information, on formats that can’t store it natively, including ExFAT and FAT32.',
          '.DS_Store: the Finder’s view settings for each folder you open.',
        ],
      },
      {
        id: 'empty-trash-first',
        title: '1. Empty the Trash before you eject',
        paragraphs: [
          'Files deleted from a removable drive go to .Trashes on that drive, not to your Mac, and they are emptied only while the drive is connected. Before ejecting, open the Trash in the Dock, check what is there and empty it. Or skip the Trash for files on the drive: select them and press Option-Command-Delete to delete them immediately, once you’re sure you don’t need them.',
          'This is the step that recovers real space. A card that still seems full after you deleted photos in Finder often has them waiting in .Trashes.',
        ],
      },
      {
        id: 'exclude-from-spotlight',
        title: '2. Exclude the drive from Spotlight',
        paragraphs: [
          'With the drive connected, open System Settings, click Spotlight in the sidebar, then click Search Privacy and add the drive with the add button (+), or drag it into the list. That is the path in macOS 15 and later; in macOS 13 and 14 it is Siri & Spotlight → Spotlight Privacy. Spotlight stops indexing the drive, and its files no longer appear in searches.',
          'In Terminal, mdutil does the same. The first command turns indexing off for the volume, the second shows its status, and the third removes the existing index folder; its manual page notes that removing the index doesn’t disable indexing by itself, so run it after the first. Replace NAME with the drive’s name as it appears in /Volumes, in quotes if it contains spaces. macOS may still keep a small .Spotlight-V100 folder that records the setting for that drive.',
        ],
        code: [
          'sudo mdutil -i off /Volumes/NAME',
          'mdutil -s /Volumes/NAME',
          'sudo mdutil -X /Volumes/NAME',
        ],
      },
      {
        id: 'dot-clean',
        title: '3. Clean up ._ files with dot_clean',
        paragraphs: [
          'On ExFAT and FAT32 drives, a file copied from a Mac can get a ._ companion. macOS includes dot_clean for these. Run it just before ejecting, when you’re done copying.',
          'The manual describes -n as deleting ._ files that have no matching file, which sounds gentler than -m, which always deletes them. In our test it was not. On December 30, 2026, on an ExFAT disk image in macOS 27.0.1, we ran -n, -m and a plain merge on three identical folders. All three removed every ._ file, including the one that still had its matching file. All three also removed the extended attributes from the copied file. We have not tested FAT32.',
          'What you lose, whichever option you use, is the Mac-only information those files carried, such as Finder tags, for the copies on that drive. The originals on your Mac are untouched. If you want the drive to keep that metadata, format it as APFS or Mac OS Extended, which store it natively, though other devices may not be able to read those formats.',
        ],
        code: ['dot_clean -m /Volumes/NAME'],
      },
      {
        id: 'what-stays',
        title: 'What you can’t switch off',
        paragraphs: [
          'macOS has no documented setting to stop .fseventsd on removable drives, and Apple documents its .DS_Store setting for network shares only. Instructions online that promise to stop everything rely on undocumented tricks that can change between macOS releases. The practical approach is the routine above: empty, exclude, clean, eject.',
          'If a device needs a completely clean card, as some cameras and car stereos do, the reliable fix is to copy off anything you want to keep and let that device format the card itself. The .DS_Store guide covers those files in more detail.',
        ],
      },
      {
        id: 'eject-properly',
        title: '4. Eject properly',
        paragraphs: [
          'Drag the drive to the Trash in the Dock, click the eject button beside it in the Finder sidebar, or select it and choose File → Eject, then wait until it disappears from Finder before unplugging. Ejecting lets macOS finish writing, including its housekeeping files, so a drive pulled out early is at more risk than one that simply has a few hidden files.',
          'If the Mac says the drive is in use, quit the app that has a file open on it. The eject guide covers the stubborn cases.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I stop my Mac from putting hidden files on a USB drive?',
        a: 'You can only reduce them, not switch them all off, since macOS has no documented setting that stops every hidden file on removable drives. Exclude the drive from Spotlight, empty its Trash before ejecting, run dot_clean on ExFAT or FAT32 drives, and eject properly.',
      },
      {
        q: 'What is the .Trashes folder on a USB drive?',
        a: "It's the drive's own Trash, and anything you delete from the drive in Finder waits there, using the drive's space, until you empty it while the drive is still connected. Emptying it before ejecting is the step that actually recovers space, since a card can still seem full after you delete photos.",
      },
      {
        q: 'What are the ._ files that appear on my USB drive?',
        a: "They're AppleDouble files holding Mac metadata, such as extended attributes and Finder information, for file systems like ExFAT and FAT32 that can't store that data natively. Running dot_clean with -m before ejecting removes them, though you lose that Mac-only metadata for the copies on the drive.",
      },
      {
        q: 'How do I exclude a USB drive from Spotlight on Mac?',
        a: 'With the drive connected, open System Settings, then Spotlight, then Search Privacy, and add the drive with the add button, or drag it into the list. In Terminal, mdutil -i off for the volume does the same thing, so Spotlight stops indexing the drive.',
      },
    ],
    related: [
      'eject-external-drive-mac',
      'ds-store-files-mac',
      'format-external-hard-drive-mac',
      'trash-wont-empty-mac',
    ],
    sources: [
      {
        label: 'Apple: prevent Spotlight searches in specific folders or disks',
        url: 'https://support.apple.com/guide/mac-help/mchl1bb43b84/mac',
      },
      {
        label: 'Apple: if you can’t eject a disk on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchlp1285/mac',
      },
    ],
  },
  {
    slug: 'relocated-items-folder-mac',
    title: 'Relocated Items on Mac Desktop: Safe to Delete?',
    h1: 'What the Relocated Items folder on your Mac desktop is',
    description:
      'Why the Relocated Items folder appears on your Mac Desktop after a macOS update, what /Users/Shared/Relocated Items holds, and how to delete it safely.',
    summary:
      'The Relocated Items alias on your Mac Desktop points to /Users/Shared/Relocated Items, where macOS upgrades set aside modified system configuration files they could not keep in place. Once you review the folder and confirm you do not need any old config edits (such as /etc/hosts or SSH settings), it is completely safe to move the folder and Desktop shortcut to the Trash.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-it-is',
        title: 'What the folder is',
        paragraphs: [
          'Apple explains that an upgrade transfers and verifies your files, and anything that couldn’t be moved to its new location is placed in a Relocated Items folder. The real folder is in the Shared folder within the Users folder, /Users/Shared/Relocated Items, and the upgrade puts an alias to it on your Desktop. Deleting the alias removes only the shortcut. The folder’s appearance doesn’t mean the upgrade failed; it means a few files were set aside for you to review rather than overwritten silently.',
          'Apple also says a PDF in the folder explains what to do with its contents, so open that first if there is one. Items inside sit in folders that mirror where they came from: a Configuration folder containing private/etc, for instance, holds files from /private/etc. On the Mac used for this guide, recent upgrades left copies of SSH and time-zone configuration there.',
        ],
      },
      {
        id: 'several-folders',
        title: 'Why there may be several',
        paragraphs: [
          'Each upgrade can produce its own set. On the Mac used for this guide, earlier folders had been renamed Previously Relocated Items, Previously Relocated Items 1 and so on, all in /Users/Shared next to the current one. They are the same kind of leftovers from earlier upgrades, and the same decision applies to each.',
          'The folders are usually small, so there is no space reason to hurry. Select one and press Command-I to see its size before deciding.',
        ],
      },
      {
        id: 'check-contents',
        title: '1. Check whether you need anything inside',
        paragraphs: [
          'Think about whether you ever changed a system configuration file by hand or through an app: the hosts file, SSH server settings, a web server configuration, a shell setting for all users. If so, compare the relocated copy with the current file at the matching path, and reapply your change if the upgrade replaced it. If you never changed such files, there is nothing to restore; the upgrade already installed current versions.',
          'To read a relocated file without changing it, open it with Quick Look or TextEdit. Don’t copy system files back over the current ones wholesale: they come from an older macOS, and the current versions are the ones that match the system you have now.',
        ],
      },
      {
        id: 'move-to-trash',
        title: '2. Move it to the Trash',
        paragraphs: [
          'When you’re sure, drag the folder from /Users/Shared to the Trash, or select it and press Command-Delete. The items belong to the system account, so the Finder asks for an administrator name and password, or Touch ID. Delete the Desktop alias too, then empty the Trash when you’re ready.',
          'If you’d rather keep a copy, compress the folder first and store the archive with your backups. The folder is a copy for you to review; macOS doesn’t read its settings from /Users/Shared.',
        ],
      },
      {
        id: 'permission-errors',
        title: 'If the Finder won’t delete it',
        paragraphs: [
          'Some people find a subfolder, such as one named Security, that the Finder won’t move even after they authenticate. Apple’s permissions guide gives the Finder route: select the folder, choose File → Get Info, open Sharing & Permissions, click the lock, give your account Read & Write, then choose Apply to enclosed items from the action menu at the bottom. Try moving it to the Trash again afterwards.',
          'If you try from Terminal and see “Operation not permitted,” that is macOS privacy protection for the app you are using, not a problem with the folder; the Terminal guide explains Full Disk Access and how to remove it afterwards. If an item still resists, leaving it is harmless: it is usually a small folder of old copies and doesn’t affect how the Mac runs.',
        ],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete the Relocated Items folder on Mac?',
        a: "Yes, once you've looked inside and kept anything you still need, you can delete it. Its appearance doesn't mean the upgrade failed; it means a few files, usually system configuration files you or an app changed, were set aside for review rather than overwritten silently.",
      },
      {
        q: 'Why do I have multiple Previously Relocated Items folders on Mac?',
        a: "Each macOS upgrade can produce its own set of relocated files, and earlier ones get renamed Previously Relocated Items, Previously Relocated Items 1 and so on, all sitting in /Users/Shared. They're leftovers from earlier upgrades, and the same review-then-delete decision applies to each one.",
      },
      {
        q: 'What should I check before deleting Relocated Items on my Mac?',
        a: "Think about whether you ever changed a system configuration file by hand, such as the hosts file or SSH server settings, and compare the relocated copy with the current file at the matching path if so. If you never changed such files, there's nothing to restore, since the upgrade already installed current versions.",
      },
      {
        q: "Why won't Finder delete a subfolder inside Relocated Items?",
        a: 'Some subfolders resist being moved to the Trash even after authenticating; the fix is to select the folder, choose File then Get Info, open Sharing & Permissions, give your account Read & Write, then apply that to enclosed items. Operation not permitted in Terminal there is macOS privacy protection, not a problem with the folder.',
      },
    ],
    related: [
      'mac-storage-full-after-macos-update',
      'operation-not-permitted-terminal-mac',
      'mac-folder-structure-explained',
      'delete-files-on-mac',
    ],
    sources: [
      {
        label:
          'Apple: if a Relocated Items folder appears after upgrading macOS',
        url: 'https://support.apple.com/guide/mac-help/mchl8ae423a3/mac',
      },
      {
        label: 'Apple: change permissions for files, folders or disks on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchlp1203/mac',
      },
      {
        label: 'Apple: change Privacy & Security settings on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchl211c911f/mac',
      },
    ],
  },
];
