import { Shield } from 'lucide-react';

const CONTACT_EMAIL = 'aniketsaini9675@gmail.com';

export function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col h-full gap-6">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Shield className="text-primary" />
          Privacy Policy
        </h1>
      </div>
      <div className="bg-card border rounded-lg p-6 shadow-sm text-muted-foreground leading-relaxed">

        {/* ── 1. Overview ───────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mb-3">Overview</h2>
        <p>
          Quietbench ("<strong>quietbench.dev</strong>") provides free, browser-based developer tools. We have no user accounts, no sign-up forms, and no server-side application logic. This policy explains what data is — and is not — collected when you use the site.
        </p>

        {/* ── 2. What Data We Collect ────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">What Data We Collect</h2>
        <p>
          <strong>We do not collect personal information.</strong> All developer tools on Quietbench run entirely in your browser. The text, code, or data you enter into any tool — such as JSON, regex patterns, cron expressions, or color values — stays on your device and is never sent to our servers.
        </p>

        {/* ── 3. The API Tester ──────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">The API Tester</h2>
        <p>
          When you use the <a href="/api-tester/" className="text-primary hover:underline font-semibold">API Tester</a>, your browser sends HTTP requests <strong>directly</strong> from your device to the URL you enter. These requests do not pass through Quietbench servers. You are responsible for the endpoints you call and the data you include in those requests.
        </p>

        {/* ── 4. Local Storage ───────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Local Storage (Browser Only)</h2>
        <p>
          Quietbench uses your browser's <code className="text-xs bg-muted px-1 py-0.5 rounded">localStorage</code> to save two things:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>
            <strong>Theme preference</strong> — stored under the key <code className="text-xs bg-muted px-1 py-0.5 rounded">theme</code> as <code className="text-xs bg-muted px-1 py-0.5 rounded">"dark"</code> or <code className="text-xs bg-muted px-1 py-0.5 rounded">"light"</code>. This remembers whether you chose dark or light mode.
          </li>
          <li>
            <strong>API Tester history</strong> — stored under the key <code className="text-xs bg-muted px-1 py-0.5 rounded">apiHistory</code>. This keeps your last 20 API Tester requests (method and URL only) so you can quickly re-run them. Older entries are automatically dropped.
          </li>
        </ul>
        <p className="mt-3 text-sm">
          This data never leaves your browser. To clear it, open your browser's developer tools (usually <kbd className="text-xs bg-muted px-1 py-0.5 rounded">F12</kbd>), go to <strong>Application → Local Storage → quietbench.dev</strong>, and delete the entries — or clear your browser's site data in Settings.
        </p>

        {/* ── 5. Cookies ─────────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Cookies</h2>
        <p>
          Quietbench's own code does not set any cookies. However, third-party services loaded on this site — specifically Google AdSense — may set cookies in your browser. See the "Advertising &amp; Google AdSense" section below for details.
        </p>

        {/* ── 6. Advertising & Google AdSense ─────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Advertising &amp; Google AdSense</h2>
        <p>
          We use Google AdSense to display advertisements on some pages. Google and its advertising partners may use cookies and web beacons to serve ads based on your prior visits to this site or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your browsing activity.
        </p>
        <p className="mt-3">
          For more information about how Google collects and processes data when you visit sites that use its services, please review{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            "How Google uses data when you use our partners' sites or apps"
          </a>.
        </p>
        <p className="mt-3">
          You can learn more about the advertising networks and technologies that may serve ads on this site at{' '}
          <a href="https://support.google.com/adsense/answer/9012903" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            Google's ad technology providers list
          </a>.
        </p>

        {/* ── 7. Opt-Out of Personalised Ads ─────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Opting Out of Personalised Advertising</h2>
        <p>You can opt out of personalised advertising through these channels:</p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>
            <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google Ads Settings</a> — manage which ad categories and advertisers are associated with your Google account.
          </li>
          <li>
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">aboutads.info</a> — opt out of personalised advertising from many third-party ad networks participating in the Digital Advertising Alliance.
          </li>
        </ul>
        <p className="mt-3 text-sm">
          Opting out does not remove ads from the site; it means the ads you see may be less relevant to your interests.
        </p>

        {/* ── 8. Google Fonts ────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Google Fonts</h2>
        <p>
          This site loads the <strong>Inter</strong> and <strong>JetBrains Mono</strong> typefaces from <a href="https://fonts.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google Fonts</a>. When your browser requests these font files, Google receives your IP address and standard HTTP headers (such as user agent). Google's use of this data is governed by{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google's Privacy Policy</a>.
        </p>

        {/* ── 9. We Do Not Sell Your Data ─────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">We Do Not Sell Your Data</h2>
        <p>
          Quietbench does not sell, rent, or trade any user data to third parties. We have no user accounts, no email lists, and no data tied to individuals.
        </p>

        {/* ── 10. Children ───────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Children's Privacy</h2>
        <p>
          Quietbench is not directed at children under the age of 13 (or the applicable age in your jurisdiction). We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it.
        </p>

        {/* ── 11. Your Rights ────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Your Rights</h2>
        <p>
          Because Quietbench does not collect or store personal data, there is generally no personal information for us to provide, correct, or delete. If you are in the EU/EEA (GDPR) or California (CCPA/CPRA), you have the right to:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>Request access to any personal data we hold about you.</li>
          <li>Request deletion or correction of personal data.</li>
          <li>Object to or restrict processing of your data.</li>
          <li>Opt out of the sale of your personal information (we do not sell it).</li>
        </ul>
        <p className="mt-3 text-sm">
          To exercise any of these rights, contact us at the email below. For cookies set by Google AdSense, use the opt-out links in the "Opting Out" section above.
        </p>

        {/* ── 12. Changes ────────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Changes to This Policy</h2>
        <p>
          We may update this privacy policy from time to time. Changes take effect when posted on this page, and the "last updated" date below will change. We encourage you to review this page periodically.
        </p>

        {/* ── 13. Contact ────────────────────────────────── */}
        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Contact</h2>
        <p>
          If you have any questions about this privacy policy, please reach out via our <a href="/contact/" className="text-primary hover:underline font-semibold">Contact page</a> or email <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline font-semibold break-all">{CONTACT_EMAIL}</a>.
        </p>

        <p className="mt-8 pt-4 border-t text-xs text-muted-foreground/70">
          Last updated: October 1, 2026.
        </p>
      </div>
    </div>
  );
}
