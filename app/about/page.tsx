import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Header, Footer } from '@/components/brand';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata(
  'About ClearDisk — Local Mac Storage Scans and Cleanup',
  'Meet ClearDisk, the Mac storage scanner from TechMarbles. Learn how local scans work, what the one-time cleanup license includes, and where to get help.',
  '/about',
);
export default function About() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="wrap subpage">
        <span className="eyebrow">ABOUT CLEARDISK</span>
        <h1>
          About ClearDisk.
          <br />
          Made for the Mac you already love.
        </h1>
        <p>
          ClearDisk is a Mac app that shows what is filling your disk, explains
          the System Data category in plain words, and lets you move the files
          you choose to the Trash. Scanning is free. Cleanup inside the app is a
          one-time license.
        </p>
        <h2>Who makes it</h2>
        <p>
          ClearDisk is built and sold by TechMarbles Web Solutions Pvt. Ltd., a
          software company in Mohali, India, founded in 2018. The same team
          writes the storage guides on this site, checks them against Apple’s
          documentation, and answers support mail.
        </p>
        <p>
          Anil Gautam also makes{' '}
          <a href="https://whyslow.app/?ref=cleardisk">WhySlow</a>, a Mac app
          that explains in plain English why your Mac is slow. The WhySlow
          performance tools are now included in ClearDisk. Choose Why Slow in
          ClearDisk to inspect CPU and memory alongside your storage, or use its
          optional menu-bar monitor.
        </p>
        <h2 id="author">Who writes the guides</h2>
        <p>
          The guides carry the name of Anil Gautam, who develops ClearDisk and
          WhySlow and is responsible for what they say. Steps are checked
          against Apple’s documentation, and screenshots and measurements state
          the Mac, macOS version and app version they came from. Corrections go
          to <a href="mailto:hello@cleardisk.app">hello@cleardisk.app</a>.
        </p>
        <h2 id="which-cleardisk">Which ClearDisk is this?</h2>
        <p>
          Other software uses the same name, including a Mac App Store app from
          another developer and an open-source menu-bar tool on GitHub. They are
          separate products. This site covers only the ClearDisk made by
          TechMarbles, which we distribute from{' '}
          <Link href="/download">cleardisk.app/download</Link>. If the app you
          have did not come from here, our guides to ClearDisk’s screens and
          license do not describe it.
        </p>
        <h2>How it works, and what it never does</h2>
        <p>
          Everything ClearDisk learns about your files stays on your Mac. The
          scanner uploads nothing, installs no extensions, and changes no system
          settings. Removal is Trash-first with undo; permanent deletion is a
          separate, explicit step. License activation sends your key, a device
          identifier, your computer name and the app version. The app also
          checks for software updates and downloads them when requested. These
          requests do not include your files or scan results.
        </p>
        <h2>One price, no subscription</h2>
        <p>
          The license is paid once, covers up to three Macs you own, and
          includes ClearDisk 2.2.1. Prices are shown in your local currency at
          checkout. If ClearDisk is not for you, ask for a refund within 30 days
          from <a href="mailto:hello@cleardisk.app">hello@cleardisk.app</a>.
        </p>
        <h2>Using our guides</h2>
        <p>
          Our guides link to Apple and app developers’ documentation and explain
          where a cleanup step can affect your files. Any sample output or test
          applies to the stated setup. We sell ClearDisk, so descriptions of its
          features come from its maker. You can follow the built-in macOS steps
          without buying it.
        </p>
        <p>
          Start with <Link href="/clear-cache-on-mac">cache cleanup</Link> or{' '}
          <Link href="/mac-running-slow-low-storage">
            checks for a slow Mac
          </Link>
          . If a step no longer matches your version, send the page URL and app
          or macOS version to our support address. Do not include private files.
        </p>
        <h2>Support</h2>
        <p>
          Write to <a href="mailto:hello@cleardisk.app">hello@cleardisk.app</a>{' '}
          for help with a scan, a key or a refund. Lost keys can be re-sent from{' '}
          <Link href="/recover">the recovery page</Link>.
        </p>
        <p>
          <Link className="text-link" href="/guides">
            Read the storage guides <ArrowRight size={14} />
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
