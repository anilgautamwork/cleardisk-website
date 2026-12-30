import { pageMetadata } from '@/lib/seo';
import { Header, Footer } from '@/components/brand';
export const metadata = pageMetadata(
  'Privacy — ClearDisk',
  'How ClearDisk handles local scans, website requests, payments and license activation data.',
  '/privacy',
);
export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="wrap subpage">
        <span className="eyebrow">YOUR FILES STAY YOURS</span>
        <h1>
          A clear view.
          <br />A private one, too.
        </h1>
        <p>
          ClearDisk scans and analyzes files locally on your Mac. Your files,
          file names and scan results are not uploaded by the scanner.
        </p>
        <h2>iCloud Doctor</h2>
        <p>
          iCloud Drive scans inspect locally available file metadata. They do
          not download cloud-only contents just to list them. Scan history is
          stored locally and can be cleared in the app. A download happens only
          when you explicitly request it. Archive to Mac reads file contents
          locally to copy and verify them; it retains the cloud original. File
          names, contents and reports are not sent to website analytics. Apple’s
          own iCloud synchronization operates separately.
        </p>
        <h2>Performance and browser checks</h2>
        <p>
          Performance reads local system and process information. Optional usage
          history is kept on your Mac for up to 30 days and can be disabled or
          cleared in Performance settings. The optional menu-bar monitor keeps
          sampling while enabled; Start at login is a separate choice.
        </p>
        <p>
          Browser review asks for macOS Automation permission to inspect
          supported Chrome, Brave and Edge windows and tabs. Private windows are
          excluded. Tab details are processed locally and are not sent to our
          analytics. Browser changes require confirmation. You can revoke
          Automation permission in System Settings.
        </p>
        <p>
          Internet readings inspect the connection and available per-app
          traffic. The speed test is optional: after confirmation it runs
          Apple’s networkQuality tool against Apple’s servers and transfers test
          data. Apple receives the network request; the result is saved locally.
          This test consumes bandwidth and is separate from local disk scanning.
        </p>
        <h2>The website preview</h2>
        <p>
          The interactive Mac window uses example data. It does not read your
          files or scan your device. The hosting provider may process
          operational request logs. Optional Google measurement is described
          below. Talivia tracking remains disabled.
        </p>
        <h2>Visit and download measurement</h2>
        <p>
          We count arrivals on this site from elsewhere, download requests,
          completed downloads and opened checkouts by UTC day and a fixed source
          label, such as Google, Reddit or our website, and by country, as
          determined by our hosting provider from your connection. We store
          those aggregate counts for up to 366 days. This counter does not store
          your IP address, filenames, raw referring URL or a unique visitor
          identifier, and does not set analytics cookies. Counts are not proof
          of installation or a count of unique people. GitHub separately reports
          downloads from its releases. If you buy, the source label and first
          page of your visit, and for an unlisted referring site its domain
          name, are kept in this browser tab and saved with your purchase
          record.
        </p>
        <h2>Optional Google Analytics</h2>
        <p>
          Google Analytics loads only after you choose Analytics only or Allow
          all in Privacy settings. It measures visits to public pages and clicks
          on the ClearDisk download link. A click is not a completed download or
          an installation. Google processes browser and device information and
          sets cookies to distinguish visits. We set Analytics cookies to expire
          after 60 days and keep user-level event data for two months in
          Analytics. We send public page paths and referring domains without URL
          queries or fragments. Payment, recovery, activation and private
          analytics pages are excluded. We do not send emails, license keys or
          Mac file data. Google Signals, personalized advertising and automatic
          form tracking are disabled. Declining stops new events and removes our
          Google measurement cookies; it cannot undo data already collected.
        </p>
        <h2>Ad measurement</h2>
        <p>
          The Google Ads tag loads on every page so we can tell whether our ads
          lead to downloads and purchases. Unless you choose Allow all, it runs
          with storage denied: it sets no cookies, reads no ad click identifiers
          and sends Google only cookieless signals, which include your IP
          address and browser details as with any request. After a verified live
          payment, Google receives the order value, currency and an anonymous
          order identifier, and a click on our download link is reported as an
          event. If you choose Allow all, Google Ads may also set cookies, and
          ad click identifiers and campaign labels are stored locally for up to
          90 days and attached to Stripe checkout. Your choice is saved in this
          browser and can be changed using Privacy settings. We do not send your
          email, payment details or license key. We do not enable personalized
          ads or enhanced conversions. Declining clears our stored ad
          attribution and Google cookies. Consented ad-linked orders are also
          retained on our server for up to 90 days for offline conversion
          reconciliation when a buyer does not return from Stripe; changing your
          browser choice does not undo records already collected.
        </p>
        <h2>Payments</h2>
        <p>
          Checkout is handled by Stripe on behalf of TechMarbles Web Solutions
          Pvt. Ltd. Stripe processes your card details; we never see them. We
          receive your name, email address, billing address and payment status
          to deliver your license key and handle refunds.
        </p>
        <h2>License activation</h2>
        <p>
          The activation service processes your license key, machine identifier,
          computer name and app version to manage the three-Mac limit. Your
          email address is used to deliver and recover your license key. File
          contents and scan results are not part of activation.
        </p>
        <h2>Software updates</h2>
        <p>
          The app checks the ClearDisk update feed and can download an update
          through our hosting provider. Those network requests expose ordinary
          connection information to the delivery service; they do not contain
          your files or scan results. Update preferences are available in the
          app.
        </p>
        <h2>Questions about privacy</h2>
        <p>
          Contact <a href="mailto:hello@cleardisk.app">hello@cleardisk.app</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
