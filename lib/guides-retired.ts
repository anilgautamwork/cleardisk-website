// The December 1, 2026 cut (docs/seo/2026-12-01-keep-merge-remove-list.md).
// ponytail: retired guides stay in their source files and are filtered out in
// guides.ts, so bringing one back is deleting its line here. Delete the source
// text too if the bundle size ever matters.

// Date the merge targets changed.
export const MERGED_ON = '2026-12-01';

type Pick = [id: string, title?: string];
export type GuideMerge = {
  into: string;
  // Sections copied into the target, optionally retitled to fit there.
  sections: Pick[];
  // Indexes into the source guide's questions.
  questions: number[];
  // Insert before this target section instead of appending.
  before?: string;
};

// Old URL redirects (301) to `into`.
export const guideMerges: Record<string, GuideMerge> = {
  'docker-dangling-vs-unused-images': {
    into: 'delete-docker-images-mac',
    sections: [
      ['what-dangling-means'],
      ['what-unused-means'],
      ['prune-dangling', 'Remove dangling images with docker image prune'],
      ['prune-unused', 'Remove unused images with docker image prune -a'],
    ],
    questions: [0, 2],
  },
  'docker-image-in-use-conflict': {
    into: 'delete-docker-images-mac',
    sections: [
      [
        'read-the-error',
        'If Docker refuses to delete an image: read the error',
      ],
      ['remove-in-order', 'Remove the container, then the image'],
      ['child-images', 'Deal with dependent child images'],
    ],
    questions: [0],
  },
  'remove-docker-containers-mac': {
    into: 'clean-docker-disk-space-mac',
    sections: [
      ['list-containers', 'Containers: list every one, not only running ones'],
      ['remove-specific', 'Containers: remove specific ones'],
      ['prune-stopped', 'Containers: remove all stopped ones at once'],
    ],
    questions: [0],
  },
  'remove-docker-volumes-mac': {
    into: 'clean-docker-disk-space-mac',
    sections: [
      ['list-volumes', 'Volumes: list them and find out what they hold'],
      ['back-up-first', 'Volumes: back up any that hold databases'],
      ['remove-one', 'Volumes: remove one'],
      ['in-use', 'Volumes: fix “volume is in use” when nothing is running'],
    ],
    questions: [1, 3],
  },
  'docker-overlay2-on-mac': {
    into: 'docker-raw-file-mac',
    sections: [['where-it-lives'], ['why-not-by-hand']],
    questions: [0, 2],
  },
  'pip-no-cache-dir': {
    into: 'clear-pip-cache-mac',
    sections: [
      ['what-it-skips', 'pip --no-cache-dir: what the flag switches off'],
      ['docker-and-ci', 'When to use --no-cache-dir'],
    ],
    questions: [0, 1],
  },
  'uninstall-anaconda-mac': {
    into: 'clean-conda-disk-space-mac',
    sections: [
      ['uninstall-script', 'Removing Anaconda entirely: the uninstall script'],
      ['shell-profile', 'After uninstalling: check your shell profile'],
    ],
    questions: [0, 2],
  },
  'other-storage-on-mac': {
    into: 'what-is-system-data-on-mac',
    sections: [
      ['other-became-system-data', 'Is “Other” storage the same thing?'],
      [
        'use-the-sidebar-first',
        'On macOS Big Sur or earlier: clear the listed categories first',
      ],
    ],
    questions: [0],
  },
  'mac-storage-glossary': {
    into: 'what-is-system-data-on-mac',
    sections: [
      ['the-storage-bar', 'Storage terms: the storage bar'],
      ['space-that-comes-back', 'Storage terms: space that comes back'],
    ],
    questions: [0],
  },
  'macos-storage-category-size': {
    into: 'how-to-check-storage-on-mac',
    sections: [
      ['what-apple-counts', 'What the macOS category counts'],
      ['why-it-has-a-floor', 'Why the macOS category has a fixed floor'],
      ['why-you-cannot-shrink-it', 'Why you can’t shrink the macOS category'],
    ],
    questions: [1, 3],
  },
  'disk-almost-full-notification-mac': {
    into: 'mac-storage-full',
    sections: [
      [
        'what-triggers-it',
        'What triggers the “Your disk is almost full” warning',
      ],
      ['why-hiding-it-is-risky', 'Why hiding the warning is risky'],
    ],
    questions: [0],
  },
  'how-much-free-space-to-keep-mac': {
    into: 'mac-storage-full',
    sections: [
      ['what-apple-says', 'How much free space to keep: what Apple says'],
      ['work-out-your-floor', 'Work out your own floor'],
    ],
    questions: [0, 1],
  },
  'photos-optimize-storage-not-working': {
    into: 'photos-library-taking-up-space-mac',
    sections: [
      ['how-it-works'],
      [
        'check-sync-status',
        'If Optimize Mac Storage isn’t working: check the sync status',
      ],
      ['clear-what-pauses-sync', 'Clear whatever is pausing the upload'],
      ['system-photo-library', 'Make sure it is the System Photo Library'],
    ],
    questions: [0, 1],
  },
  'delete-old-time-machine-backups': {
    into: 'time-machine-backup-disk-full',
    sections: [
      ['do-you-need-to', 'Deleting old backups: check whether you need to'],
      [
        'full-disk-access',
        'Deleting old backups: give Terminal Full Disk Access',
      ],
      ['list-backups', 'Deleting old backups: list what is on the disk'],
      ['delete-by-timestamp', 'Deleting old backups: remove one by timestamp'],
    ],
    questions: [0, 1],
  },
  'disk-utility-mac': {
    into: 'disk-utility-first-aid-mac',
    sections: [
      ['open-disk-utility', 'How to open Disk Utility'],
      ['read-the-space', 'How to read a drive’s free space in Disk Utility'],
      ['mount-and-unmount', 'Mount and unmount volumes'],
    ],
    questions: [0, 2],
  },
  'cleardisk-vs-cleanmymac': {
    into: 'cleanmymac-alternative',
    sections: [
      ['at-a-glance'],
      ['pricing-comparison'],
      ['where-cleanmymac-wins'],
      ['where-cleardisk-wins'],
      ['safety-decisions'],
    ],
    questions: [1, 3],
    before: 'macos-built-in',
  },
};

// Offline until someone adds first-hand evidence and takes the line out.
// Published November 13 to 21, never shown in search. These return 404.
export const heldGuides: string[] = [
  'apple-intelligence-storage-mac',
  'brew-uninstall-package',
  'clear-outlook-cache-mac',
  'daisydisk-alternative',
  'dasd-high-cpu-memory-mac',
  'find-intel-apps-on-mac',
  'install-homebrew-mac',
  'mac-processes-explained',
  'omnidisksweeper-alternative',
  'reindex-spotlight-mac',
  'windowserver-high-cpu-mac',
];

// These return 410 Gone.
export const removedGuides: string[] = [
  'adobe-creative-cloud-space-mac',
  'archive-icloud-drive-to-mac',
  'change-screenshot-location-mac',
  'chrome-on-device-ai-model-mac',
  'clear-browser-cache-mac',
  'clear-gradle-cache-mac',
  'clear-spotify-cache-mac',
  'clear-teams-cache-mac',
  'delete-built-in-apps-mac',
  'eject-external-drive-mac',
  'final-cut-pro-storage-full',
  'find-duplicate-files-mac',
  'format-external-hard-drive-mac',
  'garageband-sound-library-mac',
  'icloud-desktop-documents-files-missing-mac',
  'imovie-library-taking-up-space',
  'mac-slow-after-macos-update',
  'mac-wont-start-disk-full',
  'messages-taking-up-space-on-mac',
  'ollama-models-location-mac',
  'podcasts-taking-up-space-mac',
  'remove-boot-camp-partition',
  'remove-language-files-mac',
  'remove-unused-ios-simulators',
  'sleepimage-file-mac',
  'telegram-taking-up-space-on-mac',
];

const offline = new Set([
  ...Object.keys(guideMerges),
  ...heldGuides,
  ...removedGuides,
]);
export const isRetired = (slug: string): boolean => offline.has(slug);
// Where a link to `slug` should point now; undefined if nowhere.
export const liveSlug = (slug: string): string | undefined =>
  guideMerges[slug]?.into ?? (offline.has(slug) ? undefined : slug);
