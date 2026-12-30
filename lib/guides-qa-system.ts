import type { Guide } from './guides.ts';

const memoryUsage = {
  label: 'Apple: view memory usage in Activity Monitor',
  url: 'https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac',
};
const needMoreRam = {
  label: 'Apple: check if your Mac needs more RAM',
  url: 'https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac',
};

export const systemQaGuides: Guide[] = [
  {
    slug: 'free-command-on-mac',
    title: '“free: command not found” on Mac: Check RAM in Terminal',
    h1: 'What to use instead of the Linux free command on Mac',
    description:
      'Fix “free: command not found” on Mac: use top -l 1, vm_stat, sysctl and memory_pressure in Terminal to check used, free and swap RAM on macOS accurately.',
    summary:
      'macOS does not include the Linux free command, which is why running free in Terminal returns “free: command not found”. Instead, run top -l 1 | grep "^PhysMem:" for a one-line RAM summary, sysctl hw.memsize vm.swapusage for total RAM and swap, or vm_stat and memory_pressure for page-level memory diagnostics.',
    published: '2026-09-24',
    updated: '2026-10-15',
    sections: [
      {
        id: 'top-one-liner',
        title: '1. Get a one-line summary with top',
        paragraphs: [
          'Linux’s free prints total, used and free memory in one small table. The nearest thing on a Mac is top in logging mode: -l 1 takes a single sample and exits instead of opening the live screen, and grep keeps only the memory line. A read-only check on macOS 27.0.1 returned “PhysMem: 116G used (5944M wired, 165M compressor), 12G unused.” This is one machine’s observation, not a target for yours; the values change as apps run.',
          'Used covers memory apps hold, wired memory the system must keep in RAM, and the compressor, which stores squeezed pages in RAM instead of writing them to disk. Unused is RAM holding nothing at all. macOS also keeps recently used files cached in spare RAM. A small unused figure alone cannot tell you whether the workload is short of memory.',
        ],
        code: ['top -l 1 | grep "^PhysMem:"'],
      },
      {
        id: 'sysctl-total-swap',
        title: '2. Add total RAM and swap with sysctl',
        paragraphs: [
          'On macOS, sysctl exposes installed RAM and swap separately. hw.memsize returns bytes; dividing by 1,073,741,824 gives gibibytes (GiB), not decimal gigabytes (GB). The second command prints one decimal place. Our check returned 137438953472 bytes, or 128.0 GiB. vm.swapusage reports swap total, used and free; our sample showed zero for all three.',
          'Swap on a Mac isn’t a fixed partition. macOS creates swap files on the startup disk as it needs them, so the total grows and shrinks, and a few gigabytes of swap in use on a busy day is not a fault on its own. The swap guide explains where those files live and when swap is a warning sign.',
        ],
        code: [
          'sysctl hw.memsize vm.swapusage',
          'sysctl -n hw.memsize | awk \'{printf "%.1f GiB\\n", $1 / 1073741824}\'',
        ],
      },
      {
        id: 'vm-stat-pages',
        title: '3. Read vm_stat, and convert pages to bytes',
        paragraphs: [
          'Read the page size in the first line of vm_stat instead of assuming a value from the chip type. pagesize provides a separate check. Our run reported 16384 bytes. For a row measured in pages, multiply its count by that size to get bytes, then divide by 1048576 for MiB. For example, 1024 pages at 16384 bytes per page is 16 MiB; this arithmetic example is not a measurement of free RAM.',
          'Free, active, inactive and wired are memory-state counts. Wired pages cannot be paged out. Pages occupied by compressor measures the space holding compressed data; Pages stored in compressor counts the pages represented there. Do not add every row together: some describe overlapping classifications, and rows such as Translation faults count events rather than a current amount of RAM.',
          'vm_stat -c 3 1 takes three samples one second apart. In our test, free and active remained current page counts while faults and pageins became interval event counts after the first sample. The installed manual describes interval differences broadly; do not subtract or convert every column as if it had the same meaning. Control-C stops a repeating command.',
        ],
        code: ['pagesize', 'vm_stat', 'vm_stat -c 3 1'],
      },
      {
        id: 'memory-pressure-command',
        title: '4. Use memory_pressure as a separate diagnostic',
        paragraphs: [
          'With no options, memory_pressure printed aggregate memory counters and “System-wide memory free percentage: 94%” in our macOS 27.0.1 check. That percentage is not a documented substitute for Linux’s available column or a promise that an app can allocate that much RAM. Do not turn it into a pass/fail threshold. Use Activity Monitor’s graph and the symptoms of your actual workload.',
          'Run only the no-option form shown here for this check. The manual documents -l and -p as pressure-generating options and -S as simulated pressure. Those modes alter system conditions and are not part of this guide. We did not run them.',
        ],
        code: ['memory_pressure'],
      },
      {
        id: 'why-free-looks-low',
        title: 'Why free memory looks low, and what to watch instead',
        paragraphs: [
          'macOS uses RAM for file caching and can compress memory or use startup-disk space for swap. Apple’s Activity Monitor guide makes the point directly: having free or unused memory doesn’t necessarily improve performance. A small unused figure from top, or a low free count from vm_stat, is not a reason to act.',
          'The figure that tells you whether the Mac is short of memory is the Memory Pressure graph in Activity Monitor’s Memory tab. Apple describes green as RAM being used efficiently, yellow as a sign the Mac might eventually need more RAM, and red as a sign it needs more. If pressure stays high during slowdowns, save your work and quit an unneeded app normally, then watch the graph again. Do not delete swap files or force a memory purge to improve a counter.',
        ],
      },
      {
        id: 'free-alias',
        title: 'RAM checks versus free disk space',
        paragraphs: [
          'If your problem is a full startup disk, use the disk-space guide linked below. RAM counters describe working memory; removing files does not add physical RAM. Swap uses disk space, but its presence alone does not identify the cause of a slowdown.',
          'If a command reports an error or prints no matching line, do not interpret that as zero memory. Read the error and use Activity Monitor as the fallback. The examples were checked on macOS 27.0.1; labels and available fields can vary by release. They do not require installing a cleaner or editing your shell profile.',
        ],
      },
    ],
    questions: [
      {
        q: 'Is there a free command on Mac like on Linux?',
        a: "No, macOS doesn't include free, but top -l 1 | grep PhysMem gives a similar one-line summary of used and unused RAM. Adding sysctl vm.swapusage covers swap, and vm_stat gives the detailed page-level breakdown that free doesn't have.",
      },
      {
        q: 'Why does my Mac show so little free memory in Terminal?',
        a: "macOS keeps recently used files cached in spare RAM and hands it back when an app needs it, so a small unused figure alone does not establish a shortage. Apple's own guidance says having free or unused memory doesn't necessarily improve performance.",
      },
      {
        q: 'How do I check RAM pressure on Mac from Terminal?',
        a: 'Run memory_pressure without options for diagnostic counters, but do not treat its percentage as Linux available memory. In Activity Monitor, check the Memory Pressure graph while the slowdown happens. Green means efficient use; sustained yellow or red warrants reviewing the apps using memory.',
      },
      {
        q: 'How much RAM does my Mac have, checked from Terminal?',
        a: 'Run sysctl hw.memsize, which returns the installed RAM in bytes; dividing by 1,073,741,824 converts it to GiB (gibibytes). vm.swapusage separately reports swap total, used and free, noting that swap on a Mac is encrypted and grows or shrinks as needed rather than living in a fixed partition.',
      },
    ],
    related: [
      'mac-swap-memory',
      'purge-command-mac-memory',
      'mac-out-of-application-memory',
      'check-disk-space-mac-terminal',
    ],
    sources: [
      memoryUsage,
      needMoreRam,
      {
        label: 'Apple Developer: about the virtual memory system (archived)',
        url: 'https://developer.apple.com/library/archive/documentation/Performance/Conceptual/ManagingMemory/Articles/AboutMemory.html',
      },
    ],
  },
  {
    slug: 'mds-stores-high-cpu-mac',
    title: 'mds_stores using high CPU on Mac: what Spotlight is doing',
    description:
      'mds, mds_stores and mdworker are Spotlight indexing your Mac. Why they run hot after updates or new drives, how to check them, exclude folders or rebuild.',
    summary:
      'mds and mds_stores are Spotlight’s indexing processes, and high CPU usually means they are building or updating the index, most often after a macOS update, a large file copy or a newly connected drive. Give it time on power; if it never settles, exclude busy folders or rebuild the index.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-the-processes-are',
        title: 'What mds, mds_stores and mdworker do',
        paragraphs: [
          'mds is the metadata server behind Spotlight. Its manual page says it serves every client of the metadata APIs, including Spotlight, has no settings, and shouldn’t be run by hand. mdworker and mdworker_shared are the workers mds uses to scan and index files when a volume is mounted or a file changes. mds_stores, as its name suggests, looks after the index databases themselves, which mdutil calls metadata stores.',
          'Indexing is incremental. Once the index is built, these processes wake when files change and go quiet again. Heavy work follows events that change many files at once: installing a macOS update, restoring from a backup, copying a large folder, unpacking a project with thousands of files, or connecting a drive Spotlight hasn’t seen before.',
        ],
      },
      {
        id: 'confirm-spotlight',
        title: '1. Confirm Spotlight is the busy process',
        paragraphs: [
          'Open Activity Monitor from Applications → Utilities, click CPU and sort by % CPU. Or run the ps line below, which lists each Spotlight process with its current CPU share. Several mdworker_shared processes at once is normal while indexing is under way.',
          'mdutil -s / reports whether indexing is enabled for the startup volume, and mdutil -s -a does the same for every mounted volume, including external drives and disk images. It shows status, not progress. Apple’s Spotlight article notes that, depending on how much data there is, indexing can take hours or even days.',
        ],
        code: [
          "ps -Ac -o pid,pcpu,comm | grep -E 'mds|mdworker'",
          'mdutil -s /',
          'mdutil -s -a',
        ],
      },
      {
        id: 'let-it-finish',
        title: '2. Let it finish',
        paragraphs: [
          'After a macOS update, leave the Mac awake and connected to power for a few hours. Indexing that keeps being interrupted by sleep simply takes longer. Apple says indexing happens after a software update or upgrade, so a busy mds_stores on the first day is expected; the slow-after-update guide covers the rest of that period.',
          'Low free space can hold it up further. The mdutil manual notes that indexing may be delayed by low disk space, and the index needs room to grow. If the startup disk is nearly full, free some space first.',
        ],
      },
      {
        id: 'exclude-busy-folders',
        title: '3. Exclude folders that change all the time',
        paragraphs: [
          'If CPU use never settles, something is probably rewriting files all day: a build folder, a virtual machine disk, a sync folder being downloaded again, or a database a developer tool keeps updating. Spotlight notices each change and indexes it again. Excluding that folder stops the churn without turning Spotlight off.',
          'Open System Settings → Spotlight (Siri & Spotlight on some releases), scroll down and click Search Privacy (Spotlight Privacy on some releases). Click the add button and choose the folder or drive, or drag it into the list. Apple notes two limits: excluding certain folders can mean you aren’t told about some app updates, and a Time Machine backup disk keeps being indexed because Time Machine needs it.',
        ],
      },
      {
        id: 'rebuild-index',
        title: '4. Rebuild the index if search is also wrong',
        paragraphs: [
          'If Spotlight is busy and also misses files you know exist, rebuild the index. Apple’s method uses the same privacy list: add the disk or folder, wait a few seconds, select it, click the remove button, then click Done. Spotlight then indexes it from scratch, so expect mds_stores to be busy again for a while.',
          'mdutil -E does the same from Terminal: it erases the index for the volume you name, and Spotlight rebuilds it. It needs an administrator password. Don’t delete the hidden .Spotlight-V100 folder by hand; macOS protects it, and both supported routes already clear it and start the rebuild.',
        ],
        code: ['sudo mdutil -E /'],
      },
      {
        id: 'when-to-worry',
        title: 'When to look further',
        paragraphs: [
          'Don’t turn indexing off for the whole startup disk to quiet the fan. Apple warns that excluding the internal disk means you won’t be notified about any app updates, and search in Finder and many apps depends on the index.',
        ],
        items: [
          'Still high CPU a day or two after an update, with the Mac left awake: look for a folder that keeps changing and exclude it.',
          'The same external drive is indexed every time you connect it: add it to the privacy list if you never search it.',
          'Spotlight can’t find files you know exist: rebuild the index as above.',
          'mdutil -s shows indexing disabled on the startup volume and you didn’t turn it off: sudo mdutil -i on / turns it back on.',
        ],
      },
    ],
    questions: [
      {
        q: 'Why is mds_stores using so much CPU on my Mac?',
        a: "mds_stores looks after Spotlight's index databases, and high CPU usually means it's building or updating that index, most often after a macOS update, a large file copy or connecting a drive Spotlight hasn't indexed before. Indexing is incremental, so once it's built these processes go quiet again.",
      },
      {
        q: 'How long does Spotlight indexing take on Mac?',
        a: 'Apple says it can take hours or even days, depending on how much data there is. Leaving the Mac awake and connected to power helps, since indexing that keeps being interrupted by sleep simply takes longer to finish.',
      },
      {
        q: 'How do I stop Spotlight from indexing a specific folder on Mac?',
        a: 'Open System Settings, then Spotlight, then Search Privacy, click the add button, and choose the folder or drive, or drag it into the list. This is useful for a folder that changes constantly, since excluding it stops Spotlight reindexing it repeatedly without turning Spotlight off entirely.',
      },
      {
        q: 'How do I rebuild the Spotlight index on Mac?',
        a: 'Add the disk or folder to the Search Privacy list, wait a few seconds, select it, click the remove button, then click Done; Spotlight then indexes it from scratch. From Terminal, sudo mdutil -E does the same, erasing the index for the named volume so Spotlight rebuilds it.',
      },
    ],
    related: [
      'reindex-spotlight-mac',
      'windowserver-high-cpu-mac',
      'mac-slow-after-macos-update',
      'mac-running-slow-low-storage',
      'mac-storage-full',
      'free-command-on-mac',
    ],
    sources: [
      {
        label: 'Apple: about Spotlight indexing and search results',
        url: 'https://support.apple.com/en-us/102321',
      },
      {
        label: 'Apple: prevent Spotlight searches in specific folders or disks',
        url: 'https://support.apple.com/guide/mac-help/mchl1bb43b84/mac',
      },
    ],
  },
  {
    slug: 'purge-command-mac-memory',
    title: 'sudo purge on Mac: What the purge Command Does to Memory',
    h1: 'What sudo purge does on Mac and when to use it',
    description:
      'What sudo purge does on Mac: how the purge command flushes the disk buffer cache in RAM, why it does not free disk space, and how to check memory pressure.',
    summary:
      'Running sudo purge on a Mac flushes the non-essential disk buffer cache held in RAM to simulate a cold cache for performance testing, without clearing app memory or deleting any files on disk. For everyday slowdowns or high System Data, skip sudo purge and check Activity Monitor’s Memory Pressure graph or Storage settings instead.',
    published: '2026-09-24',
    updated: '2026-10-16',
    sections: [
      {
        id: 'what-purge-does',
        title: 'What purge actually does',
        paragraphs: [
          'The installed macOS manual describes purge as a way to approximate a cold disk buffer cache for performance analysis. It explicitly excludes anonymous allocations made through interfaces such as malloc and vm_allocate. That is narrower than saying the command clears all RAM or affects nothing an app uses.',
          'Cached file data helps avoid repeated storage reads. After a cache flush, later reads may have to fetch that data again. The amount reclaimed and how long any slowdown lasts depend on the workload; there is no reliable “a few minutes” rule or guaranteed rise in a particular memory counter.',
        ],
        code: ['man purge'],
      },
      {
        id: 'why-it-rarely-helps',
        title: 'Why it is not routine Mac maintenance',
        paragraphs: [
          'Apple describes Cached Files as file data kept in otherwise unused memory to improve performance. macOS can reuse that memory when it is needed. A large Cached Files value, by itself, is not evidence that the Mac needs cleaning.',
          'purge is not a disk-cleaning command. It does not delete your Downloads, remove app caches from Library, or offer a supported way to remove swap files. A lower memory number after any intervention does not prove the app you care about became faster. Diagnose the symptom rather than scheduling cache flushes.',
        ],
      },
      {
        id: 'three-purges',
        title: 'RAM cache, purgeable memory and purgeable disk space',
        paragraphs: [
          'These names describe different resources. Choose the check that matches the problem you are seeing.',
        ],
        items: [
          'Disk buffer cache: file data held in RAM. This is the cache targeted by the purge command for performance testing.',
          'Purgeable memory: allocations an app marks as discardable under specific memory-management rules. This is not a count of removable files.',
          'Purgeable disk space: storage macOS can reclaim when needed. Inspect Storage settings or Disk Utility for a disk-space problem; the purge command is not its cleanup control.',
        ],
      },
      {
        id: 'if-you-run-it',
        title: 'When a cold-cache test is relevant',
        paragraphs: [
          'A developer might use purge while comparing the same file-reading workload with a warm cache and a cold cache. The test must hold the workload constant and record elapsed time, rather than treating a changing RAM figure as the result. On a normal working Mac, background activity makes a clean comparison difficult.',
          'This guide does not ask you to run sudo purge, schedule it, or install a RAM cleaner. We checked the installed manual on macOS 27.0.1 and used Apple’s Activity Monitor documentation; we did not run purge or measure a before-and-after speed improvement. A missing command or permission error is not a reason to disable security or install an unknown replacement.',
        ],
      },
      {
        id: 'free-memory-that-matters',
        title: 'Check the workload that feels slow',
        paragraphs: [
          'Open Applications → Utilities → Activity Monitor, select Memory, and reproduce the work that feels slow. Watch the Memory Pressure graph over time. Green means memory is being used efficiently at that moment; it does not rule out a slow disk, high CPU use, a network delay or an app-specific problem.',
          'If pressure stays yellow or red while the slowdown occurs, sort by Memory and identify apps you recognize. Save your work, then quit an unneeded app through its own menu and compare responsiveness and pressure. Do not force-quit an unfamiliar system process just because it is near the top.',
          'If an app repeatedly grows during ordinary use, record what triggers it and check the app’s support or updates. A restart can end that session’s processes and relieve symptoms, but an underlying problem can return when the workload resumes. Check startup-disk space too, because swap uses storage.',
        ],
        items: [
          'Pressure is green but the Mac is slow: inspect the relevant CPU, Disk or Network view and the affected app, rather than assuming RAM is the cause.',
          'Pressure improves after quitting a known app: reduce that workload and see whether the improvement persists. A single sample is not a diagnosis.',
          'Swap Used is nonzero: that alone is not a fault. Look at pressure, responsiveness and changes during the workload.',
          'The warning says storage is full: follow a disk-space guide. Free RAM and free storage are different measurements.',
        ],
      },
    ],
    questions: [
      {
        q: 'Does sudo purge clear RAM on Mac?',
        a: 'It flushes the disk buffer cache held in RAM. The macOS manual says it does not affect anonymous memory allocated through interfaces such as malloc or vm_allocate. It is not a general way to clear all app memory.',
      },
      {
        q: 'Should I run purge to speed up my Mac?',
        a: 'Usually no. It is intended for cold-cache performance testing, and later reads may need to fetch cached file data again. Check Activity Monitor’s Memory Pressure during the slowdown before deciding that memory is the problem.',
      },
      {
        q: 'Will purge remove System Data or purgeable disk space?',
        a: 'It is not a disk-cleaning command and should not be used to remove System Data, Library cache folders or swap files. Check Storage settings for disk use and Activity Monitor for RAM pressure.',
      },
      {
        q: 'Does green memory pressure mean nothing is wrong?',
        a: 'It means RAM is being used efficiently at that moment. CPU load, storage, the network or a particular app can still cause slowness. Watch the graph during the actual workload instead of relying on one idle reading.',
      },
    ],
    related: [
      'mac-swap-memory',
      'mac-out-of-application-memory',
      'free-command-on-mac',
      'purgeable-space-on-mac',
    ],
    sources: [
      {
        label: 'Apple: view memory usage in Activity Monitor',
        url: 'https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac',
      },
      {
        label: 'Apple: check if your Mac needs more RAM',
        url: 'https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac',
      },
      {
        label: 'Apple Developer archive: caching and purgeable memory',
        url: 'https://developer.apple.com/library/archive/documentation/Performance/Conceptual/ManagingMemory/Articles/CachingandPurgeableMemory.html',
      },
    ],
  },
  {
    slug: 'remove-background-items-mac',
    title: 'Remove “Allow in the Background” Login Items on Mac',
    h1: 'How to remove background items and LaunchAgents on Mac',
    description:
      'Remove leftover “Allow in the Background” login items on Mac after uninstalling an app: inspect LaunchAgents and LaunchDaemons or reset with sfltool.',
    summary:
      'To remove an “Allow in the Background” entry left behind by an uninstalled Mac app, toggle it off in System Settings → General → Login Items & Extensions, then move its orphaned .plist file from /Library/LaunchAgents, /Library/LaunchDaemons, or ~/Library/LaunchAgents to the Trash and restart. If the stale row still remains after its plist is gone, run sfltool resetbtm in Terminal.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'why-entries-stay',
        title: 'Why the entry outlives the app',
        paragraphs: [
          'Since macOS Ventura, System Settings lists apps that run helpers in the background, and macOS tells you when a new one is added. Many apps install those helpers as launch agents or launch daemons: small property list files that tell launchd, the macOS service manager, which program to run and when. Some also add a privileged helper tool in /Library/PrivilegedHelperTools.',
          'Dragging an app to the Trash doesn’t remove files outside the app, so a plist in /Library/LaunchAgents can stay behind. If it points to a program inside the deleted app, launchd has nothing to run, but the entry can keep its place in the list, sometimes under the developer’s name rather than the app’s.',
        ],
      },
      {
        id: 'turn-it-off',
        title: '1. Turn the item off in System Settings',
        paragraphs: [
          'Open System Settings → General → Login Items & Extensions; Ventura and Sonoma call it Login Items. The background list is App Background Activity in macOS Tahoe and Allow in the Background in earlier releases. Turn off the switch next to the app or developer. Open at Login, at the top, is a separate list of apps that open when you log in; select a leftover there and click the remove button.',
          'Turning an item off stops it running but deletes nothing, which is what you want while you are unsure what it is. If the app is still installed and you use it, prefer the switch to removing files: some apps need their helper to update, sync or back up.',
        ],
      },
      {
        id: 'find-the-file',
        title: '2. Find the file behind the entry',
        paragraphs: [
          'Apple’s launchd documentation names the locations for third-party jobs: /Library/LaunchAgents and /Library/LaunchDaemons for items installed for all users, and ~/Library/LaunchAgents for your account only. File names usually start with the developer’s reversed domain, such as com.example.agent.plist, which makes the owner easy to spot. Leave /System/Library/LaunchAgents and /System/Library/LaunchDaemons alone; they belong to macOS.',
          'plutil -p prints a plist in readable form and changes nothing. Look at ProgramArguments (or Program): it names what the job runs. If that path points into an app you have deleted, the file is a leftover. For a helper tool, codesign shows who signed it, and the Authority line names the developer. Replace the example names with the file you are checking.',
        ],
        code: [
          'ls -l /Library/LaunchAgents /Library/LaunchDaemons ~/Library/LaunchAgents',
          'ls -l /Library/PrivilegedHelperTools',
          'plutil -p /Library/LaunchAgents/com.example.agent.plist',
          'codesign -dvv /Library/PrivilegedHelperTools/com.example.helper 2>&1 | grep Authority',
        ],
      },
      {
        id: 'remove-leftover',
        title: '3. Remove a leftover only when its app is gone',
        paragraphs: [
          'Check the developer’s site for an uninstaller first; it knows every file the app installed, including ones outside these folders. Otherwise, in Finder choose Go → Go to Folder, enter the folder path, and drag the leftover plist to the Trash. Files in /Library ask for an administrator password. Move a helper from /Library/PrivilegedHelperTools only when it plainly belongs to the same app.',
          'Restart afterwards so launchd drops any job it had already loaded, then check the list in System Settings again. Don’t remove files for an app you still use, and don’t remove anything you can’t tie to a specific app; turning its switch off can be undone, while deleting it is a guess. Empty the Trash only after the Mac has run normally for a while.',
        ],
      },
      {
        id: 'reset-with-sfltool',
        title: '4. Reset the list with sfltool if an entry won’t go',
        paragraphs: [
          'Occasionally a row survives after its file is gone, because macOS keeps its own record of login and background items. Apple’s deployment guide documents two commands for that record: sfltool dumpbtm prints the current status of login and background items, and sfltool resetbtm resets the data. macOS may ask for an administrator password.',
          'Resetting is a blunt tool. Restart afterwards; as apps that are still installed register their helpers again, expect background item notifications for apps you already had, and review your switches, because earlier choices may not carry over. Use it once to clear stale entries, not as routine maintenance.',
        ],
        code: ['sfltool dumpbtm', 'sfltool resetbtm'],
      },
    ],
    questions: [
      {
        q: 'How do I remove a background item on Mac after deleting the app?',
        a: 'First turn the item off in System Settings, then General, then Login Items & Extensions, which stops it running without deleting anything. If the entry stays because a leftover launch agent or daemon remains, find its plist in /Library/LaunchAgents, /Library/LaunchDaemons or ~/Library/LaunchAgents and move it to the Trash.',
      },
      {
        q: 'Why does a background item still show for an app I already uninstalled?',
        a: "Dragging an app to the Trash doesn't remove files outside the app, so a launch agent plist pointing into the deleted app can stay behind. It has nothing left to run, but the entry can keep its place in the list, sometimes shown under the developer's name rather than the app's.",
      },
      {
        q: 'How do I find which app a launch agent belongs to on Mac?',
        a: "Use plutil -p to print the plist in readable form, and look at its ProgramArguments or Program line, which names what the job runs; if that path points into an app you've deleted, the file is a leftover. Names usually start with the developer's reversed domain, which also helps identify the owner.",
      },
      {
        q: 'What does sfltool resetbtm do on Mac?',
        a: "It resets the background and login items record that macOS keeps, useful when an entry survives after its underlying file is already gone. It's a blunt tool, since apps still installed will register their helpers again after a restart, so treat it as a one-time fix rather than routine maintenance.",
      },
    ],
    related: [
      'uninstall-apps-on-mac',
      'mac-running-slow-low-storage',
      'application-support-folder-mac',
      'show-library-folder-mac',
    ],
    sources: [
      {
        label: 'Apple: change Login Items & Extensions settings on Mac',
        url: 'https://support.apple.com/guide/mac-help/mtusr003/mac',
      },
      {
        label: 'Apple: manage login items and background tasks on Mac',
        url: 'https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web',
      },
      {
        label: 'Apple Developer: creating launch daemons and agents',
        url: 'https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html',
      },
    ],
  },
  {
    slug: 'uninstall-rosetta-2-mac',
    title: 'How to Uninstall Rosetta 2 on Mac (Size & SIP Rules)',
    h1: 'Can you uninstall Rosetta 2 on an Apple silicon Mac?',
    description:
      'Should you remove Rosetta 2? Understand its protected storage, check Intel-app dependencies and update apps and plug-ins without disabling Mac security.',
    summary:
      'Apple’s current user guidance documents installing Rosetta, but provides no uninstall procedure. Leave its protected files alone. To reduce your reliance on Rosetta, update Intel apps and their plug-ins. Measuring a few visible folders does not tell you the total space used by translated code.',
    published: '2026-09-24',
    updated: '2026-12-30',
    sections: [
      {
        id: 'what-rosetta-is',
        title: 'What Rosetta 2 is',
        paragraphs: [
          'Rosetta 2 translates apps built for Intel processors so they run on a Mac with Apple silicon. If it is missing, macOS asks you to install it when you open an Intel app. Apple also documents installation with softwareupdate --install-rosetta. Intel Macs don’t use it.',
          'It also has an end date in Apple’s plans. Apple’s support article says Rosetta is available on Apple silicon Macs through macOS 27, and that from macOS 28 it will work only for certain older, unmaintained games that rely on Intel frameworks. That is a better reason to review your Intel apps than disk space.',
        ],
      },
      {
        id: 'check-installed',
        title: '1. Check whether Rosetta is installed',
        paragraphs: [
          'These checks apply to a Mac with Apple silicon. pgrep shows whether a matching Rosetta service is running now; no output does not prove Rosetta is absent. The arch line tries to run a small system command as Intel code. A success message confirms that this command ran; an error needs to be read in context, rather than treated as a complete installation diagnosis.',
          'pkgutil lists installer receipts, which can include com.apple.pkg.RosettaUpdateAuto. A receipt records an installation; it does not test whether a particular app or plug-in works. Do not install Rosetta just to measure storage. These commands do not remove anything.',
        ],
        code: [
          '/usr/bin/pgrep oahd',
          'arch -x86_64 /usr/bin/true && echo "Rosetta works"',
          'pkgutil --pkgs | grep -i rosetta',
        ],
      },
      {
        id: 'how-little-space',
        title: '2. Understand what a folder size leaves out',
        paragraphs: [
          'The du command below measures two program locations. It does not measure all Rosetta storage. Apple documents a separate cache of translated code in a protected Data Vault. A small result for these program folders cannot establish the size of that cache or how much space could be reclaimed.',
          'If a path is missing or access is denied, keep the error visible and treat the measurement as incomplete. The ls command displays file flags; a restricted flag identifies system protection. Do not change permissions or disable System Integrity Protection to complete a size estimate.',
          'These folders also do not show that Rosetta is installed. On our M4 Max Mac with macOS 27.0.1, checked December 30, 2026, the arch test failed with “Bad CPU type in executable” and there was no Rosetta receipt or running service. Both folders were still there, at 540K and 680K. Deleting them would not be worth the risk even if macOS allowed it.',
        ],
        code: [
          'du -sh /Library/Apple/usr/libexec/oah /usr/libexec/rosetta',
          'ls -lO /Library/Apple',
        ],
      },
      {
        id: 'why-no-uninstall',
        title: 'Why there is no uninstall',
        paragraphs: [
          'Apple’s installation instructions do not include an uninstall procedure. Its security documentation explains that System Integrity Protection restricts changes to protected operating-system files and that Rosetta controls access to its translation cache. Avoid cleanup instructions that ask you to disable those protections or manually delete Rosetta’s files.',
          'An Intel app still needs translation on Apple silicon. Removing support can interrupt an app, installer or plug-in you use. Review those dependencies first. If disk space is the problem, inspect large personal files and app-managed storage instead of trying to remove this system component.',
        ],
      },
      {
        id: 'find-intel-apps',
        title: '3. Find the apps that still need Rosetta',
        paragraphs: [
          'For one app, select it in Finder and choose File → Get Info. Application (Intel) identifies an Intel app; Universal and Apple silicon apps can run natively. A Universal app may still have Open using Rosetta enabled to load an Intel-only plug-in. Check the app’s extensions, updaters and other add-ons separately before concluding that you no longer need translation.',
          'For a broader list, open System Information and review Applications under Software. The Terminal filter below extracts Intel entries from the English-language report; no matches do not prove there are no Intel components. Report formatting and language can affect this filter. It is an inventory aid, not a complete compatibility check.',
          'Command-line tools count too. Homebrew’s default Apple silicon prefix is /opt/homebrew; /usr/local can hold a separate Intel installation. brew config reports the installation selected by your shell, not every installation on the Mac. Skip this command if you do not use Homebrew, and do not delete either prefix as a shortcut.',
        ],
        code: [
          "system_profiler SPApplicationsDataType | awk '/^    [^ ].*:$/ {app=$0} /Kind: Intel/ {print app}'",
          "brew config | grep -E 'HOMEBREW_PREFIX|Rosetta'",
        ],
        links: [
          {
            label:
              '5 ways to find Intel apps on Mac before macOS 28 drops Rosetta',
            href: '/find-intel-apps-on-mac',
          },
        ],
      },
      {
        id: 'check-after-updating',
        title: '4. Check your work after updating',
        paragraphs: [
          'Use the App Store, the app’s updater or its developer’s website to find an Apple silicon version. Update required plug-ins too. After saving your work, quit and reopen the app, then try a normal task with a copy of a document or project.',
          'If a Universal app has Open using Rosetta selected, deselect it only after its required add-ons support Apple silicon. Confirm that the app opens and the needed plug-ins load. If they fail, restore the setting while you check compatibility with the developer. Keep your working project backups.',
          'A successful check confirms that workflow on your current Mac. It does not establish compatibility with every future macOS release or the limited game exceptions Apple describes for macOS 28.',
        ],
      },
    ],
    questions: [
      {
        q: 'Can you uninstall Rosetta 2 on Mac?',
        a: 'Apple’s current installation guidance provides no uninstall procedure. Leave protected Rosetta files alone and update the Intel apps and add-ons you rely on. Do not disable Mac security to remove them.',
      },
      {
        q: 'How much space does Rosetta 2 take up on Mac?',
        a: 'A measurement of its visible program folders is not a total. Rosetta also keeps translated code in a protected cache, as Apple’s security documentation explains. This guide does not establish a universal size or an amount that is safe to reclaim.',
      },
      {
        q: 'How do I check if an app needs Rosetta 2 on Mac?',
        a: 'In Finder, select the app and choose File then Get Info. Intel apps need translation on Apple silicon. Universal apps can run natively but may be set to Open using Rosetta for Intel-only add-ons. Check plug-ins, extensions and updaters as well as the main app.',
      },
      {
        q: 'Will Rosetta 2 stop working on newer macOS?',
        a: "Apple's support article says Rosetta is available on Apple silicon Macs through macOS 27, and from macOS 28 it will only work for certain older, unmaintained games that rely on Intel frameworks. That's a good reason to find and replace remaining Intel apps rather than a storage concern.",
      },
    ],
    related: [
      'find-intel-apps-on-mac',
      'find-large-files-on-mac',
      'uninstall-apps-on-mac',
      'delete-built-in-apps-mac',
      'how-to-check-storage-on-mac',
      'mac-running-slow-low-storage',
    ],
    sources: [
      {
        label: 'Apple: using Intel-based apps on a Mac with Apple silicon',
        url: 'https://support.apple.com/en-us/102527',
      },
      {
        label: 'Apple: about System Integrity Protection on your Mac',
        url: 'https://support.apple.com/en-us/102149',
      },
      {
        label:
          'Apple Platform Security: Rosetta translation and its protected cache',
        url: 'https://support.apple.com/guide/security/secebb113be1/web',
      },
      {
        label: 'Homebrew: default installation prefixes',
        url: 'https://docs.brew.sh/FAQ#why-is-the-default-installation-prefix-opthomebrew-on-apple-silicon',
      },
    ],
  },
  {
    slug: 'delete-built-in-apps-mac',
    title: 'Can you delete Safari, Mail or GarageBand on Mac?',
    description:
      'Safari, Mail and Chess sit on the Mac’s read-only system volume and can’t be deleted. GarageBand, iMovie, Pages, Numbers and Keynote can. How to tell which.',
    summary:
      'Safari, Mail, Chess and the other apps that come with macOS can’t be deleted: they live on a sealed, read-only system volume, and the space they use belongs to macOS. Apple’s App Store apps, such as GarageBand, iMovie, Keynote, Pages and Numbers, can be deleted like any other app and reinstalled from the App Store.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'why-they-wont-delete',
        title: 'Why Safari, Mail and Chess won’t delete',
        paragraphs: [
          'Since macOS Catalina, the operating system runs from a dedicated volume named Macintosh HD that is read-only, while your files and apps live on a separate Macintosh HD - Data volume; Finder shows the two as one. Apps that ship with macOS are part of that system volume. Drag one to the Trash and Finder replies that it “can’t be modified or deleted because it’s required by macOS.”',
          'Since macOS Big Sur, that volume is also cryptographically sealed, and the Mac checks the seal at startup. Removing a built-in app would mean switching those protections off, and there would be nothing to gain: the space belongs to macOS itself and isn’t storage you can reclaim. Storage settings count it under macOS, the category for the system itself; the macOS storage guide explains why that figure is large.',
        ],
      },
      {
        id: 'tell-them-apart',
        title: '1. Tell a built-in app from an App Store app',
        paragraphs: [
          'Built-in apps live in /System/Applications, even though Finder shows them in the Applications folder alongside yours; anything the ls line lists is part of macOS. Safari is a special case: /Applications/Safari.app is a link into a separately updated part of the system, and it can’t be deleted either.',
          'System Information answers for every app: hold Option, choose Apple menu → System Information, then click Applications under Software. The Obtained from column reads Apple for built-in apps and App Store for anything installed from the App Store, including Apple’s own. The awk line prints that App Store group, and the mount line shows the startup volume flagged sealed and read-only.',
        ],
        code: [
          'ls /System/Applications',
          "system_profiler SPApplicationsDataType | awk '/^    [^ ].*:$/ {app=$0} /Obtained from: App Store/ {print app}'",
          "mount | grep ' on / '",
        ],
      },
      {
        id: 'delete-app-store-apps',
        title: '2. Delete GarageBand, iMovie, Keynote, Pages or Numbers',
        paragraphs: [
          'These come from the App Store, so they uninstall like any App Store app. Apple’s App Store guide describes clicking Apps in the Dock, then clicking and holding the app’s icon until it jiggles and clicking its Close button. You can also drag the app from the Applications folder to the Trash in Finder. Older macOS releases offer the same jiggle-and-delete in Launchpad.',
          'Your documents stay where they are, because deleting an app doesn’t remove the files you made with it. The same goes for content these apps download: GarageBand’s sound library lives outside the app, and iMovie keeps its library in your Movies folder. The linked guides cover removing each of those, and that is usually where the real space is.',
          'To get an app back, open the App Store, click your name at the bottom of the sidebar, find the app in your purchases and click the download button.',
        ],
      },
      {
        id: 'hide-what-stays',
        title: '3. Keep the ones you can’t delete out of your way',
        paragraphs: [
          'Control-click a built-in app in the Dock and choose Options → Remove from Dock. To stop Safari or Mail opening links, pick another default web browser in System Settings → Desktop & Dock, and another default email reader in Mail → Settings → General.',
          'None of this changes storage; it only keeps the apps out of sight. If the goal is space, the storage guides show what is actually using it.',
        ],
      },
      {
        id: 'what-not-to-try',
        title: 'What not to try',
        paragraphs: [
          'Instructions that tell you to disable System Integrity Protection, mount the system volume as writable or delete from /System either predate the sealed system volume or ignore it. On current macOS they fail, break the seal the Mac verifies at startup, or both. Apple’s uninstall article is plain that you can’t use Finder to delete apps your Mac requires, and there is no supported workaround.',
          'If a built-in app misbehaves, update macOS. If you simply don’t want it, hiding it costs nothing.',
        ],
      },
    ],
    questions: [
      {
        q: 'Can I delete Safari or Mail on Mac?',
        a: "No, Safari, Mail and other apps that come with macOS can't be deleted because they live on a sealed, read-only system volume, and Finder will say the app can't be modified or deleted because it's required by macOS. The space they use belongs to macOS itself, not storage you can reclaim.",
      },
      {
        q: 'Can I delete GarageBand or iMovie on Mac?',
        a: 'Yes, these come from the App Store, so they uninstall like any other App Store app, either by clicking and holding the icon in the Dock until it jiggles and clicking its Close button, or dragging it to the Trash in Finder. Your documents and any content the apps download stay in place.',
      },
      {
        q: 'How do I get GarageBand back after deleting it on Mac?',
        a: "Open the App Store, click your name at the bottom of the sidebar, find the app among your purchases, and click the download button. Deleting an App Store app like GarageBand doesn't remove files you made with it, so your projects will still be there when you reinstall.",
      },
      {
        q: 'Should I disable System Integrity Protection to remove built-in Mac apps?',
        a: "No, this isn't a supported workaround: it fails, breaks the seal the Mac verifies at startup, or both, and Apple's own uninstall documentation says built-in apps required by macOS can't be deleted through Finder. Lowering the Mac's protection to save no real space isn't worth it.",
      },
    ],
    related: [
      'uninstall-rosetta-2-mac',
      'uninstall-apps-on-mac',
      'garageband-sound-library-mac',
      'imovie-library-taking-up-space',
      'macos-storage-category-size',
    ],
    sources: [
      {
        label: 'Apple: about the read-only system volume in macOS',
        url: 'https://support.apple.com/en-us/101400',
      },
      {
        label: 'Apple: delete or uninstall apps on Mac',
        url: 'https://support.apple.com/en-us/102610',
      },
      {
        label: 'Apple: install and uninstall App Store purchases on Mac',
        url: 'https://support.apple.com/guide/app-store/install-and-uninstall-purchased-apps-fir0fb69db23/mac',
      },
    ],
  },
  {
    slug: 'com-apple-bird-taking-space',
    title: 'com.apple.bird High Disk Usage or Caches on Mac Explained',
    h1: 'What com.apple.bird is on Mac and why its cache grows',
    description:
      'Why com.apple.bird and iCloud Drive use disk space or CPU on Mac: compare ~/Library/Caches/com.apple.bird and Mobile Documents, and shrink local copies.',
    summary:
      'bird is the macOS background daemon that syncs iCloud Drive, and com.apple.bird is its cache identifier; when tools report high disk usage under bird, the space is almost always downloaded iCloud Drive files in ~/Library/Mobile Documents rather than the cache folder itself. Use Finder’s Remove Download or enable Optimize Mac Storage to free local space safely without deleting your cloud files.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'what-bird-is',
        title: 'What bird and cloudd are',
        paragraphs: [
          'bird’s manual page calls it one of the system daemons behind Documents in the Cloud, the feature now called iCloud Drive: it keeps the files on your Mac and in iCloud in step. cloudd is the CloudKit daemon, which syncs data for apps that store it in iCloud. You may see fileproviderd working alongside them. The manual pages say these daemons have no settings and shouldn’t be run by hand.',
          'Their activity rises when there is a lot to sync: turning on Desktop & Documents Folders, adding a large folder, signing in on a new Mac, or catching up after iCloud storage was full. High CPU during that work is expected and should fade once everything has synced.',
        ],
      },
      {
        id: 'where-the-space-is',
        title: '1. See where the space actually is',
        paragraphs: [
          'Three locations are involved. ~/Library/Caches/com.apple.bird is bird’s cache. ~/Library/Mobile Documents holds the iCloud Drive files stored on this Mac, including the folders apps keep there; Finder presents it as iCloud Drive. ~/Library/Application Support/CloudDocs holds bird’s own database of iCloud Drive items.',
          'On a Mac we tested with macOS Tahoe 26.6, the com.apple.bird cache was empty, Mobile Documents held the downloaded iCloud Drive files, and listing CloudDocs returned “Operation not permitted”: macOS protects it unless Terminal has Full Disk Access. If an app labels a large amount of storage as bird, check Mobile Documents first, because that is where downloaded iCloud Drive files are counted.',
        ],
        code: [
          'du -sh ~/Library/Caches/com.apple.bird',
          'du -sh ~/"Library/Mobile Documents"',
          'ls ~/"Library/Application Support/CloudDocs"',
        ],
      },
      {
        id: 'reduce-local-copy',
        title: '2. Reduce the local copy the supported way',
        paragraphs: [
          'In Finder, open iCloud Drive, Control-click files or folders you don’t need offline and choose Remove Download. They stay in iCloud and on your other devices, and download again when you open them. To let macOS do this automatically, go to System Settings → your name → iCloud → Drive and turn on Optimize Mac Storage; Apple says older documents are then kept only in iCloud when space is needed.',
          'If you want some files on this Mac only, Apple’s route is to drag them from iCloud Drive to a folder outside it, such as Downloads. They are copied to the Mac and removed from iCloud Drive on all your devices, which frees iCloud storage rather than Mac storage.',
          'Items marked Keep Downloaded are exempt, so clear that option on anything you no longer need offline. ClearDisk’s iCloud Doctor section lists iCloud Drive local copies and never deletes the cloud originals, which helps if you want to see the largest ones first.',
        ],
      },
      {
        id: 'why-not-delete',
        title: 'Why deleting bird’s folders is risky',
        paragraphs: [
          'Deleting inside Mobile Documents isn’t clearing a cache; it removes those files from iCloud Drive. Apple notes that items dragged out of iCloud Drive are removed from iCloud Drive on all your devices. Files still waiting to upload may exist only on this Mac: Apple says that when iCloud storage is full, a document stays on your Mac and uploads once space is available.',
          'CloudDocs is bird’s record of what is in sync, and removing it isn’t a documented fix for anything, so leave it alone. The cache folder was empty on our test Mac, so clearing it is unlikely to free space worth the trouble.',
        ],
      },
      {
        id: 'if-it-keeps-growing',
        title: '3. If bird stays busy or the space keeps growing',
        paragraphs: [
          'Check sync first. Apple’s tip is to hold the pointer over iCloud Drive in the Finder sidebar and click the status icon to see what is happening. In Terminal, brctl status lists items that haven’t finished syncing; its output is technical, but a container marked caught-up has nothing waiting.',
          'If uploads are stuck, or iCloud says it is full while the Mac still holds the files, the linked guides go through those cases. Space that grows while nothing is pending is usually new content: an app saving large files into its iCloud folder, or Desktop & Documents syncing a folder you just filled.',
        ],
        code: ['brctl status'],
      },
    ],
    questions: [
      {
        q: 'Is it safe to delete the com.apple.bird cache on Mac?',
        a: "Deleting files inside Mobile Documents removes those files from iCloud Drive on all your devices, so it's not a safe way to free space, even though bird's own cache folder can be empty on a normal Mac. Use Remove Download or Optimize Mac Storage instead to reduce the local copy without touching what's stored in iCloud.",
      },
      {
        q: 'Why is com.apple.bird using so much space on my Mac?',
        a: 'bird is the daemon that keeps iCloud Drive files on your Mac in sync with iCloud, and when it seems to use a lot of space, that space is usually iCloud Drive files stored locally rather than the bird cache itself. Checking ~/Library/Mobile Documents, where those downloaded files live, is the place to look first.',
      },
      {
        q: 'How do I free up space used by iCloud Drive on Mac?',
        a: "In Finder, open iCloud Drive, Control-click files or folders you don't need offline, and choose Remove Download; they stay in iCloud and download again when opened. Turning on Optimize Mac Storage under iCloud Drive settings lets macOS do this automatically as space is needed.",
      },
      {
        q: 'How do I check if iCloud Drive is still syncing on Mac?',
        a: "Hold the pointer over iCloud Drive in the Finder sidebar and click the status icon to see what's happening, or run brctl status in Terminal, which lists items still syncing; a container marked caught-up has nothing waiting. High activity from bird is expected while a lot is syncing and should fade once everything catches up.",
      },
    ],
    related: [
      'icloud-drive-taking-up-space-on-mac',
      'icloud-drive-stuck-uploading-mac',
      'icloud-storage-full-but-not-mac',
      'keep-icloud-files-downloaded-mac',
    ],
    sources: [
      {
        label: 'Apple: store files in iCloud Drive on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchle5a61431/mac',
      },
      {
        label: 'Apple: work with folders and files in iCloud Drive',
        url: 'https://support.apple.com/guide/mac-help/mchl1a02d711/mac',
      },
    ],
  },
  {
    slug: 'list-disks-terminal-mac',
    title: 'List Disks & Partitions in Mac Terminal (diskutil list)',
    h1: 'How to list disks and partitions in Terminal on Mac',
    description:
      'macOS has no lsblk. diskutil list shows every disk, partition and APFS volume; filters, diskutil info, df and system_profiler show drives and free space.',
    summary:
      'The macOS equivalent of lsblk is diskutil list, which prints every disk, partition and APFS volume with its identifier and size. diskutil list external physical narrows it to drives you have plugged in, diskutil info describes one in detail, and df -h shows how full each mounted volume is.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'diskutil-list',
        title: '1. List everything with diskutil list',
        paragraphs: [
          'diskutil list prints one block per disk. The heading says what kind it is: (internal, physical) is the built-in SSD, (external, physical) a USB or Thunderbolt drive, (disk image) a mounted .dmg, and (synthesized) an APFS container. Each row shows the type, name, size and identifier, such as disk3s1, which is what other diskutil commands expect.',
          'The synthesized blocks are what confuse people coming from Linux. APFS presents each container as a whole disk of its own, with its volumes numbered as slices, and the diskutil manual says that container disk exists for identification only and has no storage. So the internal SSD appears twice: once as disk0 with its partitions, and again as the container that holds Macintosh HD, Macintosh HD - Data, Preboot, Recovery and VM.',
        ],
        code: ['diskutil list'],
      },
      {
        id: 'filter-the-list',
        title: '2. Show only external or internal drives',
        paragraphs: [
          'Filters cut the list down. external physical shows only drives you have connected, which is the quickest way to check whether macOS sees a new drive at all; if it prints nothing, macOS doesn’t see any external drive. internal physical shows the built-in disk, and naming a disk, as in diskutil list disk0, shows just that one.',
          'Add -plist to get machine-readable output for scripts, much like lsblk --json. If a drive is missing here, it isn’t a file system problem you can fix with these commands: check the cable, port, enclosure and power, as the external-drive guide describes.',
        ],
        code: [
          'diskutil list external physical',
          'diskutil list internal physical',
          'diskutil list disk0',
        ],
      },
      {
        id: 'diskutil-info',
        title: '3. Get details on one disk or volume',
        paragraphs: [
          'diskutil info does the job of lsblk -f and blkid together. Give it a mount point or identifier and it reports the file system, volume UUID, mount point, used space, the container’s free space, whether the volume is read-only, whether the device is solid state, and its SMART status.',
          'On current macOS, diskutil info / describes a snapshot of the sealed system volume. It is marked read-only, and its used space covers only macOS itself. For your own files, ask about /System/Volumes/Data instead. diskutil info disk0 describes the physical SSD, including its size and connection protocol.',
        ],
        code: [
          'diskutil info /',
          'diskutil info /System/Volumes/Data',
          'diskutil info disk0',
        ],
      },
      {
        id: 'apfs-list',
        title: '4. See APFS containers and volumes',
        paragraphs: [
          'diskutil apfs list has no direct Linux counterpart. For each container it shows the capacity ceiling, the space in use by all its volumes and the space not yet allocated, then each volume with its role, such as System, Data, Preboot, Recovery or VM, and whether it is sealed or protected by FileVault.',
          'Volumes in a container share its free space, so the Capacity Not Allocated line is the free space for all of them. The APFS guide explains containers, volumes and partitions in more depth.',
        ],
        code: ['diskutil apfs list'],
      },
      {
        id: 'df-and-system-profiler',
        title: '5. Check usage with df, and hardware with system_profiler',
        paragraphs: [
          'df works much as it does on Linux, with BSD flags. df -h uses binary units, so a 1 TB SSD shows as about 926Gi; df -H uses powers of 1,000 and matches the GB figures in diskutil and System Settings. On the startup disk, read the /System/Volumes/Data line; the / line is the system snapshot and stays small. Every volume in the container reports the same available space.',
          'system_profiler SPStorageDataType lists each mounted volume with its free space, capacity, file system and whether it is writable, plus the physical drive behind it: device name, medium type, protocol and SMART status. For a graphical view, Disk Utility’s View → Show All Devices shows the same tree of disks, containers and volumes.',
          'Every command here only reads. diskutil can also erase and partition disks, so check the identifier carefully before running any diskutil verb other than list or info.',
        ],
        code: [
          'df -h',
          'df -H /System/Volumes/Data',
          'system_profiler SPStorageDataType',
        ],
      },
    ],
    questions: [
      {
        q: 'What is the Mac equivalent of lsblk?',
        a: 'diskutil list is the closest match, printing every disk, partition and APFS volume with its type, name, size and identifier. Filters like diskutil list external physical narrow it down, and diskutil info gives the detail lsblk -f and blkid would give together.',
      },
      {
        q: "Why does my Mac's internal disk show up twice in diskutil list?",
        a: 'APFS presents each container as a whole disk of its own, so the internal SSD appears once as disk0 with its partitions, and again as the synthesized container holding Macintosh HD and its related volumes. The diskutil manual says that container disk exists only for identification and has no storage of its own.',
      },
      {
        q: 'How do I check if macOS sees a connected USB drive in Terminal?',
        a: "Run diskutil list external physical, which shows only drives you've connected; if it prints nothing, macOS doesn't see any external drive. If it's still missing after that, check the cable, port, enclosure and power rather than looking for a file-system fix.",
      },
      {
        q: "Why does df show a small Used figure for my Mac's startup disk?",
        a: 'On current macOS, the / line in df reflects a sealed, read-only system snapshot that only covers macOS itself, so its Used figure stays small no matter what you do. For your own files, read the /System/Volumes/Data line instead.',
      },
    ],
    related: [
      'apfs-container-vs-volume',
      'external-hard-drive-not-showing-up-mac',
      'check-disk-space-mac-terminal',
      'disk-utility-mac',
    ],
    sources: [
      {
        label: 'Apple: view all devices or only volumes in Disk Utility',
        url: 'https://support.apple.com/guide/disk-utility/view-all-devices-or-only-volumes-dskud6b39edb/mac',
      },
      {
        label: 'Apple: get detailed information about a disk in Disk Utility',
        url: 'https://support.apple.com/guide/disk-utility/get-detailed-information-about-a-disk-dskutl1005/mac',
      },
      {
        label: 'Apple: System Information User Guide',
        url: 'https://support.apple.com/guide/system-information/system-information-user-guide-syspr35536/mac',
      },
    ],
  },
  {
    slug: 'show-folder-sizes-finder-mac',
    title: 'How to Show Folder Sizes in Finder on Mac (Calculate All)',
    h1: 'How to show folder sizes in Finder on Mac',
    description:
      'How to show folder sizes in Finder on Mac: turn on Calculate all sizes in View Options (Command-J), total selected items with Option-Command-I, or use du.',
    summary:
      'To show folder sizes in Finder on a Mac, switch to List view (Command-2), press Command-J to open View Options, and check Calculate all sizes so every folder displays its total size in the Size column. To see the combined size of multiple selected files or folders at once, press Option-Command-I to open the live Inspector window.',
    published: '2026-09-24',
    updated: '2026-09-24',
    sections: [
      {
        id: 'list-view-sizes',
        title: '1. Show folder sizes in List view',
        paragraphs: [
          'By default Finder leaves the Size column empty for folders, showing two dashes, because adding up every file inside takes time. Open the folder, switch to List view with View → as List or Command-2, then choose View → Show View Options or press Command-J and select Calculate all sizes. Sizes appear as Finder finishes counting.',
          'The setting applies to the folder you had open. To make it the default for List view, click Use as Defaults in the same window; folders that already have their own view settings may keep them. Click the Size column header to sort by size. In very large folders or on network drives, calculating can make Finder feel slower, so turn it off where you don’t need it.',
        ],
      },
      {
        id: 'total-a-selection',
        title: '2. Total the size of selected files',
        paragraphs: [
          'Select the files and folders, then press Option-Command-I, or hold Option and choose File → Show Inspector. The Inspector is a single window that describes the whole selection, including the number of items and their combined size. It follows the selection, so you can add or remove items and watch the total change.',
          'Build the selection the usual Finder way: Command-click adds or removes single items, Shift-click in List view selects a range, and Command-A selects everything in the window. With the Inspector open, selecting everything in a folder gives its total without opening Get Info at all.',
          'Command-I, the usual Get Info shortcut, opens a separate window for each selected item, which is no help for a total. Apple’s Finder help also documents Get Summary Info for multiple items; it appears in the File menu when you hold Control.',
        ],
      },
      {
        id: 'get-info-one-folder',
        figure: {
          src: '/guides/finder-get-info-sample-folder.jpg',
          alt: 'Finder Get Info window for our generated ClearDisk Sample Folder showing its size in bytes, 4 GB on disk and 54 items',
          width: 800,
          height: 744,
          caption:
            'Get Info on a folder of generated sample files in macOS 27.0.1. The Size line gives the bytes, the space used on disk and the item count.',
        },
        title: '3. Check one folder with Get Info',
        paragraphs: [
          'Select a folder and press Command-I. The Size line counts up while Finder works through the contents, then shows the total in bytes, the space used on disk and the number of items. For a large folder, wait until the count stops before you trust the number.',
          'Size and on-disk size differ because files occupy whole storage blocks, so a folder of many tiny files uses more on disk than its byte count suggests. Treat either figure as a guide to what deleting would free, not a promise: iCloud Drive files that aren’t downloaded, and copies that APFS stores as clones sharing space with another file, don’t take their full size on this Mac.',
        ],
      },
      {
        id: 'status-bar',
        title: 'The status bar doesn’t total a selection',
        paragraphs: [
          'View → Show Status Bar (Command-/) adds a strip to the Finder window. Apple describes it as showing the number of items in the folder and the available space on the disk. It counts how many items you have selected but doesn’t add up their size, which is why the Inspector is the tool for that.',
          'Show Path Bar (Option-Command-P) is worth turning on at the same time: once you find a large folder, it shows where that folder actually lives. In Icon view, Show item info in the View Options window adds a line under each icon; Apple says it can include the file size, but it won’t add up a folder for you.',
        ],
      },
      {
        id: 'terminal-many-folders',
        title: 'Size many folders at once in Terminal',
        paragraphs: [
          'Finder is slow for comparing dozens of folders. du -sh prints one line per folder with its size in readable units, and sort -h puts the largest last. It only reads; the Terminal guide explains the flags, hidden folders and permission errors.',
          'ClearDisk’s free scan gives the same kind of answer as a storage map and a large-files list, for the whole disk or a folder you choose, if you would rather see sizes than read them.',
        ],
        code: [
          'du -sh ~/Documents/* | sort -h',
          'du -sh ~/Library/* 2>/dev/null | sort -h',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I show folder sizes in Finder on Mac?',
        a: 'Switch to List view, then choose View then Show View Options and turn on Calculate all sizes. Sizes appear as Finder finishes counting, and you can click the Size column header to sort folders by size.',
      },
      {
        q: "Why does Finder show two dashes instead of a folder's size?",
        a: 'By default Finder leaves the Size column empty for folders because adding up every file inside takes time. Turning on Calculate all sizes in View Options makes Finder do that counting and display sizes for folders too.',
      },
      {
        q: 'How do I total the size of several selected files on Mac?',
        a: "Select the files and folders, then press Option-Command-I to open the Inspector, which describes the whole selection including combined size, and it updates as you add or remove items. Command-I opens a separate Get Info window for each item instead, which won't give a total.",
      },
      {
        q: 'How do I compare the sizes of many folders quickly on Mac?',
        a: "Finder is slow for comparing dozens of folders, so use Terminal instead: du -sh prints one line per folder with its size, and piping to sort -h puts the largest ones last. It only reads your files and doesn't change anything.",
      },
    ],
    related: [
      'check-disk-space-mac-terminal',
      'find-large-files-on-mac',
      'how-to-check-storage-on-mac',
      'disk-space-analyzer-mac',
    ],
    sources: [
      {
        label: 'Apple: get file, folder and disk information on Mac',
        url: 'https://support.apple.com/guide/mac-help/mchlp1774/mac',
      },
      {
        label: 'Apple: Mac keyboard shortcuts',
        url: 'https://support.apple.com/en-us/102650',
      },
      {
        label: 'Apple: change how folders are displayed in the Finder',
        url: 'https://support.apple.com/guide/mac-help/mchldaafb302/mac',
      },
    ],
  },
];
