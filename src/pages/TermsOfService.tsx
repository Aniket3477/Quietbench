import { FileText } from 'lucide-react';

// Replace this placeholder with the real contact address before deploying.
const CONTACT_EMAIL = 'aniketsaini9675@gmail.com';

export function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col h-full gap-6">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <FileText className="text-primary" />
          Terms of Service
        </h1>
      </div>
      <div className="bg-card border rounded-lg p-6 shadow-sm text-muted-foreground leading-relaxed">
        <h2 className="text-lg font-semibold text-foreground mb-3">1. About These Terms</h2>
        <p>
          These terms govern your use of quietbench.dev (the "site"). By using the site, you agree to them. If you do not agree, please do not use the site.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">2. The Service</h2>
        <p>
          Quietbench provides free developer tools — a JSON formatter, regex tester, cron builder, contrast checker, API tester, and .env converter. Inputs to the JSON formatter, regex tester, cron builder, contrast checker, and .env converter are processed locally in your browser and are not uploaded to or stored on our servers. There are no accounts and no sign-up.
        </p>
        <p className="mt-3">
          The API Tester sends requests directly from your browser to the endpoints you enter. You are responsible for the requests you send and the data you choose to include in them.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">3. Acceptable Use</h2>
        <p>
          You may use the site for lawful purposes only. Do not attempt to disrupt or overload the site, access it through automated means that degrade its performance, or use it to violate any applicable law or the rights of others.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">4. No Warranty</h2>
        <p>
          The site and its tools are provided "as is", without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the tools will be uninterrupted, error-free, or suitable for your use case. Always verify results before relying on them.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">5. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, Quietbench and its operator will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or goodwill, arising from your use of — or inability to use — the site, even if advised of the possibility of such damages.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">6. Third-Party Services, Ads &amp; Affiliate Links</h2>
        <p>
          The site displays advertising through Google AdSense. Google and its advertising partners may use cookies to serve ads based on prior visits; that data is handled under <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google's policies</a>, and you can opt out of personalised advertising via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Google Ads Settings</a>.
        </p>
        <p className="mt-3">
          Some outbound links, such as our DigitalOcean recommendation, are affiliate links: if you click through and sign up, we may earn a commission at no additional cost to you. Affiliate links are marked and disclosed where they appear. We are not responsible for the content or practices of third-party sites.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">7. Intellectual Property</h2>
        <p>
          The site's design, text, and code are owned by Quietbench. Tool names and trademarks referenced on the site belong to their respective owners.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">8. Changes to These Terms</h2>
        <p>
          We may update these terms from time to time. Changes take effect when posted on this page, and the "last updated" date below will change. Continued use of the site after changes are posted means you accept the updated terms.
        </p>

        <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">9. Contact</h2>
        <p>
          Questions about these terms? Use our <a href="/contact/" className="text-primary hover:underline font-semibold">Contact page</a> or email <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline font-semibold break-all">{CONTACT_EMAIL}</a>.
        </p>

        <p className="mt-8 pt-4 border-t text-xs text-muted-foreground/70">
          Last updated: September 30, 2026.
        </p>
      </div>
    </div>
  );
}
