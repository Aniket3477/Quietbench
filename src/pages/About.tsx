import { Info, ShieldCheck, UserCheck, Code2, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Info size={16} />
          <span>About Quietbench</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Fast, Client-Side Developer Utilities in Your Browser
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          Quietbench is an independent collection of web-based developer tools designed to do one thing well: provide instant, reliable answers to common software engineering tasks. Tool input is processed locally in your browser and is not uploaded to our servers.
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: Meet the Author */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <UserCheck className="text-primary" size={20} />
            About the Creator
          </h2>
          <div className="bg-muted/20 border rounded-lg p-5 flex flex-col gap-3">
            <h3 className="text-base font-semibold text-foreground">Aniket — Founder &amp; Engineer</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Quietbench was created and is actively maintained by <strong>Aniket</strong>, an engineer specializing in Cloud Infrastructure and Information Security. Having spent years designing distributed backend systems and securing production cloud workloads, I frequently experienced the frustration of using popular online developer tools that require sign-up, serve distracting advertisements, or silently send sensitive API payloads and configuration files to unknown third-party servers.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Quietbench was built to be the antidote: a quiet, lightweight workbench that developers can keep open in a pinned browser tab, where tool inputs remain on their own device rather than being uploaded to our backend servers.
            </p>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: Why Quietbench Exists */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <HeartHandshake className="text-primary" size={20} />
            Why Quietbench Exists
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every software developer routinely formats JSON, tests regex patterns, checks cron syntax, inspects contrast ratios, or extracts Docker variables from <code className="bg-muted px-1 rounded font-mono text-xs">.env</code> files. Yet most online tools for these tasks suffer from significant problems:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground pt-1">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">Security &amp; Privacy Leaks</strong>
              <p className="leading-relaxed">
                When you paste internal server responses, authorization headers, or environment variables into remote-hosted tools, you risk exposing confidential system credentials and proprietary schemas to third-party databases.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">Dark Patterns &amp; Clutter</strong>
              <p className="leading-relaxed">
                Aggressive banner overlays, cookie consent walls, paywalls for simple features like file downloads, and account sign-up gates create friction when you simply need a quick, accurate answer.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Privacy & Architecture Guarantee */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <ShieldCheck className="text-primary" size={20} />
            Our Privacy &amp; Architectural Standard
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench guarantees a <strong>client-side execution model for tool inputs</strong>:
          </p>
          <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-5">
            <li>
              <strong>Local Browser Execution:</strong> Text and data entered into our formatting, regex, cron, and YAML tools are processed in your browser and are not uploaded to or stored on our servers.
            </li>
            <li>
              <strong>Tool Input Handling:</strong> Text and data entered into our tools are processed locally in your browser and are not uploaded to or stored on our servers.
            </li>
            <li>
              <strong>Direct HTTP Requests:</strong> When using the <Link to="/api-tester/" className="text-primary hover:underline font-medium">API Tester</Link>, requests are dispatched directly from your browser to your specified target endpoints without any intermediary proxy.
            </li>
            <li>
              <strong>Offline Capable:</strong> Once cached by your browser, our core computation tools run completely offline without an active internet connection.
            </li>
          </ul>
        </section>

        <hr className="border-border" />

        {/* Section 4: Engineering & Verification Methodology */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <Code2 className="text-primary" size={20} />
            How Our Tools Are Built &amp; Tested
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Accuracy and deterministic behavior are critical for developer tooling. Every utility on Quietbench is engineered against formal open standards:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">RFC 8259 JSON Compliance</strong>
              <p className="leading-relaxed">
                The JSON Formatter validates syntax strictly against RFC 8259 specifications, catching invalid single quotes, trailing commas, and unquoted keys.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">ECMA-262 &amp; POSIX Standards</strong>
              <p className="leading-relaxed">
                Regex evaluation follows the ECMA-262 specification, while cron scheduling follows standard POSIX 5-field crontab parsing with step and range resolution.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">W3C WCAG 2.1 Color Math</strong>
              <p className="leading-relaxed">
                The Contrast Checker calculates exact relative luminance and contrast ratios under official W3C WCAG 2.1 formulas for AA and AAA compliance.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">Kubernetes &amp; Compose Manifests</strong>
              <p className="leading-relaxed">
                The .env to YAML converter uses automated heuristic pattern matching to categorize passwords, keys, and tokens into Kubernetes Secrets, and non-sensitive configurations into ConfigMaps.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Hosting & Affiliate Disclosure */}
        <section className="text-xs text-muted-foreground leading-relaxed space-y-3 pt-2">
          <p>
            Quietbench is deployed globally on Cloudflare Pages for ultra-low latency static delivery. For hosting your own web applications and cloud servers, we recommend{' '}
            <a 
              href="https://m.do.co/c/38f9e062d23d" 
              target="_blank" 
              rel="sponsored noopener noreferrer" 
              className="text-primary hover:underline font-semibold"
            >
              DigitalOcean
            </a>
            {' '}— reliable cloud compute trusted by engineers worldwide.
          </p>
          <p className="text-muted-foreground/80">
            <strong>Affiliate Disclosure:</strong> Some outbound links on this website, including the DigitalOcean link above, are affiliate referral links. If you click through and sign up, Quietbench may earn a small referral commission at no additional cost to you. This does not influence how our tools are built or the technical guidance provided in our documentation.
          </p>
        </section>

      </div>
    </div>
  );
}
