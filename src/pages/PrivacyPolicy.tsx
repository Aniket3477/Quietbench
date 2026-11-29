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
        <h2 className="text-lg font-semibold text-foreground mb-3">Overview</h2>
        <p>
          Quietbench provides browser-based developer tools. Inputs to the JSON formatter, regex tester, cron builder, contrast checker, and .env converter are processed locally in your browser and are not uploaded to or stored on our servers. The API Tester, advertising, and website hosting involve separate network requests described below.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">API Tester</h2>
        <p>
          When you click Send, the API Tester uses your browser to send an HTTP request directly to the endpoint you entered. The endpoint receives the request, including any headers or body you provide, and its operator may process or log it under its own practices. The request does not pass through a Quietbench proxy.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Browser Storage</h2>
        <p>
          Quietbench stores these items in your browser&apos;s <code className="text-xs bg-muted px-1 py-0.5 rounded">localStorage</code>:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>
            <strong>Theme preference:</strong> the <code className="text-xs bg-muted px-1 py-0.5 rounded">theme</code> key stores <code className="text-xs bg-muted px-1 py-0.5 rounded">"dark"</code> or <code className="text-xs bg-muted px-1 py-0.5 rounded">"light"</code>.
          </li>
          <li>
            <strong>API Tester history:</strong> the <code className="text-xs bg-muted px-1 py-0.5 rounded">apiHistory</code> key stores up to 20 recent request records, including each HTTP method, URL, generated record ID, and timestamp. Older records are dropped when a new request is saved. URLs you enter, including any query parameters, are saved in this history.
          </li>
        </ul>
        <p className="mt-3 text-sm">
          This information is stored in your browser for Quietbench&apos;s use. To remove it, clear Quietbench&apos;s local storage or site data in your browser&apos;s privacy or site settings.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Hosting Logs</h2>
        <p>
          Quietbench is hosted on Cloudflare Pages. Cloudflare may process standard hosting request logs, which can include your IP address, user agent, and requested URL.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Advertising and Cookies</h2>
        <p>
          Quietbench uses Google AdSense to display ads. Google and other third-party advertising vendors may use cookies to serve ads based on your prior visits to this site or other websites. Quietbench&apos;s application code does not set cookies; advertising vendors may set or read cookies through the services they provide.
        </p>
        <p className="mt-3">
          Learn how Google uses data on partner sites in{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            Google&apos;s partner-site information
          </a>
          . You can opt out of personalized advertising at{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            Google Ads Settings
          </a>{' '}
          and{' '}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            aboutads.info
          </a>
          . You can also block or delete cookies using your browser&apos;s privacy or site settings; available controls vary by browser.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Consent Messages (EEA, UK and Switzerland)</h2>
        <p>
          Visitors in the European Economic Area, the United Kingdom and Switzerland may see a consent message provided by Google. It lets you accept or manage your choices for personalized advertising, and Google stores your choice using cookies or similar technologies. You can change your choice later using the privacy and cookie settings link provided by the message, if available.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Google Fonts</h2>
        <p>
          This site requests the Inter and JetBrains Mono fonts from Google Fonts. When your browser requests those font files, Google receives the request, including your IP address and standard HTTP headers such as your user agent. See{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
            Google&apos;s Privacy Policy
          </a>{' '}
          for information about Google&apos;s handling of that data.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Third-Party Links</h2>
        <p>
          Quietbench may contain links to third-party websites, including affiliate links. Those sites have their own privacy practices, which we do not control.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. Changes take effect when posted here; please check the date below to see when it was last updated.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Contact</h2>
        <p>
          Questions about this policy? Visit our{' '}
          <a href="/contact/" className="text-primary hover:underline font-semibold">Contact page</a>{' '}
          or email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline font-semibold break-all">{CONTACT_EMAIL}</a>.
        </p>
        <p className="mt-3">
          If you email us, we receive your email address and the content of your message, and we use it only to reply to you.
        </p>

        <p className="mt-8 pt-4 border-t text-xs text-muted-foreground/70">
          Last updated: November 29, 2026.
        </p>
      </div>
    </div>
  );
}
