import { Shield } from 'lucide-react';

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
        <h2 className="text-lg font-semibold text-foreground mb-3">What Data We Collect</h2>
        <p>
          Quietbench uses <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Cloudflare Web Analytics</a> to understand how visitors use the site. Cloudflare Web Analytics collects anonymous, aggregated page-view data only. It does <strong>not</strong> collect personal information, does <strong>not</strong> use cookies, and does <strong>not</strong> track individual users across sites.
        </p>
        <p className="mt-3">
          All developer tools on Quietbench run entirely in your browser. We do not send your inputs (JSON data, regex patterns, API requests, etc.) to any server.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">We Do Not Sell Your Data</h2>
        <p>
          Quietbench does not sell, rent, or trade any user data to third parties. We have no user accounts, no email lists, and no analytics data tied to individuals.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Advertising &amp; Google AdSense</h2>
        <p>
          We use Google AdSense to display advertisements on this site. Google AdSense may use cookies and web beacons to serve ads based on your prior visits to this website or other websites on the internet. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to Quietbench and/or other sites on the internet.
        </p>
        <p className="mt-3">
          You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google Ads Settings</a>. Alternatively, you can opt out of third-party vendor cookies for personalised advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">www.aboutads.info</a>.
        </p>
        <p className="mt-3">
          For more information about how Google collects and processes data, please review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google's Privacy &amp; Terms</a>.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">Contact</h2>
        <p>
          If you have any questions about this privacy policy, please reach out via our <a href="/contact" className="text-primary hover:underline font-semibold">Contact page</a>.
        </p>

        <p className="mt-8 pt-4 border-t text-xs text-muted-foreground/70">
          Last updated: July 2, 2026.
        </p>
      </div>
    </div>
  );
}
