import type { Guide } from './guides.ts';

// Agency drafts 12, 13, 15, 16 and 17. Each one is released by the first
// deploy on or after its `published` date (see the gate in guides.ts).
export const scheduledGuides: Guide[] = [
  {
    slug: 'clean-mac-before-selling',
    title: 'How to Clean Up Your Mac Before Selling It (2026 Checklist)',
    h1: 'How to clean up your Mac before selling it (2026 checklist)',
    description:
      'Clean up your Mac before selling: back up, sign out of iCloud, turn off Find My, and use Erase All Content and Settings. Plus steps for older Intel Macs.',
    summary:
      'To clean up your Mac before selling it, back it up first, then go to System Settings > General > Transfer or Reset > Erase All Content and Settings. That one tool signs you out of iCloud, turns off Find My and Activation Lock, and erases every account and file, while keeping macOS installed. It works on Apple silicon Macs and Intel Macs with a T2 chip running macOS Monterey 12 or later. Older Macs need a few manual steps, covered below. The part most people get wrong comes before the erase: moving a cluttered Mac’s junk onto your new one.',
    published: '2026-11-30',
    updated: '2026-11-30',
    sections: [
      {
        id: 'key-takeaways',
        title: 'Key takeaways',
        paragraphs: [],
        items: [
          'Back up first. Erasing is permanent. Use Time Machine or Migration Assistant before anything else.',
          'Clean up before you back up, so old caches and leftovers don’t follow you to your next Mac.',
          'Erase All Content and Settings handles iCloud sign-out, Find My and Activation Lock in one step on supported Macs.',
          'Older Macs need manual sign-outs, an erase from macOS Recovery, a macOS reinstall, and an NVRAM reset on Intel.',
          'Don’t continue the setup screen after erasing. Shut down at "Hello" so the buyer gets an out-of-box experience.',
        ],
      },
      {
        id: 'before-you-sell-a-quick-checklist',
        title: 'Before you sell: a quick checklist',
        paragraphs: [],
        table: {
          head: ['Step', 'Why it matters'],
          rows: [
            [
              'Clean up junk files',
              'Smaller, faster backup and a cleaner new Mac',
            ],
            ['Back up or transfer your data', 'Erasing can’t be undone'],
            [
              'Deactivate paid software',
              'Frees up seats on per-device licenses',
            ],
            [
              'Unpair Bluetooth devices you’re keeping',
              'Stops them reconnecting to the old Mac',
            ],
            [
              'Erase All Content and Settings',
              'Removes your data, iCloud link and Activation Lock',
            ],
            [
              'Shut down at the "Hello" screen',
              'Leaves the Mac ready for the new owner',
            ],
            ['Wipe it down', 'Looks better in photos and to buyers'],
          ],
        },
      },
      {
        id: 'clean-up-before-you-back-up',
        title: 'Step 1: Clean up before you back up',
        paragraphs: [
          'Here’s the step most guides skip. When you erase the Mac, everything on it goes. So why clean first?',
          'Because whatever you back up gets restored onto your next Mac. Migration Assistant and Time Machine faithfully copy old app caches, leftover support files from apps you deleted years ago, giant Downloads folders, and duplicate iPhone backups. You pay for that junk twice: in backup time now, and in storage on the new Mac later.',
          'Spend 20 minutes on these before backing up:',
          'A free ClearDisk scan measures these locations in one view, so you can review them before your backup. It shows sizes and paths; deciding what you no longer need stays with you.',
        ],
        items: [
          'Delete old iPhone and iPad backups you don’t need. They’re often 10 GB or more each. See deleting iPhone backups on Mac.',
          'Clear your Downloads folder. Installers and old PDFs add up. See clearing the Downloads folder.',
          'Clear app caches your apps will rebuild anyway. See how to clear cache on Mac.',
          'Uninstall apps you won’t reinstall, including their leftovers. See how to uninstall apps on Mac.',
          'Developers: clear Xcode DerivedData, old simulators, node_modules and Docker images. See Developer storage on Mac.',
        ],
        links: [
          {
            label: 'Delete old iPhone backups on Mac',
            href: '/delete-iphone-backups-on-mac',
          },
          {
            label: 'Clear the Downloads folder',
            href: '/clear-downloads-folder-mac',
          },
          {
            label: 'Uninstall apps and their leftovers',
            href: '/uninstall-apps-on-mac',
          },
          {
            label: 'Developer storage on Mac',
            href: '/developer-storage-on-mac',
          },
        ],
      },
      {
        id: 'back-up-or-transfer-your-files',
        title: 'Step 2: Back up or transfer your files',
        paragraphs: [
          'Apple’s guide to preparing a Mac for sale starts with this: back up your files or transfer them to your new Mac.',
          'You have two options:',
          'Also check anything that doesn’t live in a normal folder:',
        ],
        items: [
          'Time Machine to an external drive. Good if your new Mac isn’t here yet. Our Time Machine drive size guide helps you pick a drive.',
          'Migration Assistant directly to the new Mac, over Wi-Fi or a cable. Good if you have both Macs in front of you.',
          'Photos library (or confirm iCloud Photos has everything)',
          'Passwords and passkeys (iCloud Keychain, or export from your password manager)',
          'Files on the Desktop and in Documents, if iCloud Drive syncing is off',
          'Local email archives in Mail',
          'License keys and serial numbers for paid apps',
        ],
        links: [
          {
            label: 'Choose a Time Machine drive size',
            href: '/time-machine-drive-size',
          },
        ],
      },
      {
        id: 'deactivate-software-with-device-limits',
        title: 'Step 3: Deactivate software with device limits',
        paragraphs: [
          'Some apps count how many Macs they’re installed on. Sign out or deactivate them before you erase, or you may burn one of your seats:',
        ],
        items: [
          'Microsoft 365 and Adobe Creative Cloud: sign out in the app.',
          'Music, TV and Books purchases: on older macOS with iTunes, Apple’s guide says to deauthorize the computer (iTunes > Account > Authorizations > Deauthorize This Computer). On macOS Catalina and later, you can skip this.',
          'Other paid apps with license keys: check the developer’s site for a "deactivate" option.',
        ],
      },
      {
        id: 'unpair-bluetooth-devices-you-re-keeping',
        title: 'Step 4: Unpair Bluetooth devices you’re keeping',
        paragraphs: [
          'If your keyboard, mouse or trackpad is staying with you, unpair it so it doesn’t reconnect to the old Mac. In System Settings > Bluetooth, Control-click the device and choose Forget. If a device is going with the Mac and its name includes your name, Apple suggests renaming it.',
        ],
      },
      {
        id: 'erase-all-content-and-settings',
        figure: {
          src: '/guides/macos-transfer-or-reset.jpg',
          alt: 'macOS 27 System Settings, Transfer or Reset pane, showing Migration Assistant and the Erase All Content and Settings button',
          width: 1010,
          height: 460,
          caption:
            'The Transfer or Reset pane in System Settings on macOS 27.0.1, captured November 29, 2026. Erase All Content and Settings is the button at the bottom. We did not run the erase.',
        },
        title: 'Step 5: Erase All Content and Settings',
        paragraphs: [
          'This is the main event. It requires macOS Monterey 12 or later on a Mac with Apple silicon or an Intel Mac with the Apple T2 Security Chip.',
          'According to Apple’s Mac User Guide, Erase Assistant:',
          'On macOS Ventura 13 or later (including Tahoe and Golden Gate):',
          'On macOS Monterey 12: open System Preferences, then choose System Preferences > Erase All Content and Settings from the menu bar.',
          'The Mac restarts, may show a black screen or progress bar, and then activates. Apple’s guide says you may need to choose a Wi-Fi network for that step. After that, the setup assistant appears.',
          'Stop there. Apple’s factory reset guide says that if you’re selling or giving away the Mac and want to leave it out-of-box, don’t use the setup assistant. Press and hold the power button until it turns off.',
        ],
        items: [
          'signs you out of Apple services, including iCloud,',
          'turns off Find My and Activation Lock, so the Mac is no longer tied to you,',
          'erases your content, settings and installed apps,',
          'erases every volume, including a Boot Camp Windows partition, and',
          'erases every user account on the Mac, yours and everyone else’s.',
          'Choose Apple menu > System Settings.',
          'Click General, then Transfer or Reset.',
          'Click Erase All Content and Settings.',
          'Enter your Mac login password and click Unlock.',
          'Review the list of what will be removed. If asked, back up with Time Machine first.',
          'Enter your Apple Account password when asked to sign out of Apple services.',
          'Click Erase All Content & Settings to confirm.',
        ],
      },
      {
        id: 'previously-repaired-mac',
        title: 'Previously repaired Mac?',
        paragraphs: [
          'If your Mac has Apple silicon, runs macOS 26 or later and has been repaired before (or you’re not sure), Apple suggests checking Repair Assistant for an unfinished repair before erasing.',
        ],
      },
      {
        id: 'if-your-mac-can-t-use',
        title: 'If your Mac can’t use Erase All Content and Settings',
        paragraphs: [
          'Older Intel Macs without a T2 chip, or Macs on macOS Big Sur 11 or earlier, need the manual route from Apple’s guide:',
        ],
        items: [
          'Sign out of iCloud. On Ventura or later: System Settings > your name > Sign Out. On earlier versions: System Preferences > Apple ID (or iCloud) > Sign Out. You can keep a copy of iCloud data when asked, since you’ll erase the Mac next.',
          'Sign out of iMessage. In Messages, choose Messages > Settings (or Preferences) > iMessage > Sign Out.',
          'Unpair Bluetooth devices you’re keeping (Step 4 above).',
          'Erase the disk and reinstall macOS from macOS Recovery using Disk Utility. Our Disk Utility guide explains the app.',
          'Shut down at the setup assistant. After reinstalling, press Command-Q at the setup screen to shut down instead of continuing.',
          'Reset NVRAM on Intel Macs. Apple says this clears user settings from memory and restores certain security features that may have been changed.',
        ],
        links: [
          {
            label: 'Disk Utility on Mac',
            href: '/disk-utility-mac',
          },
        ],
      },
      {
        id: 'already-sold-it-and-forgot-to',
        title: 'Already sold it and forgot to sign out?',
        paragraphs: [
          'If the Mac is gone and you didn’t sign out, you can still remove it from your account. Sign in at iCloud.com, open Find Devices, select the Mac and choose Remove This Device. Also check your Apple Account’s device list on your iPhone (Settings > your name) and remove the Mac there. That clears Activation Lock so the new owner can set it up.',
        ],
      },
      {
        id: 'make-it-look-the-part',
        title: 'Make it look the part',
        paragraphs: [
          'A clean Mac sells faster and photographs better:',
          'When you list it, mention the chip, memory and storage size. Buyers care about storage a lot more than they used to, since macOS and Apple Intelligence take a bigger share of small drives. Our guides to how much storage you need on a Mac and Apple Intelligence storage explain why.',
        ],
        items: [
          'Shut it down and unplug it before cleaning.',
          'Use a soft, lint-free cloth, slightly damp if needed. Don’t spray liquid directly onto the Mac or into its ports and vents.',
          'Wipe the keyboard and trackpad, where fingerprints show most in photos.',
          'Include the original box, charger and cable if you have them.',
        ],
        links: [
          {
            label: 'How much storage you need on a Mac',
            href: '/how-much-storage-mac',
          },
          {
            label: 'Apple Intelligence storage on Mac',
            href: '/apple-intelligence-storage-mac',
          },
        ],
      },
      {
        id: 'the-bottom-line',
        title: 'The bottom line',
        paragraphs: [
          'Clean up, back up, then erase. On any recent Mac, Erase All Content and Settings does the hard part in one go, including Find My and Activation Lock. Stop at the Hello screen, give it a wipe, and it’s ready for its next owner. If you want a head start on the cleanup, a free ClearDisk scan shows what is taking the space before you back up.',
          '',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I wipe my Mac before selling it?',
        a: 'Back up first, then use System Settings > General > Transfer or Reset > Erase All Content and Settings. On Macs that don’t have that option, sign out of iCloud and iMessage, erase the disk in macOS Recovery, reinstall macOS, and reset NVRAM on Intel Macs.',
      },
      {
        q: 'Does Erase All Content and Settings remove Activation Lock?',
        a: 'Yes. Apple says Erase Assistant turns off Find My and Activation Lock and signs you out of iCloud, so the Mac is no longer linked to your Apple Account.',
      },
      {
        q: 'Does resetting a Mac remove macOS?',
        a: 'No. Erase All Content and Settings keeps the currently installed macOS and erases your data, settings, apps and user accounts. The manual method for older Macs erases the disk, so you reinstall macOS afterward.',
      },
      {
        q: 'Should I clean up my Mac before erasing it?',
        a: 'Clean up before you back up. Erasing removes everything anyway, but anything you back up gets restored onto your next Mac. Clearing caches, old iPhone backups and unused apps first keeps that junk off the new machine.',
      },
      {
        q: 'Do I need to sign out of iCloud before erasing?',
        a: 'On Macs that support Erase All Content and Settings, the erase does it for you. On older Macs, sign out of iCloud and iMessage yourself before erasing.',
      },
      {
        q: 'What if I already sold my Mac without signing out?',
        a: 'Sign in at iCloud.com, go to Find Devices, select the Mac and choose Remove This Device. That removes it from your account and clears Activation Lock for the new owner.',
      },
    ],
    related: [
      'delete-iphone-backups-on-mac',
      'clear-downloads-folder-mac',
      'uninstall-apps-on-mac',
      'time-machine-drive-size',
      'how-much-storage-mac',
    ],
    sources: [
      {
        label:
          'Apple: what to do before you sell, give away or trade in your Mac',
        url: 'https://support.apple.com/102773',
      },
      {
        label: 'Apple: erase your Mac and reset it to factory settings',
        url: 'https://support.apple.com/guide/mac-help/-mchl7676b710/mac',
      },
      {
        label: 'Apple: Erase All Content and Settings on Mac',
        url: 'https://support.apple.com/102664',
      },
    ],
  },
  {
    slug: 'merge-chrome-windows-mac',
    title: 'How to Merge Chrome Windows on Mac: 4 Ways That Work',
    h1: 'How to merge Chrome windows on Mac (4 ways)',
    description:
      'Chrome has no Merge All Windows command. Combine Chrome windows on Mac with built-in tab moves, extensions or a one-click tool, then close duplicates.',
    summary:
      'Chrome on Mac has no "Merge All Windows" command. To merge Chrome windows, select the tabs you want (Shift-click the first and last tab, or Command-click individual ones), right-click a selected tab, choose Move Tabs to Another Window, and pick the window to keep. Repeat for each extra window. For many windows at once, use an extension or a tool that merges everything in one step. Safari is the exception: it has Window > Merge All Windows built in.',
    published: '2026-12-07',
    updated: '2026-12-07',
    sections: [
      {
        id: 'key-takeaways',
        title: 'Key takeaways',
        paragraphs: [],
        items: [
          'Chrome has no merge command or shortcut. You move tabs, or let an extension do it.',
          'Right-click > Move Tabs to Another Window is the most reliable built-in method, and it works in Brave and Edge too.',
          'Select tabs first with Shift-click (a range) or Command-click (individual tabs) to move many at once.',
          'Merging windows doesn’t save memory by itself. Closing duplicate and unused tabs does.',
          'Extensions can merge every window in one click, but check what permissions they ask for.',
        ],
      },
      {
        id: 'move-tabs-with-the-right-click',
        title: 'Method 1: Move tabs with the right-click menu',
        paragraphs: [
          'This is built into Chrome and works even when windows overlap or dragging keeps missing.',
          "The submenu names each window after the tab it’s showing, plus how many other tabs it has, as Flavio Copes' walkthrough shows. When a window has no tabs left, Chrome closes it automatically.",
          'Repeat for each extra window. With 2 or 3 windows, this takes under a minute.',
        ],
        items: [
          'Go to the window whose tabs you want to move.',
          'Select the tabs:',
          'All tabs in a row: click the first tab, hold Shift and click the last.',
          'Specific tabs: hold Command (⌘) and click each one.',
          'Right-click any selected tab.',
          'Choose Move Tabs to Another Window (or Move Tab to Another Window for one tab).',
          'Pick the window you want to keep from the submenu.',
        ],
      },
      {
        id: 'drag-tabs-between-windows',
        title: 'Method 2: Drag tabs between windows',
        paragraphs: [
          'Good for a quick move when you can see both windows:',
          'To pull a single stray tab back, drag it onto the main window’s tab strip. If the drop keeps missing and opens yet another window, switch to Method 1.',
        ],
        items: [
          'Arrange the windows so both tab strips are visible.',
          'Select the tabs you want (Shift-click or Command-click).',
          'Drag the selection into the other window’s tab strip and drop it where you want.',
        ],
      },
      {
        id: 'move-a-whole-tab-group',
        title: 'Method 3: Move a whole tab group',
        paragraphs: [
          'If you use tab groups, you can move a group in one go:',
          "According to Copes' guide to moving tab groups, the group keeps its name and color either way, and a pinned tab moved with the menu stays pinned in its new window.",
        ],
        items: [
          'Into another window: drag the group’s name (the colored label) into the other window’s tab strip, or select its tabs and use Move Tabs to Another Window.',
          'Into its own window: right-click the group name and choose Move Group to New Window.',
        ],
      },
      {
        id: 'merge-every-window-at-once',
        title: 'Method 4: Merge every window at once',
        paragraphs: [
          'When Chrome windows have multiplied past 4 or 5, moving tabs by hand gets old. You have two routes.',
        ],
      },
      {
        id: 'with-an-extension',
        title: 'With an extension',
        paragraphs: [
          'Several Chrome Web Store extensions add the missing command. They typically put a button in the toolbar and sometimes a keyboard shortcut. Examples include:',
          'Check permissions before installing. Moving tabs needs very little access. An extension asking to "read and change all your data on all websites" just to merge windows is asking for more than it needs. Look at the permissions on the Web Store page and the number of users, and prefer extensions with a clear developer and recent updates.',
        ],
        items: [
          'Window Merger, which merges all windows of the same profile while keeping tab groups and pinned tabs, with an Alt + Shift + M shortcut (Option + Shift + M on a Mac keyboard), according to its Web Store listing.',
          'Tab Reunion, a paid extension that merges every normal window into the one you’re using and asks Chrome for three permissions: tabGroups, tabs and storage.',
        ],
      },
      {
        id: 'with-cleardisk',
        title: 'With ClearDisk',
        paragraphs: [
          'ClearDisk includes browser tab actions for supported Chrome, Brave and Edge browsers: duplicate-tab cleanup and window merging, without adding a browser extension. They’re part of the $10 one-time license, alongside storage cleanup and Spotlight reindexing. Browser access is optional, and actions ask for confirmation first.',
          'Save anything you’re working on in a web app before running a cleanup. Closing a tab with an unsaved form or draft loses it, whichever tool closes it.',
        ],
        links: [
          {
            label: 'ClearDisk features and limits',
            href: '/features',
          },
          {
            label: 'Free scanning and the license',
            href: '/pricing',
          },
        ],
      },
      {
        id: 'close-duplicate-tabs-while-you-re',
        title: 'Close duplicate tabs while you’re at it',
        paragraphs: [
          'Merged windows often reveal the same page open three times. To find duplicates by hand:',
          'This is also the quickest way to find a tab when you’ve lost track of which window it’s in.',
        ],
        items: [
          'Press Command + Shift + A to open Chrome’s tab search.',
          'Type part of a site name or page title.',
          'Matching tabs from every window appear in one list. Close the extras with the X next to each.',
        ],
      },
      {
        id: 'does-merging-windows-make-chrome-use',
        figure: {
          src: '/guides/cleardisk-why-slow-chrome.jpg',
          alt: 'ClearDisk 2.2.1 Why Slow process list filtered to Google Chrome, showing one row with 37 helpers, 11.2% CPU and 3.54 GB of memory',
          width: 2200,
          height: 1496,
          caption:
            'ClearDisk 2.2.1 on macOS 27.0.1, November 29, 2026: Chrome and its 37 helper processes used 3.54 GB on our test Mac. That total follows tabs and extensions, not the number of windows.',
        },
        title: 'Does merging windows make Chrome use less memory?',
        paragraphs: [
          'Not much on its own. Chrome’s memory use comes mostly from tabs and extensions. One window with 60 tabs uses about as much as 3 windows with 20 tabs each.',
          'What actually helps:',
          'If Chrome is slowing your Mac down, our guide to Chrome using too much memory on Mac walks through checking memory pressure and finding the heavy tab. If your worry is disk space, see Chrome taking up space on Mac.',
        ],
        items: [
          'Close duplicate and finished tabs. Each tab’s page takes memory.',
          'Turn on Memory Saver in Chrome’s Settings > Performance, which frees memory from tabs you haven’t used in a while.',
          'Remove extensions you don’t use. Each one runs code in the background.',
        ],
        links: [
          {
            label: 'Chrome using too much memory on Mac',
            href: '/blog/chrome-using-too-much-memory-mac',
          },
          {
            label: 'Chrome taking up space on Mac',
            href: '/google-chrome-taking-up-space-mac',
          },
        ],
      },
      {
        id: 'how-to-merge-windows-in-other',
        title: 'How to merge windows in other browsers',
        paragraphs: [
          'iDownloadBlog’s tip covers the Safari command and the Command-click-and-drag method that works across Safari, Chrome and Firefox.',
        ],
        table: {
          head: ['Browser', 'Built-in merge?', 'How'],
          rows: [
            ['Safari', 'Yes', 'Window > Merge All Windows'],
            [
              'Chrome',
              'No',
              'Select tabs > right-click > Move Tabs to Another Window',
            ],
            ['Brave', 'No', 'Same as Chrome (Chromium-based)'],
            ['Microsoft Edge', 'No', 'Same as Chrome (Chromium-based)'],
            [
              'Firefox',
              'No',
              'Select tabs, then drag them into the other window',
            ],
          ],
        },
      },
      {
        id: 'stop-windows-from-multiplying',
        title: 'Stop windows from multiplying',
        paragraphs: [
          'A few habits keep you from ending up with a dozen windows:',
        ],
        items: [
          'Links from other apps open in the most recently used Chrome window. Click into your main window before clicking a link in Mail or Slack.',
          'Drag carefully. Pulling a tab slightly too far down the tab strip tears it into its own window.',
          'Use tab groups for separate projects. A group collapses to a single label and keeps one window tidy.',
          'Bookmark a set of tabs you reopen often (right-click a tab > Bookmark All Tabs), then close them.',
        ],
      },
      {
        id: 'the-bottom-line',
        title: 'The bottom line',
        paragraphs: [
          'For 2 or 3 windows, select tabs and use Move Tabs to Another Window. For a pile of them, use a trusted extension or ClearDisk’s window merging. Then close the duplicates; that’s where the real memory savings are.',
          '',
        ],
      },
    ],
    questions: [
      {
        q: 'Can you merge windows in Chrome?',
        a: 'Not with a single built-in command. Select the tabs in one window, right-click, choose Move Tabs to Another Window, and pick the destination. Repeat for each window, or use an extension or tool that merges all windows at once.',
      },
      {
        q: 'Is there a keyboard shortcut to merge Chrome windows?',
        a: 'Chrome doesn’t have one. Some extensions add a shortcut, which you can change in Chrome’s Keyboard shortcuts page for extensions.',
      },
      {
        q: 'How do I select multiple tabs in Chrome on Mac?',
        a: 'Hold Shift and click to select a range of tabs, or hold Command and click to pick individual tabs. Then drag them or right-click to move them.',
      },
      {
        q: 'Does Safari have Merge All Windows?',
        a: 'Yes. In Safari, choose Window > Merge All Windows from the menu bar to combine every open window into one.',
      },
      {
        q: 'Do merged windows keep tab groups and pinned tabs?',
        a: 'When you move tabs with Chrome’s menu, a pinned tab stays pinned, and moving a whole group keeps its name and color. Extensions vary, so check the extension’s description.',
      },
      {
        q: 'Will merging Chrome windows speed up my Mac?',
        a: 'Only a little. Memory use depends on how many tabs and extensions are open, so closing duplicates and turning on Memory Saver helps more.',
      },
    ],
    related: [
      'google-chrome-taking-up-space-mac',
      'mac-out-of-application-memory',
      'mac-swap-memory',
      'mac-processes-explained',
    ],
    sources: [
      {
        label: 'Flavio Copes: put a tab back into a Chrome window',
        url: 'https://flaviocopes.com/apps/tutorials/put-tab-back-into-chrome-window/',
      },
      {
        label: 'Flavio Copes: move a tab group to another Chrome window',
        url: 'https://flaviocopes.com/apps/tutorials/move-tab-group-to-another-chrome-window/',
      },
      {
        label: 'Chrome Web Store: Window Merger',
        url: 'https://chromewebstore.google.com/detail/window-merger/fijodggmkbkjcmlpkpahjpepngppdppb',
      },
      {
        label: 'Flavio Copes: Tab Reunion',
        url: 'https://flaviocopes.com/apps/tab-reunion/',
      },
      {
        label: 'iDownloadBlog: merge browser windows on Mac',
        url: 'https://www.idownloadblog.com/?p=642205',
      },
    ],
  },
  {
    slug: 'free-up-ram-on-mac',
    title: 'How to Free Up RAM on Mac (and When You Don’t Need To)',
    h1: 'How to free up RAM on Mac (and when you don’t need to)',
    description:
      'How to free up RAM on a Mac: read memory pressure, quit the right apps, tame browser tabs, restart, and learn why free memory is the wrong number to watch.',
    summary:
      'To free up RAM on a Mac, open Activity Monitor, click the Memory tab, sort by Memory, and quit the apps at the top that you aren’t using. Then close browser tabs you don’t need and restart if the Mac has been on for days. Check the Memory Pressure graph at the bottom: if it’s green, your Mac has enough RAM and there’s nothing to fix. The part most guides miss: a Mac with little "free" memory is usually working normally. macOS fills RAM on purpose.',
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        id: 'key-takeaways',
        title: 'Key takeaways',
        paragraphs: [],
        items: [
          'Watch memory pressure and swap used, not free memory. Green pressure and little swap mean everything’s fine.',
          'Quitting apps and closing tabs is the most effective way to free RAM. Restarting clears everything.',
          '"RAM cleaner" apps add little. macOS manages memory itself, and freed memory fills back up.',
          'Low disk space makes memory problems worse, because macOS uses your SSD for swap.',
          'Apple silicon RAM can’t be upgraded. If pressure is often red, the long-term fix is a Mac with more memory.',
        ],
      },
      {
        id: 'why-free-memory-is-the-wrong',
        title: 'Why "free memory" is the wrong number',
        paragraphs: [
          'On Windows, people watch free RAM. On a Mac, that habit leads you astray.',
          'Apple’s Activity Monitor guide says it plainly: when you have free or unused memory, your computer’s performance doesn’t necessarily improve. macOS gets its best performance by using all of your Mac’s memory. Unused RAM is wasted RAM, so macOS fills it with cached files and app data it can drop instantly when something else needs the space.',
          'When memory gets tight, macOS has two tricks, as MacMost explains:',
          'That’s why the number that matters is how hard macOS is working to keep up.',
        ],
        items: [
          'Compression. It squeezes memory that isn’t being used right now, so more fits in the same RAM.',
          'Swap. It moves memory to your SSD temporarily. Apple’s SSDs are fast, so you may only notice a slight lag, but heavy continuous swap slows things down.',
        ],
      },
      {
        id: 'check-memory-pressure-in-activity-monitor',
        figure: {
          src: '/guides/activity-monitor-memory.jpg',
          alt: 'Activity Monitor Memory tab footer on macOS 27 showing a green Memory Pressure graph, 43.14 GB memory used of 128 GB, 21.88 GB cached files and 0 bytes swap used',
          width: 1240,
          height: 230,
          caption:
            'The bottom of Activity Monitor’s Memory tab on a MacBook Pro (M4 Max, 128 GB) running macOS 27.0.1, November 29, 2026. Pressure is green and Swap Used is 0 bytes, so nothing needs freeing even with 43 GB in use.',
        },
        title: 'Step 1: Check memory pressure in Activity Monitor',
        paragraphs: [
          'Apple’s guide to checking if your Mac needs more RAM defines the colors:',
          'Also check Swap Used next to the graph. A long-time Apple Community contributor put the rule of thumb simply: if pressure is green and swap is near zero, everything is working normally. A few GB of swap with yellow pressure means you’re pushing your RAM. Brief red spikes are normal; sustained red causes lag.',
        ],
        items: [
          'Open Activity Monitor (Applications > Utilities, or search with Spotlight).',
          'Click the Memory tab.',
          'Look at the Memory Pressure graph at the bottom.',
        ],
        table: {
          head: ['Memory pressure', 'What Apple says', 'What to do'],
          rows: [
            ['Green', 'Your Mac is using its RAM efficiently', 'Nothing'],
            [
              'Yellow',
              'Your Mac might eventually need more RAM',
              'Close a few heavy apps or tabs if things feel slow',
            ],
            [
              'Red',
              'Your Mac needs more RAM',
              'Free memory now (steps below); consider more RAM long-term',
            ],
          ],
        },
      },
      {
        id: 'quit-the-apps-using-the-most',
        title: 'Step 2: Quit the apps using the most memory',
        paragraphs: [
          'Watch the Memory Pressure graph as you go. You’ll usually see which app was the real culprit.',
          'Don’t quit system processes like kernel_task, WindowServer or anything owned by root. They relaunch, and some log you out. If you don’t recognize a name, our guide to Mac background processes explains the common ones.',
        ],
        items: [
          'In Activity Monitor’s Memory tab, click the Memory column header to sort largest first.',
          'Look at the top 5 or 10 entries.',
          'For apps you aren’t using, quit them normally (Command + Q in the app). For an app that won’t respond, select it and click the Stop (X) button, then Quit or Force Quit.',
        ],
        links: [
          {
            label: 'Mac background processes explained',
            href: '/mac-processes-explained',
          },
        ],
      },
      {
        id: 'tame-your-browser',
        title: 'Step 3: Tame your browser',
        paragraphs: [
          'Browsers are the most common reason a Mac runs out of memory. Each tab is effectively its own small app, and pages with video, ads or web apps can use hundreds of MB each.',
          'Our guide to Chrome using too much memory on Mac walks through finding the heaviest tab. If you’ve ended up with Chrome windows everywhere, see how to merge Chrome windows.',
        ],
        items: [
          'Close tabs you aren’t using. Bookmark them if you want them later.',
          'Turn on Memory Saver in Chrome (Settings > Performance), which frees memory from tabs you haven’t looked at in a while.',
          'Remove extensions you don’t use. Each one runs code in the background.',
          'Close duplicate tabs. In Chrome, Command + Shift + A searches all tabs across windows.',
        ],
        links: [
          {
            label: 'Chrome using too much memory on Mac',
            href: '/blog/chrome-using-too-much-memory-mac',
          },
          {
            label: 'Merge Chrome windows on Mac',
            href: '/merge-chrome-windows-mac',
          },
        ],
      },
      {
        id: 'restart-your-mac',
        title: 'Step 4: Restart your Mac',
        paragraphs: [
          'A restart clears RAM completely, ends background processes that have crept up over time, and empties swap.',
          'Many Macs go weeks without a restart and are fine. But if memory pressure climbs slowly over several days and drops after a restart, that’s the pattern of an app or process growing over time. Users in the Apple Community describe exactly this: green after a restart, yellow after about 5 days of sleep instead of shutdowns. A weekly restart is a reasonable habit.',
        ],
      },
      {
        id: 'stop-things-from-launching-at-login',
        title: 'Step 5: Stop things from launching at login',
        paragraphs: [
          'Apps and helpers that open at login take memory before you’ve done anything.',
          'See removing background items on Mac for a closer look at what’s safe to switch off.',
        ],
        items: [
          'Go to System Settings > General > Login Items & Extensions.',
          'Under Open at Login, remove apps you don’t need right away.',
          'Under Allow in the Background, turn off helpers for apps you rarely use.',
        ],
        links: [
          {
            label: 'Remove background items on Mac',
            href: '/remove-background-items-mac',
          },
        ],
      },
      {
        id: 'reduce-what-macos-has-to-draw',
        title: 'Step 6: Reduce what macOS has to draw',
        paragraphs: [
          'On Apple silicon, the graphics system shares the same memory as your apps. Many windows, multiple external displays, Stage Manager and transparency effects all take memory through WindowServer.',
          'If WindowServer is near the top of the Memory list, see WindowServer high CPU and memory on Mac.',
        ],
        links: [
          {
            label: 'WindowServer high CPU and memory on Mac',
            href: '/windowserver-high-cpu-mac',
          },
        ],
      },
      {
        id: 'free-up-disk-space-if-it',
        title: 'Step 7: Free up disk space if it’s low',
        paragraphs: [
          'When RAM runs out, macOS swaps to your SSD. If your disk is nearly full, there’s less room for swap, and the system slows down further. Running out of space entirely can trigger the "Your system has run out of application memory" warning even when the real problem is storage.',
          'Leave a healthy margin of free space. Our guides to what’s taking up space on your Mac and how much free space to keep help with that.',
        ],
        links: [
          {
            label: 'Find what is taking up space on your Mac',
            href: '/find-what-is-filling-disk-mac',
          },
          {
            label: 'How much free space to keep',
            href: '/how-much-free-space-to-keep-mac',
          },
          {
            label: 'The “out of application memory” warning',
            href: '/mac-out-of-application-memory',
          },
        ],
      },
      {
        id: 'what-about-sudo-purge-and-ram',
        title: 'What about sudo purge and RAM cleaner apps?',
        paragraphs: [
          'The Terminal command sudo purge flushes the disk cache from memory. It makes the "free" number jump, which looks impressive, but macOS refills that cache as soon as you use your Mac. It doesn’t make apps use less memory. Our purge command guide explains when it’s useful (mostly for testing).',
          '"RAM cleaner" and "memory booster" apps mostly do the same thing, or quit apps for you. They can’t do anything macOS doesn’t already do better on its own. If an app promises to "free up 4 GB of RAM" with one click, it’s measuring the wrong number.',
        ],
        links: [
          {
            label: 'The purge command on Mac',
            href: '/purge-command-mac-memory',
          },
        ],
      },
      {
        id: 'how-to-see-memory-use-at',
        title: 'How to see memory use at a glance',
        paragraphs: [
          'Activity Monitor is detailed but busy. ClearDisk’s Why Slow view shows memory pressure, CPU load and up to five of the heaviest running apps in one place, and its menu-bar monitor keeps them visible while you work. Viewing is free; quitting an app from ClearDisk is part of the $10 license and always asks you to confirm.',
        ],
        links: [
          {
            label: 'Why Slow and the menu-bar monitor',
            href: '/features',
          },
        ],
      },
      {
        id: 'when-you-actually-need-more-ram',
        title: 'When you actually need more RAM',
        paragraphs: [
          'If memory pressure is often red during your normal work, even after the steps above, your Mac doesn’t have enough memory for what you do.',
          'On Apple silicon Macs, memory is part of the chip, so it can’t be upgraded later. Apple’s guide notes that the "add more RAM" option only applies to Macs with upgradable memory, which today means some older Intel models. Your options are:',
          'Check your Mac’s memory in Apple menu > About This Mac.',
        ],
        items: [
          'Do less at once: fewer apps, fewer tabs, smaller projects open together.',
          'Use lighter apps for everyday work (Safari over Chrome, for example).',
          'Plan your next Mac with more memory. For heavy browsing, creative apps, virtual machines or development, 16 GB is a sensible minimum, and 24 GB or more gives you room to grow.',
        ],
      },
      {
        id: 'the-bottom-line',
        title: 'The bottom line',
        paragraphs: [
          'Don’t chase free memory. Check memory pressure, quit the heaviest apps you aren’t using, close tabs, and restart now and then. If pressure stays red during normal work, the fix is a Mac with more memory. A RAM-clearing app won’t change that.',
          '',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I clear RAM on my Mac?',
        a: 'Quit the apps using the most memory (sort by Memory in Activity Monitor), close browser tabs you don’t need, and restart the Mac. A restart clears RAM completely.',
      },
      {
        q: 'Is it bad if my Mac shows little free memory?',
        a: 'No. macOS fills unused RAM with cached data on purpose, because unused memory is wasted. Check the Memory Pressure graph instead: green means everything’s fine.',
      },
      {
        q: 'What does yellow memory pressure mean on a Mac?',
        a: 'macOS is compressing memory to keep up. Apple says your Mac might eventually need more RAM. It’s not a problem unless the Mac feels slow; quit a few heavy apps if it does.',
      },
      {
        q: 'Does sudo purge free up RAM?',
        a: 'It flushes the disk cache, which makes free memory look higher for a while. It doesn’t reduce how much memory your apps use, and macOS refills the cache quickly.',
      },
      {
        q: 'Do Mac RAM cleaner apps work?',
        a: 'Not in any meaningful way. They free cached memory that macOS would reuse anyway, or quit apps for you. Quitting apps yourself does the same thing.',
      },
      {
        q: 'Can I add more RAM to my Mac?',
        a: 'Not on Apple silicon Macs; memory is built into the chip. Some older Intel Macs have upgradable RAM. Apple’s Activity Monitor guide links to upgrade instructions for those models.',
      },
    ],
    related: [
      'mac-swap-memory',
      'mac-out-of-application-memory',
      'purge-command-mac-memory',
      'windowserver-high-cpu-mac',
      'merge-chrome-windows-mac',
      'mac-processes-explained',
    ],
    sources: [
      {
        label: 'MacMost: memory pressure and how your Mac uses memory',
        url: 'https://macmost.com/memory-pressure-and-how-your-mac-uses-memory.html',
      },
      {
        label: 'Apple: check if your Mac needs more RAM in Activity Monitor',
        url: 'https://support.apple.com/kb/PH19650',
      },
      {
        label: 'Apple Community: memory pressure and swap discussion',
        url: 'https://discussions.apple.com/thread/253770263',
      },
    ],
  },
  {
    slug: 'is-cleanmymac-safe',
    title: 'Is CleanMyMac Safe? An Honest Answer From a Competitor',
    h1: 'Is CleanMyMac safe? An honest answer (2026)',
    description:
      'Is CleanMyMac safe? The real app is notarized and legit. The risks are fake download sites, cracked copies with malware, and cleaning without reviewing.',
    summary:
      'Yes, the real CleanMyMac is safe to install. It’s made by MacPaw, code-signed, notarized by Apple, and sold on the Mac App Store. The real risks sit around it: fake download sites and cracked copies that carry malware, and cleaning without reading what you’re about to delete. Get it only from macpaw.com or the Mac App Store, and review each scan before clicking Clean.',
    published: '2026-12-21',
    updated: '2026-12-21',
    sections: [
      {
        id: 'key-takeaways',
        title: 'Key takeaways',
        paragraphs: [],
        items: [
          'The genuine app is legit: code-signed by MacPaw Way Ltd, notarized by Apple, and available on the Mac App Store.',
          'Notarization is a malware check. Apple scans the code. It says nothing about what the app recommends deleting.',
          'The biggest danger is fake copies. In March 2026, Malwarebytes documented a fake CleanMyMac site that installed password-stealing malware.',
          'Never install a cracked CleanMyMac. Cracked Mac apps are a common way malware spreads.',
          'It needs Full Disk Access to work fully. That’s normal for a cleaner, and it’s why the download source matters so much.',
        ],
      },
      {
        id: 'who-makes-cleanmymac',
        title: 'Who makes CleanMyMac?',
        paragraphs: [
          'Disclosure: ClearDisk makes a competing Mac cleaner. We have no reason to flatter CleanMyMac, and no reason to scare you off it either. The sources below are MacPaw, Apple, a security firm, a French tech site and a review by another competing developer.',
          'CleanMyMac is developed by MacPaw, a company founded in 2008 and based in Kyiv, Ukraine. The current version is CleanMyMac 5. Nektony, which also makes Mac cleaners, published a review in October 2026 that tested version 5.6.1 on macOS Tahoe. It reports the app is code-signed by MacPaw Way Ltd, notarized by Apple, sold through the Mac App Store, and returns clean results on VirusTotal.',
          'So the short version of "is CleanMyMac legit?" is yes. It isn’t malware, and it isn’t a scam.',
        ],
      },
      {
        id: 'what-notarized-by-apple-really-means',
        figure: {
          src: '/guides/macos-gatekeeper-setting.jpg',
          alt: 'macOS 27 Privacy and Security settings, Security section, with Allow applications from set to App Store and Known Developers',
          width: 1010,
          height: 150,
          caption:
            'The Gatekeeper setting in System Settings → Privacy & Security on macOS 27.0.1. With “App Store & Known Developers” selected, macOS checks a downloaded app’s Developer ID and notarization when you first open it.',
        },
        title: 'What "notarized by Apple" really means',
        paragraphs: [
          'MacPaw promotes the app as notarized by Apple. That’s true. Here’s what it covers.',
          'Notarization means Apple’s automated systems scanned the app for known malware and found none. When you first open the app, Gatekeeper confirms it comes from an identified developer and hasn’t been altered since.',
          'Notarization doesn’t involve Apple reviewing the app’s features, recommending it, or agreeing with what it deletes. Apple’s own notarization documentation describes it as a security check for distribution.',
          'The Mac App Store version goes through Apple’s App Review as well, but it’s sandboxed. Nektony counted 22 features missing from that edition compared with the direct download.',
        ],
      },
      {
        id: 'the-real-risk-fake-sites-and',
        title: 'The real risk: fake sites and cracked copies',
        paragraphs: ['This is where people actually get hurt.'],
      },
      {
        id: 'fake-cleanmymac-download-sites',
        title: 'Fake CleanMyMac download sites',
        paragraphs: [
          'In March 2026, Malwarebytes reported that a fake CleanMyMac website copied the official download page and served SHub Stealer, an information stealer that also backdoored crypto wallets. The site used a lookalike domain that only resembled macpaw.com.',
          'Search ads and lookalike domains make these easy to land on. Type the address yourself or use the App Store.',
        ],
      },
      {
        id: 'cracked-cleanmymac',
        title: 'Cracked CleanMyMac',
        paragraphs: [
          'Plenty of people search for a free cracked copy. Please don’t install one. In June 2024, French tech site Clubic reported a fake cracked CleanMyMac X circulating with an information stealer hidden inside.',
          'A cracked cleaner is close to the worst-case download. It asks for Full Disk Access by design, so if it’s malicious, it can reach almost everything on your Mac.',
          'If you want a cleaner without paying a subscription, there are free and one-time options that are legal and safe. See our CleanMyMac alternatives guide.',
        ],
        links: [
          {
            label: 'CleanMyMac alternatives',
            href: '/cleanmymac-alternative',
          },
        ],
      },
      {
        id: 'how-to-check-your-copy-is',
        title: 'How to check your copy is genuine',
        paragraphs: [
          'Nektony’s review gives a quick Terminal check. Open Terminal and run:',
          'According to that review, a genuine copy is reported as accepted, with a Notarized Developer ID source and MacPaw Way Ltd as the developer. If the app is named differently on your Mac (for example, an older "CleanMyMac X"), adjust the path.',
          'For the full certificate chain:',
          'If you see anything else, or the command says the app is rejected, delete it and download a fresh copy from macpaw.com or the App Store.',
        ],
        code: [
          'spctl -a -vv /Applications/CleanMyMac.app',
          'pkgutil --check-signature /Applications/CleanMyMac.app',
        ],
      },
      {
        id: 'is-cleanmymac-safe-for-your-files',
        title: 'Is CleanMyMac safe for your files?',
        paragraphs: [
          'This is a different question from malware, and the honest answer is: mostly, if you read before you click.',
          'MacPaw’s documentation for CleanMyMac X says the System Junk scan automatically selects most junk types for removal, with some exceptions. Caches and logs are generally rebuildable. But a one-click "Clean" on every module, every time, is how people lose things they wanted: an old iPhone backup, downloads they hadn’t moved yet, or app settings.',
          'Indiscriminate deletion is not safe even from a legitimate app. That is a point about the habit, more than about any single app.',
          'Our advice for any cleaner, including ours:',
        ],
        items: [
          'Back up with Time Machine before your first big cleanup.',
          'Open Review on each scan and uncheck anything you don’t recognize.',
          'Be careful with iPhone backups, Downloads and app support files. Those aren’t junk to everyone.',
          'Prefer tools that move files to the Trash first, so you can put them back.',
        ],
      },
      {
        id: 'what-permissions-does-cleanmymac-need',
        title: 'What permissions does CleanMyMac need?',
        paragraphs: [
          "To scan system folders and other apps' caches, CleanMyMac asks for Full Disk Access in System Settings > Privacy & Security. Any serious cleaner or disk analyzer needs this; without it, macOS blocks access to much of your Library folder.",
          'It’s also why the download source matters so much. Full Disk Access is a lot of trust to hand to software. Give it to the genuine, notarized app, never a crack or a lookalike. You can switch it off later in the same settings panel.',
        ],
      },
      {
        id: 'what-about-privacy',
        title: 'What about privacy?',
        paragraphs: [
          "MacPaw publishes aggregate data from its users' cleanups. Its September 2026 storage study analyzed 9.5 million CleanMyMac cleanups, which tells you the app reports usage data back to MacPaw. MacPaw’s own safety page says you can read its privacy policy and manage data-sharing settings.",
          'If that matters to you, check the app’s settings after installing, and read MacPaw’s "Is CleanMyMac safe" page for its own description of what it collects.',
        ],
      },
      {
        id: 'is-cleanmymac-worth-it',
        title: 'Is CleanMyMac worth it?',
        paragraphs: [
          'Safe and worth it are different questions. CleanMyMac makes sense if you’ll use several of its modules regularly: malware scanning, the uninstaller and updater, duplicate finding and cloud cleanup. If you mostly want to understand System Data or clear caches occasionally, you’re paying a subscription (or $119.95 once) for a small part of the suite.',
          'Our ClearDisk vs CleanMyMac comparison lays out where each one is the better pick, including the places CleanMyMac does more.',
        ],
        links: [
          {
            label: 'ClearDisk vs CleanMyMac',
            href: '/cleardisk-vs-cleanmymac',
          },
        ],
      },
      {
        id: 'if-you-installed-a-cracked-or',
        title: 'If you installed a cracked or suspicious copy',
        paragraphs: [],
        items: [
          'Quit and delete the app, plus any helper it installed. Our uninstall guide covers leftovers.',
          'Check login and background items in System Settings > General > Login Items & Extensions. See removing background items.',
          'Revoke Full Disk Access for anything you don’t recognize in Privacy & Security.',
          'Run a reputable malware scanner from a trusted source.',
          'Change passwords for email, banking and any crypto wallets from a different, clean device, since stealers target saved passwords and wallets.',
        ],
        links: [
          {
            label: 'Uninstall apps and their leftovers',
            href: '/uninstall-apps-on-mac',
          },
          {
            label: 'Remove background items on Mac',
            href: '/remove-background-items-mac',
          },
        ],
      },
      {
        id: 'the-bottom-line',
        title: 'The bottom line',
        paragraphs: [
          'CleanMyMac itself is safe: legit developer, notarized, on the App Store. Stay safe around it by downloading only from official sources, never installing a crack, and reading every scan before you clean. If the price is what’s pushing you toward a crack, a legal free or one-time tool is the safer move; a free ClearDisk scan is one of them.',
          '',
        ],
      },
    ],
    questions: [
      {
        q: 'Is CleanMyMac a virus?',
        a: 'No. The genuine app from MacPaw is code-signed and notarized by Apple, and it’s on the Mac App Store. Fake and cracked copies distributed elsewhere have carried malware, though.',
      },
      {
        q: 'Is CleanMyMac approved by Apple?',
        a: 'It’s notarized, which means Apple’s automated check found no known malware, and the App Store version passed App Review. Apple doesn’t recommend or endorse it.',
      },
      {
        q: 'Is it safe to download CleanMyMac from other websites?',
        a: 'No. Download only from macpaw.com or the Mac App Store. In 2026, Malwarebytes documented a fake CleanMyMac site that installed an information stealer.',
      },
      {
        q: 'Can CleanMyMac delete important files?',
        a: 'It can delete what you tell it to. Its scans preselect many junk types, so review each list before cleaning, and be careful with iPhone backups, Downloads and app support files.',
      },
      {
        q: 'Why does CleanMyMac need Full Disk Access?',
        a: 'To scan caches and files in protected folders like your Library. Any cleaner or disk analyzer needs it to see the whole disk. Grant it only to software from a trusted source.',
      },
      {
        q: 'Is there a safe free alternative to CleanMyMac?',
        a: 'Yes. macOS’s own Storage settings, AppCleaner, OnyX, GrandPerspective and ClearDisk’s free scan are all legitimate options. Our CleanMyMac alternatives guide compares them.',
      },
    ],
    related: [
      'cleanmymac-alternative',
      'cleardisk-vs-cleanmymac',
      'best-free-mac-cleaner',
      'uninstall-apps-on-mac',
      'remove-background-items-mac',
    ],
    sources: [
      {
        label: 'Nektony: CleanMyMac review',
        url: 'https://nektony.com/reviews/cleanmymac-review',
      },
      {
        label: 'Apple Developer: notarizing macOS software before distribution',
        url: 'https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution',
      },
      {
        label: 'Malwarebytes: fake CleanMyMac site installs SHub Stealer',
        url: 'https://www.malwarebytes.com/blog/threat-intel/2026/03/fake-cleanmymac-site-installs-shub-stealer-and-backdoors-crypto-wallets',
      },
      {
        label: 'Clubic: fake cracked CleanMyMac in circulation',
        url: 'https://www.clubic.com/actualite-529206-une-fausse-version-crackee-de-cleanmymac-circule-comment-vous-en-proteger.html',
      },
      {
        label: 'MacPaw: System Junk documentation',
        url: 'https://macpaw.com/support/cleanmymac-x/knowledgebase/system-junk',
      },
      {
        label: 'MacPaw: Mac storage junk study',
        url: 'https://macpaw.com/insights/mac-storage-junk-explained',
      },
      {
        label: 'MacPaw: is CleanMyMac safe',
        url: 'https://macpaw.com/how-to/is-cleanmymac-safe',
      },
    ],
  },
  {
    slug: 'mac-menu-bar-system-monitor',
    title: 'Best Menu Bar System Monitor for Mac (2026): 6 Picks',
    h1: 'Best menu bar system monitor for Mac (2026): 6 picks',
    description:
      'Compare the best Mac menu bar system monitors: Stats (free), iStat Menus, ClearDisk, MenuMeters, TG Pro and Activity Monitor, by price and depth.',
    summary:
      'The best free menu bar system monitor for Mac is Stats, an open-source app that shows CPU, GPU, memory, disk, network, sensors and battery. The most detailed is iStat Menus, about $12 on the Mac App Store. If you want a monitor that also tells you which app is slowing your Mac and what’s filling your disk, ClearDisk combines both, with free viewing. And if you’d rather install nothing, Activity Monitor can put a live CPU graph in your Dock.',
    published: '2026-12-28',
    updated: '2026-12-28',
    sections: [
      {
        id: 'key-takeaways',
        title: 'Key takeaways',
        paragraphs: [],
        items: [
          'Stats is the best free pick: open source, MIT-licensed, modular, and works on Intel and Apple silicon.',
          'iStat Menus has the deepest data and customization, including history graphs and per-app network use.',
          'ClearDisk shows CPU, memory pressure, disk and the heaviest apps, and connects them to a storage scan.',
          'TG Pro is the specialist for temperatures and fans.',
          'Watch the monitor’s own footprint. A monitor that refreshes every half second adds load of its own.',
        ],
      },
      {
        id: 'quick-comparison',
        title: 'Quick comparison',
        paragraphs: [],
        table: {
          head: ['App', 'Price', 'Shows', 'Best for'],
          rows: [
            [
              'Stats',
              'Free, open source',
              'CPU, GPU, memory, disk, network, sensors, battery, Bluetooth',
              'Most people',
            ],
            [
              'iStat Menus 7',
              'About $12 (App Store)',
              'Everything above plus history, weather, detailed sensors',
              'Power users',
            ],
            [
              'ClearDisk',
              'Free to view, $10 once for actions',
              'CPU, memory pressure, disk, Up to five heaviest apps',
              'Finding what’s slowing your Mac',
            ],
            ['TG Pro', 'Paid', 'Temperatures, fans', 'Heat and fan control'],
            [
              'MenuMeters',
              'Free, open source',
              'CPU, memory, disk, network',
              'Minimalists',
            ],
            [
              'Activity Monitor',
              'Built in',
              'CPU, network or disk in the Dock',
              'No install',
            ],
          ],
        },
      },
      {
        id: 'what-a-menu-bar-monitor-is',
        title: 'What a menu bar monitor is good for',
        paragraphs: [
          'Activity Monitor gives you everything, but you have to open it and know where to look. A menu bar monitor keeps the few numbers that matter visible all the time:',
          'Pick the one that shows the numbers you’ll act on. Ten graphs you never read are just clutter.',
        ],
        items: [
          'CPU load, so you notice a runaway process before the fans spin up.',
          'Memory pressure, the number that actually tells you whether you’re short on RAM. See how to free up RAM on Mac.',
          'Disk space, so a full drive doesn’t catch you mid-export.',
          'Network, to spot an app quietly uploading or downloading.',
          'Temperature, on Macs where heat throttling matters.',
        ],
        links: [
          {
            label: 'How to free up RAM on Mac',
            href: '/free-up-ram-on-mac',
          },
        ],
      },
      {
        id: 'stats-best-free-menu-bar-monitor',
        title: '1. Stats: best free menu bar monitor',
        paragraphs: [
          'Stats, by the developer known as exelban, is free, open source under the MIT license, and has become the default recommendation for a free Mac system monitor.',
          'Each metric is a separate module you can turn on or off: CPU, GPU, memory, disk, network, sensors, battery, Bluetooth devices and a clock. Click any menu bar item for a detailed popup. Cindori’s September 2026 comparison confirms support for both Intel and Apple silicon Macs, and the project’s GitHub page listed version 3.1.1 when we checked on November 29, 2026.',
          'Watch out for: turning on every module crowds the menu bar fast. Start with CPU and memory, then add what you need. Some sensor readings vary by Mac model.',
          'Best for: almost everyone who wants live numbers without paying.',
        ],
      },
      {
        id: 'istat-menus-best-for-depth-and',
        title: '2. iStat Menus: best for depth and customization',
        paragraphs: [
          'iStat Menus from Bjango has been the go-to paid system monitor for years. Version 7 was a full redesign, and the Mac App Store listed version 7.30 at $11.99 in the US when we checked on November 29, 2026. It is also sold directly by Bjango.',
          'It covers CPU, GPU, memory, disks, network, sensors, battery and weather, with history graphs and highly configurable menu bar layouts. Mole’s comparison notes extras like per-app bandwidth and drive S.M.A.R.T. status.',
          'Watch out for: the sheer number of options can be a lot if you just want a CPU meter.',
          'Best for: power users, developers running heavy builds, and anyone who wants history graphs and fine control.',
        ],
      },
      {
        id: 'cleardisk-best-for-why-is-my',
        title: '3. ClearDisk: best for "why is my Mac slow?"',
        paragraphs: [
          'This one is ours. Most monitors show you numbers. ClearDisk’s Why Slow view is built to answer the question behind them: which app is causing this?',
          'Its menu-bar monitor shows CPU, memory, disk space and up to five of the heaviest running apps. The Why Slow view adds memory pressure and puts it all in one window. Because it’s also a storage scanner, you can go from "disk is nearly full" to a breakdown of System Data, caches and large files in the same app.',
          'Viewing is free. A $10 one-time license adds actions like quitting a heavy app (with confirmation), cleanup that moves files to the Trash first, and browser tab cleanup for Chrome, Brave and Edge.',
          'Watch out for: fewer sensor and network details than Stats or iStat Menus, and it needs macOS 15 or later.',
          'Best for: people who want a monitor that leads to a fix, especially when slowdowns and low storage go together.',
        ],
        links: [
          {
            label: 'Why Slow and the menu-bar monitor',
            href: '/features',
          },
          {
            label: 'Free scanning and the license',
            href: '/pricing',
          },
        ],
      },
      {
        id: 'tg-pro-best-for-temperatures-and',
        title: '4. TG Pro: best for temperatures and fans',
        paragraphs: [
          'TG Pro from Tunabelly Software focuses on heat: CPU and GPU temperatures and fan speeds. On Macs with fans, it can also control fan speed.',
          'Best for: MacBook Pro owners who render, compile or game, and anyone chasing a fan noise problem. If heat is the issue, also see our kernel_task high CPU guide, since that process is how macOS throttles a hot CPU.',
        ],
        links: [
          {
            label: 'kernel_task high CPU on Mac',
            href: '/blog/kernel-task-high-cpu-mac',
          },
        ],
      },
      {
        id: 'menumeters-best-minimal-option',
        title: '5. MenuMeters: best minimal option',
        paragraphs: [
          'MenuMeters is a long-running free, open-source monitor that shows CPU, memory, disk and network in small menu bar graphs. It’s simple and light.',
          'Watch out for: it’s maintained by volunteers and updates are infrequent. Check that the current release supports your macOS version before relying on it.',
          'Best for: people who want tiny graphs and nothing else.',
        ],
      },
      {
        id: 'activity-monitor-s-dock-icon-the',
        figure: {
          src: '/guides/activity-monitor-cpu-history.jpg',
          alt: 'Activity Monitor CPU History window on a 16-core Apple silicon Mac, with one graph per efficiency and performance core',
          width: 1624,
          height: 728,
          caption:
            'Activity Monitor’s CPU History window (Window → CPU History) on a MacBook Pro with an M4 Max, macOS 27.0.1, November 29, 2026. It is a built-in per-core view that needs no extra app.',
        },
        title: '6. Activity Monitor’s Dock icon: the built-in option',
        paragraphs: [
          'If you’d rather not install anything, Activity Monitor can show live data in its Dock icon:',
          'Keep Activity Monitor open (you can close its window) and the Dock icon becomes a live graph. You can also open Window > CPU Usage for a small floating meter.',
          'Watch out for: it lives in the Dock and shows one metric at a time.',
          'Best for: occasional checks, and anyone on a work Mac where installing apps isn’t allowed.',
        ],
        items: [
          'Open Activity Monitor.',
          'Choose View > Dock Icon.',
          'Pick Show CPU Usage, Show CPU History, Show Network Usage or Show Disk Activity.',
        ],
      },
      {
        id: 'how-to-choose',
        title: 'How to choose',
        paragraphs: [
          'Whichever you pick, set the refresh interval to 1 or 2 seconds unless you need more. Faster updates mean the monitor itself uses more CPU.',
        ],
        items: [
          'Want it free and complete? Stats.',
          'Want every detail and history graphs? iStat Menus.',
          'Want to know which app is slowing you down, and fix storage too? ClearDisk.',
          'Fighting heat or fan noise? TG Pro.',
          'Want zero installs? Activity Monitor’s Dock icon.',
        ],
      },
      {
        id: 'what-the-numbers-mean',
        title: 'What the numbers mean',
        paragraphs: ['A monitor is only useful if you know when to act:'],
        items: [
          'CPU near 100% per core while idle for minutes means something’s stuck. Find it in Activity Monitor. Our guide to Mac background processes explains the common system names.',
          'Memory pressure yellow or red matters more than "memory used." Green is fine even if RAM looks full.',
          'Swap used growing over days suggests an app with a memory leak; a restart clears it.',
          'A nearly full disk slows things down and limits swap. See what’s taking up space on your Mac.',
          'WindowServer high usually traces back to displays or windows. See WindowServer high CPU.',
        ],
        links: [
          {
            label: 'Mac background processes explained',
            href: '/mac-processes-explained',
          },
          {
            label: 'Find what is taking up space on your Mac',
            href: '/find-what-is-filling-disk-mac',
          },
          {
            label: 'WindowServer high CPU on Mac',
            href: '/windowserver-high-cpu-mac',
          },
        ],
      },
      {
        id: 'the-bottom-line',
        title: 'The bottom line',
        paragraphs: [
          'Install Stats if you want free live numbers, iStat Menus if you want every detail, and ClearDisk if you want the numbers to point you at the app or the storage problem behind a slowdown. Keep the refresh rate modest, and watch memory pressure over "memory used."',
          '',
        ],
      },
    ],
    questions: [
      {
        q: 'What is the best free system monitor for Mac?',
        a: 'Stats. It’s free, open source and shows CPU, GPU, memory, disk, network, sensors and battery in the menu bar, on both Intel and Apple silicon Macs.',
      },
      {
        q: 'Is iStat Menus worth paying for?',
        a: 'If you want history graphs, detailed sensors, per-app network use and deep customization, yes. For live CPU, memory and network numbers, Stats covers most needs for free.',
      },
      {
        q: 'How do I show CPU usage in the Mac menu bar without an app?',
        a: 'macOS can’t put CPU in the menu bar on its own. The closest built-in option is Activity Monitor’s Dock icon: View > Dock Icon > Show CPU Usage.',
      },
      {
        q: 'Do menu bar monitors slow down a Mac?',
        a: 'Slightly. They sample system data on a timer. At a 1 to 2 second refresh rate, a well-made monitor uses very little CPU. Very fast refresh rates and many modules add more.',
      },
      {
        q: 'Which Mac monitor shows temperatures?',
        a: 'Stats, iStat Menus and TG Pro all show temperature sensors. TG Pro specializes in it and can also control fans on supported Macs.',
      },
      {
        q: 'Can a system monitor fix a slow Mac?',
        a: 'It shows you what’s wrong; the fix is closing the heavy app, freeing memory or clearing storage. ClearDisk combines monitoring with those actions; the others focus on monitoring alone.',
      },
    ],
    related: [
      'free-up-ram-on-mac',
      'mac-processes-explained',
      'windowserver-high-cpu-mac',
      'find-what-is-filling-disk-mac',
      'mac-swap-memory',
    ],
    sources: [
      {
        label: 'Stats on GitHub',
        url: 'https://github.com/exelban/stats',
      },
      {
        label: 'Cindori: iStat Menus alternatives',
        url: 'https://cindori.com/reviews/best-istat-menus-alternatives-mac',
      },
      {
        label: 'MacRumors: iStat Menus 7 released',
        url: 'https://www.macrumors.com/2024/07/31/istat-menus-7-0-brings-new-features',
      },
      {
        label: 'Mac App Store: iStat Menus 7',
        url: 'https://apps.apple.com/app/id6499559693',
      },
      {
        label: 'Mole: iStat Menus alternatives',
        url: 'https://mole.fit/blog/istat-menus-alternative.md',
      },
    ],
  },
];
