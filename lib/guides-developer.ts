import type { Guide } from './guides.ts';

export const developerGuides: Guide[] = [
  {
    slug: 'clear-xcode-derived-data',
    title: 'How to Clear Xcode Derived Data on Mac (Safe Cleanup)',
    h1: 'How to clear Xcode Derived Data on Mac',
    description:
      'Learn how to clear Xcode Derived Data on Mac in ~/Library/Developer/Xcode/DerivedData, reclaim gigabytes of build cache, and keep archives and dSYMs safe.',
    summary:
      'To clear Xcode Derived Data on Mac, check its path in Xcode → Settings → Locations (usually ~/Library/Developer/Xcode/DerivedData), quit Xcode, and move inactive project build folders to the Trash while keeping release archives intact.',
    published: '2026-09-05',
    updated: '2026-11-07',
    sections: [
      {
        id: 'understand-the-tradeoff',
        title: '1. Decide whether cleanup solves your problem',
        paragraphs: [
          'A project you have stopped working on is a better storage candidate than the project you rebuild all day. Removing its generated data can recover working room, but opening it again will create new files. The next build and indexing pass may take longer. Keep the cache if that saved work is more useful than the space.',
          'If your goal is to fix a build error, read the error first. Apple’s Xcode team recommends checking settings and trying a clean build folder before deleting Derived Data reflexively. A duplicate build input, missing dependency or signing error can survive cache removal unchanged.',
        ],
      },
      {
        id: 'find-the-right-location',
        title: '2. Confirm the project’s Derived Data location',
        paragraphs: [
          'For Xcode versions with a Locations pane, open Xcode → Settings → Locations and inspect the Derived Data path. Older releases call Settings “Preferences.” A custom workspace or build configuration can use a different location, so do not assume the default folder accounts for everything.',
          'The usual default is ~/Library/Developer/Xcode/DerivedData. In Finder, choose Go → Go to Folder and paste that path to inspect it. Match the project name to the folder you intend to review, then use Get Info to check its size. Do not treat every similarly named folder as part of the same project.',
        ],
      },
      {
        id: 'measure-before-removing',
        title: '3. Measure the folder before removing anything',
        paragraphs: [
          'The Terminal command below only measures the usual Derived Data folder; it does not delete files or change Xcode settings. If you configured another location, use that path instead. A missing-folder error means this path is absent, not that Xcode uses no storage elsewhere.',
          'In a read-only check on the Mac used for this guide on September 29, 2026, macOS du reported 4.5G for this folder (about 4.5GiB of allocated storage), with Xcode 27.0 installed. No files were removed. That is one machine’s current usage, not a typical size or a promise of recoverable space. Your total can change while builds are running.',
          'Use Finder’s Get Info on the individual project folder next. The total for DerivedData does not tell you which project is inactive or whether anything inside needs to be kept. Do not widen the selection to the parent Xcode folder to chase a bigger number.',
        ],
        code: ['du -sh "$HOME/Library/Developer/Xcode/DerivedData"'],
      },
      {
        id: 'choose-a-small-selection',
        title: '4. Remove a reviewed selection',
        paragraphs: [
          'Save your work and stop builds, tests and previews. Quit Xcode before manually moving a selected project’s generated folder to Trash. If you have several Xcode versions open, close the sessions that may use that location. Keep the selection narrow enough that you can explain what it belongs to.',
          'Xcode 27 adds a Delete Derived Data menu action, confirmed in Apple’s WWDC26 Xcode lab. If your installed version offers it, review the action’s scope and confirmation. Its presence is version dependent; this guide does not assume all releases have the same menu or that the action uses Trash.',
        ],
      },
      {
        id: 'keep-release-material',
        title: '5. Keep source, archives and test state separate',
        paragraphs: [
          'Do not extend this cleanup to the whole Library/Developer directory. Your project repository, release archives, simulator devices and platform runtimes serve different purposes. A release archive may be needed for distribution or debugging; a simulator may contain a test database that is not in source control.',
          'Keep the Xcode archive for each app build you distribute. Apple explains that an archive contains the built binaries and their matching dSYM files; those symbols help interpret crash reports from that exact build. Rebuilding the same source with different settings or another Xcode version does not guarantee matching symbols.',
          'Generated does not always mean disposable. Apple’s DocC workflow, for example, produces a .doccarchive inside Derived Data for you to export. Before cleanup, preserve any output you still need to publish, manually changed dependency files or exports that exist only there. Keep the source repository in its own known location; deleting a reviewed Derived Data folder is not permission to delete the project.',
        ],
        links: [
          {
            label: 'Review simulator devices and runtimes separately',
            href: '/remove-unused-ios-simulators',
          },
          {
            label: 'Can you delete the Xcode .xip installer after extracting?',
            href: '/xcode-xip-file-mac',
          },
        ],
      },
      {
        id: 'verify-and-maintain',
        title: '6. Rebuild once and check available space',
        paragraphs: [
          'Reopen a project you still use and build it once. Confirm that its dependencies resolve and your expected work remains available. If you used Trash, review the removed contents before emptying it: the files still occupy space until permanent removal. Compare available storage after that step.',
          'Avoid turning cleanup into an every-build ritual. If the folder immediately grows again, that is evidence of the project’s workload. Review inactive projects periodically, and investigate simulator runtimes separately when they are the larger contributor. ClearDisk can help inspect paths and sizes; deciding what development state to retain remains your choice.',
        ],
      },
    ],
    questions: [
      {
        q: "Is it safe to delete Xcode's Derived Data folder?",
        a: 'Usually, a reviewed project’s generated build products and indexes can be recreated. Save your work and stop Xcode first. Check for exports, documentation archives or manually changed files you still need, keep your source and release archives, and expect another build and indexing pass.',
      },
      {
        q: "Where is Xcode's Derived Data folder located?",
        a: "The usual default is ~/Library/Developer/Xcode/DerivedData, but you can confirm it in Xcode's Settings under Locations, since a custom workspace or build configuration can use a different location.",
      },
      {
        q: 'Will deleting Derived Data fix my Xcode build error?',
        a: "Not necessarily. Apple's Xcode team recommends checking settings and trying a clean build folder first, since a duplicate build input, missing dependency or signing error can survive a Derived Data deletion unchanged.",
      },
      {
        q: 'Should I clear my whole Library/Developer folder to save space?',
        a: 'No. Review the Derived Data folder for a specific inactive project. Library/Developer also holds other development state, including archives and simulator data. Your source repository lives wherever you saved or cloned it; it is a separate item to preserve.',
      },
    ],
    related: [
      'developer-storage-on-mac',
      'remove-unused-ios-simulators',
      'xcode-xip-file-mac',
      'clear-cocoapods-cache-mac',
      'clean-homebrew-cache-mac',
      'clear-system-data-on-mac',
    ],
    sources: [
      {
        label: 'Apple: Xcode Tips and Tricks Group Lab, WWDC26',
        url: 'https://developer.apple.com/videos/play/wwdc2026/8013/',
      },
      {
        label: 'Apple: Xcode build settings reference',
        url: 'https://developer.apple.com/documentation/xcode/build-settings-reference',
      },
      {
        label: 'Apple: retain release archives and matching debug symbols',
        url: 'https://developer.apple.com/documentation/xcode/building-your-app-to-include-debugging-information',
      },
      {
        label: 'Apple: export documentation archives from Derived Data',
        url: 'https://developer.apple.com/documentation/xcode/distributing-documentation-to-other-developers',
      },
      {
        label: 'Apple: downloading and installing additional Xcode components',
        url: 'https://developer.apple.com/documentation/xcode/downloading-and-installing-additional-xcode-components',
      },
    ],
  },
  {
    slug: 'remove-unused-ios-simulators',
    title: 'Remove unused iOS simulators and runtimes on Mac',
    description:
      'Remove unused iOS simulators and runtimes with Xcode on Mac, while keeping the device versions and test data your current projects still need.',
    summary:
      'A simulator device and its operating-system runtime are different things. Review both in Xcode, retain your testing requirements, and remove only the entries you no longer need.',
    published: '2026-09-05',
    updated: '2026-11-27',
    sections: [
      {
        id: 'device-versus-runtime',
        title: '1. Identify what is taking the space',
        paragraphs: [
          'An iPhone simulator is a virtual device with its own installed apps and state. A simulator runtime supplies the operating-system version used by one or more virtual devices. Deleting a device does not mean you have removed its shared runtime. Conversely, removing a runtime can leave you unable to run devices that depend on it.',
          'Start by writing down the OS versions and device sizes you actually test. Include the oldest supported version and any reproduction environment for an unresolved bug. The newest runtime alone may not cover your project’s requirements. An old release is not automatically an unused release.',
          'Terminal can list both without changing anything: xcrun simctl list devices shows every virtual device, and in recent Xcode releases xcrun simctl runtime list shows the installed runtimes.',
        ],
        code: ['xcrun simctl list devices', 'xcrun simctl runtime list'],
      },
      {
        id: 'review-devices',
        title: '2. Remove an individual unused device',
        paragraphs: [
          'Stop the simulator session and any active tests. In Xcode, choose Window → Devices and Simulators, then select Simulators. Inspect the name, device type and OS version of the entry you plan to remove. If you use custom names, make sure the name still matches what the device is used for.',
          'Control-click the selected simulator, choose Delete, and confirm after reviewing the dialog. Treat the device’s app data as lost when the device is deleted. Export any test documents or fixtures you still need first; reinstalling the app later is not a way to recover its old local state.',
          'From Terminal, xcrun simctl delete unavailable removes only the devices the current Xcode SDK no longer supports. It leaves every usable device in place.',
        ],
        code: ['xcrun simctl delete unavailable'],
      },
      {
        id: 'review-runtimes',
        title: '3. Remove an unused operating-system runtime',
        paragraphs: [
          'Open Xcode → Settings and look for Components. Apple’s current component guide lists platform support, optional components and installed runtimes separately. Review the installed versions and the storage Xcode says each removal would recover. Choose only a runtime outside your current testing needs.',
          'Depending on the Xcode release, removal uses an information button followed by Delete, or a selected runtime and a minus button. Older versions may group downloads under Platforms. Follow the matching control and confirmation in your installed release rather than trying to delete an internal runtime folder in Finder.',
        ],
      },
      {
        id: 'preserve-other-work',
        title: '4. Check what must stay available',
        paragraphs: [
          'Removing a downloaded runtime usually means downloading it again before you can test that OS. Plan around connection speed, offline work and compatibility with the Xcode version you use. Before a trip or a release deadline, the cost of recreating a test environment may outweigh the recovered space.',
          'Keep source projects and release archives outside this decision. Simulator cleanup does not require deleting all of CoreSimulator, removing Xcode itself, or changing protected macOS folders. If a runtime appears in a disk scan but not in Xcode’s management interface, collect the path and installed Xcode version for support instead of forcing removal.',
        ],
      },
      {
        id: 'confirm-test-coverage',
        title: '5. Verify your remaining test destinations',
        paragraphs: [
          'Return to a project and check its available run destinations. Launch a retained simulator and run the relevant tests. Confirm the particular device and OS combination you intended to keep still works. This is a more useful check than simply seeing a smaller folder total.',
          'Compare available Mac storage after the removal completes. If development storage is still large, inspect Derived Data separately. Keep a small record of which runtimes you intentionally retain and why; that makes the next Xcode update easier to review without rebuilding your entire test setup from memory.',
        ],
      },
    ],
    questions: [
      {
        q: "What's the difference between deleting a simulator device and a runtime?",
        a: "A simulator device is a virtual iPhone with its own installed apps and state; a runtime is the shared operating-system version one or more devices use. Deleting a device doesn't remove the runtime, and removing a runtime can leave you unable to run devices that depend on it.",
      },
      {
        q: 'Will I lose data if I delete an iOS simulator device?',
        a: "Yes. Deleting a simulator device in Xcode's Devices and Simulators window means treating its app data as lost, so export any test documents or fixtures you still need before deleting it.",
      },
      {
        q: 'Where do I remove unused simulator runtimes in Xcode?',
        a: 'Open Xcode, Settings, and look for Components, which lists installed runtimes along with the storage each removal would recover. Older Xcode versions group these downloads under Platforms instead.',
      },
      {
        q: 'Do I need to redownload a runtime after removing it?',
        a: "Yes. Removing a downloaded runtime usually means downloading it again before you can test that OS version, so weigh connection speed and any upcoming deadline against the space you'd recover first.",
      },
    ],
    related: [
      'clear-xcode-derived-data',
      'developer-storage-on-mac',
      'clear-system-data-on-mac',
      'mac-storage-full',
    ],
    sources: [
      {
        label: 'Apple: adding and removing simulators',
        url: 'https://developer.apple.com/documentation/safari-developer-tools/adding-additional-simulators',
      },
      {
        label: 'Apple: managing additional Xcode components',
        url: 'https://developer.apple.com/documentation/xcode/downloading-and-installing-additional-xcode-components',
      },
    ],
  },
  {
    slug: 'clean-docker-disk-space-mac',
    title: 'Clean Up Docker Disk Space on Mac (Prune & Docker.raw)',
    h1: 'How to clean up Docker disk space on Mac',
    description:
      'Clean up Docker disk space on Mac safely: inspect docker system df, prune unused containers and build cache, and shrink Docker.raw without losing volumes.',
    summary:
      'To clean up Docker disk space on Mac, run docker system df -v to measure images, containers, volumes, and build cache before pruning, so you reclaim space inside Docker.raw without deleting persistent database volumes.',
    published: '2026-09-05',
    updated: '2026-11-27',
    sections: [
      {
        id: 'measure-docker',
        title: '1. Measure Docker’s actual usage',
        paragraphs: [
          'Docker Desktop stores Linux containers and images inside a disk image. A large apparent Docker.raw size is not necessarily the amount of Mac storage occupied: sparse files can report a maximum size larger than their allocated space. Use Docker Desktop’s storage settings and compare available Mac space before choosing a target.',
          'With Docker running, the read-only command docker system df -v reports detailed usage by object type. Also inspect docker container ls -a and docker image ls, which list containers and images without deleting them. Confirm you are connected to the intended Docker context, especially if you also work with remote engines.',
        ],
        code: [
          'docker system df -v',
          'docker container ls -a',
          'docker image ls',
        ],
      },
      {
        id: 'classify-data',
        title: '2. Separate rebuildable objects from retained data',
        paragraphs: [
          'A downloaded image may be easy to fetch again. A locally built image may require source files, build secrets and access to an old dependency registry. A stopped container can still hold files in its writable layer. “Stopped” describes its running state; it does not establish that its contents are disposable.',
          'Volumes commonly hold databases, uploads and other persistent state. Identify the application behind each volume before deleting anything. If the data matters, use the application’s backup procedure and verify the backup. Copying a database’s live files is not automatically an application-consistent backup.',
        ],
      },
      {
        id: 'remove-selected-objects',
        title: '3. Review objects in Docker Desktop',
        paragraphs: [
          'Open the Containers view, inspect a project you no longer use, and check its mounts and retained files before selecting its removal action. Then review the Images view for images you can recreate. Docker Desktop’s interface and available controls vary by version, so read each confirmation for the objects affected.',
          'Treat the Volumes view as a separate review. Docker documents inspection and export options there; some actions have account or subscription requirements. A volume named after an abandoned Compose project may still contain your only local database. Keep it until the data is backed up or explicitly no longer needed.',
        ],
        links: [
          {
            label: 'Delete unused Docker images on Mac',
            href: '/delete-docker-images-mac',
          },
          {
            label: 'Remove stopped Docker containers safely',
            href: '/remove-docker-containers-mac',
          },
          {
            label: 'Inspect and remove Docker volumes without losing databases',
            href: '/remove-docker-volumes-mac',
          },
          {
            label: 'Clear Docker build cache (BuildKit) on Mac',
            href: '/clear-docker-build-cache-mac',
          },
          {
            label: 'Why Docker.raw stays large and how to shrink it',
            href: '/docker-raw-file-mac',
          },
        ],
      },
      {
        id: 'understand-pruning',
        title: '4. Understand prune before using it',
        paragraphs: [
          'Docker’s system prune operation removes several kinds of unused objects, including stopped containers, dangling images, unused networks and build cache. Additional flags broaden its reach. The scoped commands below each remove one kind of object and ask for confirmation first, so you can review stopped containers, dangling images and build cache separately instead of running one bulk prune. None of them removes volumes.',
          'Build cache can save substantial work on the next build. Decide whether recovering that space is worth slower builds and possible downloads. If you choose a prune workflow, consult the official reference for your installed version, check filters and confirmation text, and avoid assuming “unused” means “unimportant.”',
        ],
        code: [
          'docker container prune',
          'docker image prune',
          'docker builder prune',
        ],
      },
      {
        id: 'check-host-storage',
        title: '5. Check both Docker and the Mac afterward',
        paragraphs: [
          'Repeat docker system df -v and compare available Mac space after Docker finishes reclaiming storage. Host reclamation and Docker object totals answer different questions. Deleting files inside a running container may not immediately shrink the disk image. Do not delete Docker.raw or reduce its maximum size as a casual cleanup shortcut.',
          'Start a retained development stack and check its data. If Docker remains the main storage user, plan retention for old images and build cache around your normal workload. If another folder is larger, investigate it separately; a general disk scan helps locate the source but cannot decide which Docker database you should keep.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I check how much space Docker is actually using on my Mac?',
        a: 'With Docker running, run docker system df -v, a read-only command that reports detailed usage by object type. Also check docker container ls -a and docker image ls to see containers and images without deleting anything.',
      },
      {
        q: "Why does Docker.raw show a huge size when my Mac isn't actually that full?",
        a: "Docker.raw is a sparse file, so it can report a maximum size much larger than the space it actually occupies. Compare Docker Desktop's storage settings against available Mac space before treating the reported size as real usage.",
      },
      {
        q: 'Is running docker system prune safe?',
        a: "It removes several kinds of unused objects, including stopped containers, dangling images, unused networks and build cache, but unused doesn't always mean unimportant, since build cache can save real rebuild time. Review what it would remove before running it.",
      },
      {
        q: 'Can I delete Docker.raw directly to free up space?',
        a: "No. The guide is explicit that you shouldn't delete Docker.raw or reduce its maximum size as a casual cleanup shortcut. Use Docker Desktop's own views or a reviewed prune workflow to reclaim space instead.",
      },
    ],
    related: [
      'developer-storage-on-mac',
      'delete-docker-images-mac',
      'remove-docker-volumes-mac',
      'docker-raw-file-mac',
      'find-node-modules-folders-mac',
      'clean-homebrew-cache-mac',
    ],
    sources: [
      {
        label: 'Docker: Desktop for Mac disk usage FAQ',
        url: 'https://docs.docker.com/desktop/troubleshoot-and-support/faqs/macfaqs/',
      },
      {
        label: 'Docker: prune unused objects',
        url: 'https://docs.docker.com/engine/manage-resources/pruning/',
      },
      {
        label: 'Docker: inspect disk usage with docker system df',
        url: 'https://docs.docker.com/reference/cli/docker/system/df/',
      },
      {
        label: 'Docker: the Images view',
        url: 'https://docs.docker.com/desktop/use-desktop/images/',
      },
      {
        label: 'Docker: the Volumes view',
        url: 'https://docs.docker.com/desktop/use-desktop/volumes/',
      },
    ],
  },
  {
    slug: 'find-node-modules-folders-mac',
    title: 'Find large node_modules folders on Mac',
    description:
      'Find large node_modules folders on Mac, measure their sizes, and check that each project’s dependencies can be restored before removing a folder.',
    summary:
      'Start inside your project directory, list node_modules without deleting anything, and keep source files and lockfiles. Reinstallation is only reliable when the dependencies remain available.',
    published: '2026-09-05',
    updated: '2026-09-05',
    sections: [
      {
        id: 'choose-scope',
        title: '1. Search the projects you recognize',
        paragraphs: [
          'Old JavaScript projects can retain installed dependencies long after you stop using them. Begin with the directory where you keep repositories, rather than scanning the whole drive. This reduces unrelated results and makes each finding easier to connect to an actual project. Include old experiments only if you know where they live.',
          'In Terminal, first change into that project directory. Then run: find . -type d -name node_modules -prune -print. This is a read-only listing. The dot means the current directory; confirm that location before running it. The prune option stops descending into a matched dependency tree, keeping the output more manageable.',
        ],
        code: ['find . -type d -name node_modules -prune -print'],
      },
      {
        id: 'measure-selected-folder',
        figure: {
          src: '/guides/cleardisk-dev-junk.jpg',
          alt: 'ClearDisk 2.2.1 Dev Junk view listing the node_modules folders of two generated sample projects at 220.2 MB and 100.7 MB, with one selected',
          width: 2200,
          height: 1496,
          caption:
            'Two generated sample projects scanned with ClearDisk 2.2.1. Each node_modules folder over 50 MB is listed with its path and size, and nothing is selected until you tick it.',
        },
        title: '2. Measure a folder before deciding',
        paragraphs: [
          'In Finder, open a returned path and use Get Info on node_modules. Alternatively, from the parent projects directory, run du -sh "./your-project/node_modules", replacing the example with the exact path you reviewed. Keep the quotes if names contain spaces. This command reports size without changing the folder.',
          'Treat totals carefully when projects use shared package stores or linked files. Different tools may account for shared storage differently, so adding every folder size is not a guarantee of recoverable bytes. Check actual available space after one removal before extrapolating savings across all your projects.',
        ],
        code: ['du -sh "./your-project/node_modules"'],
      },
      {
        id: 'check-restoration',
        title: '3. Check that you can reconstruct dependencies',
        paragraphs: [
          'Keep package.json, the package manager’s lockfile, source code, configuration and any required local packages. Record the Node and package-manager versions from the project’s documentation. Check for manual edits inside node_modules, patch files, private registry access and dependencies that may no longer be downloadable.',
          'For an npm project with a compatible package-lock.json or npm-shrinkwrap.json, npm ci performs a clean install. It requires agreement between the lockfile and package.json and removes an existing node_modules before installing. Use the project’s documented command and required flags; do not switch a pnpm or Yarn project to npm just for cleanup.',
        ],
      },
      {
        id: 'remove-one-inactive-tree',
        title: '4. Remove one inactive dependency tree',
        paragraphs: [
          'Stop the project’s development server, watchers and tests. In Finder, move only the reviewed node_modules folder to Trash. Leave the project root and hidden configuration intact. If you found files you modified manually, preserve those changes outside generated dependencies before proceeding.',
          'For a project you need to retain, verify a fresh dependency install and the project’s normal build or test command when practical. Installation can execute package scripts and use the network, so perform it only for projects you trust. For archival projects that cannot be reconstructed, keep a verified backup instead of assuming a lockfile is sufficient.',
        ],
      },
      {
        id: 'avoid-cache-confusion',
        title: '5. Distinguish dependencies from package caches',
        paragraphs: [
          'The npm download cache is separate from each project’s node_modules. npm documents its cache as self-healing and provides npm cache verify for checking it; repeatedly clearing that cache is not the same as removing inactive project dependencies. Leave shared package stores alone unless you understand the package manager’s own cleanup workflow.',
          'Review Trash before emptying it, then compare available Mac space. Expect dependencies to return when you resume work on a project. Keep the projects you use frequently ready to run, and review inactive repositories when storage pressure justifies the time needed to restore them later.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I find node_modules folders taking up space on my Mac?',
        a: "In Terminal, change into your projects directory and run find . -type d -name node_modules -prune -print. It's a read-only listing that finds them without deleting anything or descending into each dependency tree.",
      },
      {
        q: 'Is it safe to delete a node_modules folder?',
        a: 'Generally yes, for a project where you still have package.json and the lockfile, since reinstalling afterward reconstructs it. Keep source code and config intact, and check for manually modified files inside node_modules first.',
      },
      {
        q: 'Will reinstalling recreate node_modules exactly the way it was?',
        a: 'Only if the dependencies remain available and you use the documented command. For an npm project with a compatible package-lock.json, npm ci performs a clean install but removes the existing node_modules first and requires the lockfile to match package.json.',
      },
      {
        q: 'Is clearing the npm cache the same as deleting node_modules?',
        a: "No, they're separate. The npm download cache is distinct from each project's node_modules folder, and npm documents its cache as self-healing, with npm cache verify for checking it rather than repeatedly clearing it.",
      },
    ],
    related: [
      'clean-docker-disk-space-mac',
      'clear-xcode-derived-data',
      'clean-homebrew-cache-mac',
      'remove-unused-ios-simulators',
    ],
    sources: [
      {
        label: 'npm: clean installation with npm ci',
        url: 'https://docs.npmjs.com/cli/v11/commands/npm-ci/',
      },
      {
        label: 'npm: cache behavior and verification',
        url: 'https://docs.npmjs.com/cli/v11/commands/npm-cache/',
      },
      {
        label: 'Apple: free up storage space on Mac',
        url: 'https://support.apple.com/en-us/102624',
      },
    ],
  },
  {
    slug: 'clear-browser-cache-mac',
    title: 'Clear Safari or Chrome cache on Mac, keep your logins',
    description:
      'Clear browser cache on Mac in Safari, Chrome or Firefox while understanding the separate effects of removing cookies, history and site data.',
    summary:
      'Use the browser’s own controls and select cached content deliberately. Cookies, browsing history, saved passwords and downloaded files are different categories with different consequences.',
    published: '2026-09-05',
    updated: '2026-09-05',
    sections: [
      {
        id: 'choose-the-problem',
        title: '1. Decide what you are trying to fix',
        paragraphs: [
          'A stale page and a full Mac drive are different problems. Clearing cached page resources can help troubleshoot outdated content, but it may recover little storage compared with a video download or project library. If storage is your goal, check the browser’s reported usage and your Mac’s available space first.',
          'Save web forms and finish uploads before starting. Check which browser profile you are using, especially if you have separate work and personal profiles. A cache is recreated as you browse. Clearing it is a one-time change, not a promise that browser storage will remain small.',
        ],
      },
      {
        id: 'safari-cache',
        title: '2. Clear Safari’s cache',
        paragraphs: [
          'In current Safari for Mac, choose Safari → Settings → Advanced and enable “Show features for web developers.” Then choose Develop → Empty Caches. Apple describes this command as clearing browser caches, including when cached content prevents a developer from seeing page changes.',
          'Older Safari versions may call the setting “Show Develop menu in menu bar,” and Settings may be called Preferences. Use the matching option for your version. Clear History and Privacy → Manage Website Data are different controls: do not choose a broader deletion action merely because it is easier to find.',
        ],
      },
      {
        id: 'chrome-cache',
        title: '3. Clear Chrome’s cached files',
        paragraphs: [
          'In Chrome, open the three-dot menu and choose Delete browsing data. Select the time range appropriate to the problem, then select Cached images and files. Inspect all other selected categories before choosing Delete data. For a cache-only change, leave cookies, history and other information you want to retain unselected.',
          'Deleting cookies and site data can remove website state and sign you out. Deleting download history removes the list, not the downloaded files in Finder. Some browsing information can sync through your Google Account; do not select synced categories casually when you intend only to troubleshoot local cached resources.',
        ],
      },
      {
        id: 'firefox-cache',
        title: '4. Clear Firefox’s cached content',
        paragraphs: [
          'In Firefox Settings, open Privacy & Security and find Cookies and Site Data, then select Clear Data. In newer versions, choose a time range and select Temporary cached files and pages. Older versions label the cache option Cached Web Content. Leave the cookies and site-data option unchecked if you want to retain that information.',
          'Read the remaining categories in the dialog before confirming. Browser interfaces evolve, and a previous selection can change the scope of your next cleanup. If you need to remove storage for one troublesome website, use the browser’s site-data controls and accept that the site may lose login or offline state.',
        ],
      },
      {
        id: 'check-result',
        title: '5. Reload and reassess',
        paragraphs: [
          'Revisit the page you were troubleshooting and check its behavior. The first load may need to download resources again. If the same problem persists, record the page and symptom and investigate extensions or the site itself; repeated cache clearing is not evidence that the underlying problem is fixed.',
          'If you wanted disk space, compare available storage after cleanup. Review actual Downloads separately and leave browser profile folders intact: they can contain much more than a cache. When another app or folder accounts for most of the drive, use the related storage guides to focus on that larger source.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I clear just the cache in Safari without losing my logins?',
        a: 'Turn on Show features for web developers in Safari, Settings, Advanced, then use Develop, Empty Caches. That clears cached page resources only; Clear History and Manage Website Data are separate, broader controls.',
      },
      {
        q: "Will clearing Chrome's cache log me out of websites?",
        a: 'Not if you only select Cached images and files in Delete browsing data. Deleting cookies and site data is what can remove website state and sign you out, so leave that category unselected if you just want cached resources gone.',
      },
      {
        q: 'Does clearing browser cache delete my downloaded files too?',
        a: 'No. Deleting download history in a browser removes the list of downloads, not the actual downloaded files sitting in Finder. Cache and download history are different categories with different effects.',
      },
      {
        q: 'Will clearing my browser cache free up a lot of disk space?',
        a: "Usually not much compared with a video download or a large project library, so check the browser's reported usage and your Mac's available space first if storage, rather than a stale page, is the actual goal.",
      },
    ],
    related: [
      'clear-cache-on-mac',
      'mac-storage-full',
      'clear-system-data-on-mac',
    ],
    sources: [
      {
        label: 'Apple: enable Safari developer features',
        url: 'https://developer.apple.com/documentation/safari-developer-tools/enabling-developer-features',
      },
      {
        label: 'Apple: Safari Develop menu and Empty Caches',
        url: 'https://developer.apple.com/documentation/safari-developer-tools/develop-menu',
      },
      {
        label: 'Google: delete browsing data in Chrome',
        url: 'https://support.google.com/chrome/answer/2392709?hl=en',
      },
      {
        label: 'Mozilla: clear the Firefox cache',
        url: 'https://support.mozilla.org/en-US/kb/how-clear-firefox-cache',
      },
    ],
  },
  {
    slug: 'photoshop-scratch-disk-full-mac',
    title: 'Photoshop Scratch Disk Full on Mac? 6 Fixes That Work',
    h1: 'Photoshop scratch disk full on Mac',
    description:
      'Fix Photoshop scratch disk full on Mac: check your selected scratch drive, hold Cmd + Option on launch, clear temp files, and free 100GB+ of working space.',
    summary:
      'To fix “Photoshop scratch disk full” on a Mac, check which drive is selected in Photoshop → Settings → Scratch Disks (or hold Command + Option while launching Photoshop), then free working room on that drive or add an APFS external SSD.',
    published: '2026-09-05',
    updated: '2026-11-07',
    sections: [
      {
        id: 'protect-open-work',
        title: '1. Preserve the work that is already open',
        paragraphs: [
          'If Photoshop still responds, save your document to a location with enough room before experimenting. Keep your original project, linked assets and recovery information. A scratch-disk warning concerns working storage; it does not make your PSD files or Photos library disposable. Avoid force-quitting an unsaved session just to begin cleanup.',
          'Record the exact message and the operation that triggered it: opening a document, creating a canvas or applying a filter. This helps distinguish ongoing storage pressure from a single unusually demanding operation. Check which drive is full instead of assuming every Photoshop warning refers to Macintosh HD.',
        ],
      },
      {
        id: 'check-selected-drive',
        title: '2. Check scratch disk space on your Mac',
        paragraphs: [
          'A scratch disk holds Photoshop’s temporary working data. It can be your startup drive or another selected drive. Check the name first: space on an unrelated external drive or in iCloud will not help the drive Photoshop is using.',
          'Adobe recommends freeing at least 100GB on the primary scratch disk when troubleshooting this error. That is a Photoshop recommendation, not a requirement for every Mac app or a guarantee that a particular document will fit.',
        ],
        items: [
          'Open Photoshop → Settings → Scratch Disks. Older releases use the name Preferences. Note the selected drives and their order.',
          'In Finder, open the same drive, then choose View → Show Status Bar to see its available disk space. You can also select the drive and choose File → Get Info (Command-I). Inspect the drive, not just a PSD file or folder.',
          'For a closer breakdown, select that volume in Disk Utility. Apple notes that Available can include purgeable space as well as free space; do not assume the full Available figure is already empty.',
          'After freeing space on that drive, save your work, restart Photoshop and retry the operation. Check whether the warning clears rather than relying only on a changed storage number.',
        ],
        links: [
          {
            label: 'Why free and available storage can differ',
            href: '/purgeable-space-on-mac',
          },
        ],
      },
      {
        id: 'recover-working-space',
        title: '3. Recover space from files you can evaluate',
        paragraphs: [
          'Start with completed exports, obsolete installers or other large files you recognize. If you move a finished project to another drive, open the destination copy and verify its assets before removing the original. Keep a separate backup of irreplaceable work; the new working location alone is not a backup.',
          'Review Trash before emptying it. Moving files to Trash does not recover their occupied space until they are permanently removed. Do not apply Windows instructions for deleting Photoshop Temp files to macOS, and do not remove arbitrary Adobe support or recovery folders while a document is open.',
        ],
      },
      {
        id: 'choose-additional-drive',
        title: '4. Consider another suitable scratch drive',
        paragraphs: [
          'If you already have a suitable drive, Photoshop’s Scratch Disks settings let you select additional drives and change their priority. Adobe lists APFS and Mac OS Extended (Journaled) as supported Mac scratch-drive formats. Verify the drive is connected, writable and has enough capacity before selecting it.',
          'Changing the scratch setting does not move your original document or create a project backup. Do not erase a drive simply to match a suggested format without first preserving its contents. Confirm the selection, restart Photoshop when prompted, and test a copy of a representative document before relying on the new setup.',
        ],
      },
      {
        id: 'photoshop-wont-open',
        title: '5. If Photoshop will not open',
        paragraphs: [
          'For a scratch-disk error that prevents launch, Adobe documents holding Command + Option while opening Photoshop to choose a different scratch disk. Connect a suitable drive with enough space first. If the dialog offers no usable alternative, free space on the current drive before trying again.',
          'Do not add Shift to that shortcut: Command + Option + Shift opens the separate preference-reset flow. Resetting preferences changes your settings; it is not the same as choosing another scratch disk. Do not force-quit an unsaved document to try either shortcut.',
        ],
      },
      {
        id: 'if-error-returns',
        title: '6. Investigate recurring scratch pressure',
        paragraphs: [
          'Review the document dimensions and units, layer count and recent operation. A mistaken large canvas deserves correction before you start deleting more files. In Photoshop’s performance settings, reducing retained history can reduce temporary-storage demand, but it also reduces the steps you can undo. Make that tradeoff deliberately.',
          'Keep recovery protection unless you understand and accept the loss of recovery opportunities. If Photoshop cannot launch or the warning persists despite adequate space, follow Adobe’s version-specific troubleshooting and contact support with the message, drive and document details. ClearDisk can help locate large local files, but it does not configure Photoshop or repair a damaged project.',
        ],
      },
    ],
    questions: [
      {
        q: 'How do I check scratch disk space on a Mac?',
        a: 'Open Photoshop → Settings → Scratch Disks and note the selected drive. Open that same drive in Finder and choose View → Show Status Bar for its available space, or select the drive and use File → Get Info. Disk Utility can show more detail, including purgeable space.',
      },
      {
        q: 'How can I change the scratch disk if Photoshop will not open?',
        a: 'Adobe documents holding Command + Option while launching Photoshop to select another scratch disk. Have a suitable drive connected with enough free space. Adding Shift invokes the different preference-reset flow, so leave it out when you only want to choose a drive.',
      },
      {
        q: 'How much free space does Photoshop need for its scratch disk?',
        a: "Adobe's current troubleshooting guidance recommends freeing at least 100GB on the primary scratch disk, though that's Adobe's specific recommendation rather than a universal requirement for every Mac app.",
      },
      {
        q: "Where do I change Photoshop's scratch disk on Mac?",
        a: 'Go to Photoshop, Settings, Scratch Disks (older versions call it Preferences), where you can select drives and set their priority. Adobe supports APFS and Mac OS Extended (Journaled) as scratch-drive formats on Mac.',
      },
      {
        q: 'Does buying more iCloud storage fix a Photoshop scratch disk warning?',
        a: "No. Scratch space is temporary local disk storage Photoshop uses for working files, so more cloud storage doesn't create free space on the selected local drive; check that drive's actual available capacity instead.",
      },
      {
        q: "Will reducing Photoshop's history states free up space?",
        a: "It can reduce temporary-storage demand, but it also reduces how many steps you can undo, so it's a tradeoff to make deliberately rather than a routine fix for a scratch disk warning.",
      },
    ],
    related: [
      'free-up-space-on-mac',
      'adobe-creative-cloud-space-mac',
      'clear-premiere-pro-media-cache-mac',
      'mac-storage-full',
      'clear-system-data-on-mac',
    ],
    sources: [
      {
        label: 'Adobe: troubleshoot scratch disk full errors',
        url: 'https://helpx.adobe.com/photoshop/desktop/troubleshoot/performance-stability-issues/troubleshoot-scratch-disk-full-errors-in-photoshop.html',
      },
      {
        label: 'Adobe: set up and manage scratch disks',
        url: 'https://helpx.adobe.com/photoshop/desktop/troubleshoot/troubleshoot-tools-resources/set-up-and-manage-scratch-disks.html',
      },
      {
        label:
          'Adobe: performance settings and the startup scratch-disk shortcut',
        url: 'https://helpx.adobe.com/photoshop/kb/optimize-photoshop-cc-performance.html',
      },
      {
        label: 'Apple: get file, folder and disk information',
        url: 'https://support.apple.com/en-mo/guide/mac-help/mchlp1774/mac',
      },
      {
        label: 'Apple: inspect free and purgeable space in Disk Utility',
        url: 'https://support.apple.com/en-nz/guide/disk-utility/dskutl1005/mac',
      },
      {
        label: 'Apple: free up storage space on Mac',
        url: 'https://support.apple.com/en-us/102624',
      },
    ],
  },
  {
    slug: 'clean-homebrew-cache-mac',
    title: 'Clean Homebrew Cache on Mac: brew cleanup & --prune=all',
    h1: 'How to clean the Homebrew cache on Mac with brew cleanup',
    description:
      'Clean Homebrew cache on Mac using brew cleanup -n and brew cleanup --prune=all. Reclaim gigabytes in ~/Library/Caches/Homebrew and remove old formulae.',
    summary:
      'To clean the Homebrew cache on Mac, run brew cleanup -n in Terminal to preview what will be removed, then run brew cleanup --prune=all to clear cached downloads in ~/Library/Caches/Homebrew and old formula versions.',
    published: '2026-09-06',
    updated: '2026-11-07',
    sections: [
      {
        id: 'find-and-measure-the-cache',
        title: '1. Find the cache and measure it',
        paragraphs: [
          'Run brew --cache in Terminal. Homebrew’s FAQ says it prints the download cache location, usually ~/Library/Caches/Homebrew. Measure it with du -sh "$(brew --cache)". Both commands only read. Because the folder sits under ~/Library/Caches, macOS counts it inside System Data, which is why a developer Mac can show a large System Data figure with nothing obvious in Documents.',
          'Old versions of installed formulae live separately, inside Homebrew’s Cellar, and are the second thing cleanup removes. A disk scanner shows both locations next to npm, pip and Xcode directories, which helps when the cache is not the largest developer folder on the disk.',
        ],
        code: ['brew --cache', 'du -sh "$(brew --cache)"'],
      },
      {
        id: 'preview-with-a-dry-run',
        title: '2. Preview what cleanup would remove',
        paragraphs: [
          'Run brew cleanup -n first. The manpage describes -n as showing what would be removed without removing anything, and the output ends with the total it would free. Cleanup targets stale lock files, outdated downloads for formulae and casks, and old versions of installed formulae. By default it only removes downloads older than 120 days; --prune=all removes all cache files regardless of age, and -s or --scrub also clears downloads for current versions, except those of installed formulae and casks.',
          'Read the dry run for anything you deliberately keep, such as an older version you pinned for a project. If it appears in the list, resolve that before running the real command rather than restoring it afterwards.',
        ],
        code: ['brew cleanup -n'],
      },
      {
        id: 'run-it-and-re-measure',
        title: '3. Run it, then measure again',
        paragraphs: [
          'When the preview looks right, run brew cleanup. This is the modifying step: it deletes the files the dry run listed. Add --prune=all to remove every cached download, or -s to scrub downloads for current versions too. Then repeat du -sh "$(brew --cache)" and compare with the first figure. The difference is the real result; do not assume the dry-run total, because installed-formula downloads are kept.',
          'Homebrew already runs cleanup automatically after brew install, brew upgrade and brew reinstall unless HOMEBREW_NO_INSTALL_CLEANUP is set, and HOMEBREW_CLEANUP_MAX_AGE_DAYS changes the 120-day threshold. If the cache keeps growing on your Mac, check whether that variable is set in your shell profile.',
        ],
        code: [
          'brew cleanup',
          'brew cleanup --prune=all',
          'du -sh "$(brew --cache)"',
        ],
      },
      {
        id: 'remove-packages-you-no-longer-need',
        title: '4. Remove packages you no longer need',
        paragraphs: [
          'Cleanup keeps everything that is installed, so the next saving comes from packages themselves. brew leaves lists formulae that nothing else depends on; brew autoremove -n lists dependencies that were only installed for a formula you have since removed, and brew autoremove uninstalls them. brew list shows every installed formula and cask, and brew uninstall removes one.',
          'Check before uninstalling a runtime such as Python, Node or Ruby: scripts and editors outside Homebrew may rely on it even when no formula does. Casks are ordinary apps; removing one with brew uninstall is the same decision as dragging the app to the Trash.',
        ],
        code: ['brew leaves', 'brew autoremove -n', 'brew autoremove'],
        links: [
          {
            label:
              'brew uninstall: how to remove a Homebrew formula or cask (--zap)',
            href: '/brew-uninstall-package',
          },
        ],
      },
      {
        id: 'keep-it-from-growing-back',
        title: '5. Keep it from growing back',
        paragraphs: [
          'Leave automatic cleanup enabled and run brew cleanup --prune=all every few months on a small SSD. Do not delete the Cellar or the cache folder by hand in Finder; the FAQ’s supported routes are cleanup and uninstall, and brew uninstall --force is described there as destructive because it removes every installed version at once.',
          'Homebrew is usually one of several developer caches. The related guides cover node_modules folders, Xcode’s Derived Data and Docker’s disk image, which are the other places a developer Mac hides tens of gigabytes. A free local scan lists them together with allocated sizes so you can decide which one is worth the time.',
        ],
      },
    ],
    questions: [
      {
        q: 'Where is the Homebrew cache located on Mac?',
        a: "Run brew --cache in Terminal; Homebrew's FAQ says it prints the download cache location, usually ~/Library/Caches/Homebrew. Because that folder sits under ~/Library/Caches, macOS counts it inside System Data.",
      },
      {
        q: 'How do I see what brew cleanup will remove before running it?',
        a: 'Run brew cleanup -n first. It shows what would be removed without removing anything, ending with the total space it would free, so you can confirm nothing you want to keep is on the list.',
      },
      {
        q: 'Does brew cleanup remove everything in the Homebrew cache?',
        a: 'Not by default. It only removes downloads older than 120 days unless you add --prune=all, which removes all cache files regardless of age, or -s/--scrub, which also clears current-version downloads except installed formulae and casks.',
      },
      {
        q: 'Does Homebrew clean up its own cache automatically?',
        a: 'Yes. Homebrew already runs cleanup after brew install, brew upgrade and brew reinstall, unless the HOMEBREW_NO_INSTALL_CLEANUP variable is set, and HOMEBREW_CLEANUP_MAX_AGE_DAYS controls the default 120-day age threshold.',
      },
    ],
    related: [
      'brew-uninstall-package',
      'install-homebrew-mac',
      'homebrew-list-installed-packages',
      'uninstall-homebrew-mac',
      'clear-npm-cache-mac',
      'find-node-modules-folders-mac',
      'clear-xcode-derived-data',
      'clean-docker-disk-space-mac',
    ],
    sources: [
      {
        label: 'Homebrew manpage: brew cleanup, brew --cache, brew autoremove',
        url: 'https://docs.brew.sh/Manpage',
      },
      {
        label: 'Homebrew FAQ: cache location and removing old versions',
        url: 'https://docs.brew.sh/FAQ',
      },
    ],
  },
  {
    slug: 'clear-npm-cache-mac',
    title: 'How to Clear npm Cache on Mac (Verify, Clean, Size)',
    description:
      'How to clear the npm cache on Mac safely: locate ~/.npm, measure cache size with du -sh, run npm cache verify or clean --force, and check Yarn or pnpm.',
    summary:
      'Package caches are meant to be disposable: every manager documents a command that empties or prunes its own. Measure first, use the documented command, and expect the folder to refill on the next install.',
    published: '2026-09-06',
    updated: '2026-09-06',
    sections: [
      {
        id: 'find-and-measure',
        title: '1. Find the caches and measure them',
        paragraphs: [
          'Each manager can tell you where its cache lives, and du can measure it without changing anything. npm keeps its cache in ~/.npm on macOS, inside a folder named _cacache; npm config get cache prints the configured path. pnpm store path prints the shared package store. Modern Yarn keeps a global cache under ~/.yarn and a local cache per project; Yarn 1 prints its folder with yarn cache dir. pip cache dir prints pip’s folder and pip cache info reports its size.',
          'Measure with du -sh followed by the path, for example du -sh ~/.npm. These folders are hidden in Finder because their names start with a dot, which is why a developer Mac can lose tens of gigabytes to caches that never appear in Storage settings as anything but System Data. A disk scanner that shows hidden home folders with allocated sizes finds them in one pass.',
        ],
        code: [
          'npm config get cache',
          'du -sh ~/.npm',
          'pnpm store path',
          'yarn cache dir',
          'pip cache dir',
          'pip cache info',
        ],
      },
      {
        id: 'npm-verify-then-clean',
        title: '2. npm: verify first, clean only for disk space',
        paragraphs: [
          'npm’s own documentation says its cache is self-healing and resistant to corruption, and that it should never be necessary to clear it for any reason other than reclaiming disk space. So start with npm cache verify, which garbage-collects unneeded data and checks the integrity of what remains. That alone can shrink the folder.',
          'To empty it, run npm cache clean --force. The --force flag is required precisely because clearing is rarely needed; without it the command refuses. The next install re-downloads what a project needs, so the only cost is bandwidth and a slower first install.',
        ],
        code: ['npm cache verify', 'npm cache clean --force'],
      },
      {
        id: 'pnpm-prune-the-store',
        title: '3. pnpm: prune the store instead of deleting it',
        paragraphs: [
          'pnpm keeps one content-addressable store that every project links into, so its cache is also its installation source. The documented cleanup is pnpm store prune, which removes unreferenced packages that no project on the system uses any more. Old versions accumulate there after upgrades, for example when a project moves from one release of a package to the next and nothing else needs the old one.',
          'Pruning is the supported route and pnpm re-downloads anything a later install needs. Deleting the store folder by hand is not: projects that still link into it may need a full reinstall.',
        ],
        code: ['pnpm store prune'],
      },
      {
        id: 'yarn-and-pip',
        title: '4. Yarn and pip',
        paragraphs: [
          'Modern Yarn documents yarn cache clean for the current project’s local cache, yarn cache clean --mirror for the global cache and --all for both. Yarn 1 uses yarn cache list to see what is stored and yarn cache clean to remove it. Check which Yarn a project uses before assuming the global folder is the large one.',
          'pip offers pip cache list to see stored package files, pip cache remove with a pattern for one package, and pip cache purge to remove everything. Virtual environments are a separate matter: each one holds its own copy of installed packages under the project, and the cache guide does not touch them.',
        ],
        code: [
          'yarn cache clean',
          'yarn cache clean --mirror',
          'pip cache list',
          'pip cache purge',
        ],
      },
      {
        id: 'what-grows-back',
        title: '5. What grows back, and what is worth more',
        paragraphs: [
          'All four caches refill as you install, which is the intended behaviour. Clearing them is a quick, reversible way to reclaim space before a build or an update, not a permanent fix. If the same folder returns to the same size within a week, the cost is your install habits rather than the cache.',
          'The larger developer footprints are usually elsewhere: node_modules folders inside every project, Xcode’s Derived Data, Docker’s disk image and Homebrew’s downloads. The related guides cover each with the same measure-first approach, and a free local scan lists them together so you can start with the biggest.',
        ],
      },
    ],
    questions: [
      {
        q: 'Do I need to clear the npm cache to fix problems?',
        a: "Not usually. npm's own documentation says its cache is self-healing and resistant to corruption, and clearing it should rarely be necessary for anything other than reclaiming disk space; try npm cache verify first, which checks integrity.",
      },
      {
        q: 'Why does npm cache clean require a --force flag?',
        a: "Because clearing the cache is rarely needed, the command refuses to run without --force. With it, npm cache clean --force empties the cache, and the next install simply re-downloads what's needed.",
      },
      {
        q: 'Is it safe to delete the pnpm store folder directly?',
        a: "No. The documented cleanup is pnpm store prune, which removes unreferenced packages no project uses anymore; deleting the store folder by hand isn't supported because projects that still link into it may need a full reinstall.",
      },
      {
        q: 'Will clearing a package manager cache free up space permanently?',
        a: "No. Caches for npm, pnpm, Yarn and pip all refill as you keep installing, since that's the intended behavior. Clearing them is a quick, reversible way to reclaim space before a build, not a permanent fix.",
      },
    ],
    related: [
      'clear-yarn-pnpm-cache-mac',
      'find-node-modules-folders-mac',
      'clean-homebrew-cache-mac',
      'clear-xcode-derived-data',
      'clean-docker-disk-space-mac',
    ],
    sources: [
      {
        label: 'npm docs: npm cache (clean, verify, cache location)',
        url: 'https://docs.npmjs.com/cli/v11/commands/npm-cache',
      },
      {
        label: 'pnpm docs: pnpm store (path, prune)',
        url: 'https://pnpm.io/cli/store',
      },
      {
        label: 'Yarn docs: yarn cache clean',
        url: 'https://yarnpkg.com/cli/cache/clean',
      },
      {
        label: 'Yarn 1 docs: yarn cache',
        url: 'https://classic.yarnpkg.com/en/docs/cli/cache',
      },
      {
        label: 'pip docs: pip cache',
        url: 'https://pip.pypa.io/en/stable/cli/pip_cache/',
      },
    ],
  },
];
