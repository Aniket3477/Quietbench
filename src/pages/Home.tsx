import { Link } from 'react-router-dom';
import { ToolCard } from '../components/ToolCard';
import { Braces, Regex, Clock, Contrast, Globe, FileCode, ShieldCheck, CheckCircle2, BookOpen, Layers, HelpCircle, ArrowRight, AlertTriangle, Cpu, Lock } from 'lucide-react';

const tools = [
  {
    title: 'JSON Formatter',
    description: 'Format, validate, and minify JSON data instantly. Supports tree view for nested objects.',
    icon: Braces,
    path: '/json-formatter/'
  },
  {
    title: 'Regex Tester',
    description: 'Test regular expressions with live highlighting and plain-English explanations.',
    icon: Regex,
    path: '/regex-tester/'
  },
  {
    title: 'Cron Builder',
    description: 'Visually build or parse cron schedule expressions. See the next 5 execution times.',
    icon: Clock,
    path: '/cron-builder/'
  },
  {
    title: 'Contrast Checker',
    description: 'Check WCAG color contrast ratios with live previews and alternative color suggestions.',
    icon: Contrast,
    path: '/contrast-checker/'
  },
  {
    title: 'API Tester',
    description: 'Send HTTP requests directly from your browser to test endpoints and inspect responses.',
    icon: Globe,
    path: '/api-tester/'
  },
  {
    title: '.env to YAML',
    description: 'Convert .env files to Docker Compose environment blocks and Kubernetes ConfigMaps/Secrets, with automatic sensitive-key detection.',
    icon: FileCode,
    path: '/env-to-yaml/'
  }
];

export function Home() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-3">Free Developer Utilities</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Free developer tools, no signup required. Fast, client-side utilities that run instantly in your browser without sending data to a server.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(tool => (
          <ToolCard 
            key={tool.path} 
            title={tool.title}
            description={tool.description}
            icon={tool.icon}
            path={tool.path}
          />
        ))}
      </div>

      {/* ── Substantive Editorial & Reference Section ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border">
        {/* Section 1: Overview and Philosophy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            What Quietbench Is and Why We Built It
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Software engineering workflows are filled with small, repetitive utility tasks: formatting an unwieldy JSON payload, checking a regular expression capture group, constructing a cron schedule, verifying WCAG color contrast, testing an API endpoint, or splitting environment variables into Kubernetes manifests.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Many traditional online developer utilities require intrusive user registrations, lock essential productivity features behind subscriptions, or quietly transmit your proprietary payloads to third-party tracking servers. Quietbench was built on an uncompromising architectural standard: <strong>100% client-side computation</strong>. Every utility in our suite executes locally within your browser sandbox using modern Web APIs. Your configuration strings, internal API tokens, and customer records never leave your local machine.
          </p>
        </div>

        {/* Section 2: How Quietbench Works (Numbered Steps) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Layers size={18} className="text-primary shrink-0" />
            How Our Client-Side Workflow Operates
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 list-none p-0 m-0">
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
              <strong className="text-sm font-semibold text-foreground">Select a Tool</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Choose any developer utility from the directory above or the persistent sidebar navigation.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
              <strong className="text-sm font-semibold text-foreground">Paste or Input Data</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Paste your JSON, regular expressions, cron strings, or color codes directly into the active editor pane.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
              <strong className="text-sm font-semibold text-foreground">Instant Local Compute</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your browser processes computations in real time using native JavaScript APIs without server latency.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">4</span>
              <strong className="text-sm font-semibold text-foreground">Copy Clean Output</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Copy formatted code, validated configurations, or generated YAML manifests straight into your codebase.
              </p>
            </li>
          </ol>
        </div>

        {/* Section 3: Worked Workflow Examples */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Typical Real-World Developer Workflows
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                1. Testing APIs &amp; Inspecting Responses
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Dispatch requests to your microservices via the <Link to="/api-tester/" className="text-primary hover:underline font-medium">API Tester</Link>. Copy raw JSON responses into the <Link to="/json-formatter/" className="text-primary hover:underline font-medium">JSON Formatter</Link> to expand nested object trees, validate schema structures, and minify payloads for production assets.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                2. Containerizing Local Configurations
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Take local <code className="text-xs bg-muted px-1 rounded font-mono">.env</code> files and instantly generate Kubernetes manifests with the <Link to="/env-to-yaml/" className="text-primary hover:underline font-medium">.env to YAML Converter</Link>. The tool automatically isolates passwords and API keys into base64 Secrets while keeping public ports in ConfigMaps.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                3. Automated Scheduling &amp; Validation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Build 5-field cron strings for GitHub Actions or Linux crontabs with the <Link to="/cron-builder/" className="text-primary hover:underline font-medium">Cron Builder</Link>. Verify upcoming runtimes, and use the <Link to="/regex-tester/" className="text-primary hover:underline font-medium">Regex Tester</Link> to build log-parsing filters for scheduled batch jobs.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                4. Accessible Design &amp; Token Harmonization
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ensure design systems meet legal WCAG 2.1 standards using our <Link to="/contrast-checker/" className="text-primary hover:underline font-medium">Contrast Checker</Link>. Evaluate AA and AAA thresholds for light and dark palettes, auto-adjust failing ratios, and export clean color tokens directly to CSS or Tailwind configuration files.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                5. Cross-Origin Troubleshooting &amp; Prototyping
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Isolate complex web application bugs when connecting single-page frontends to external APIs. Use our comprehensive guides to diagnose <Link to="/api-tester/what-is-cors/" className="text-primary hover:underline font-medium">CORS header mismatches</Link> and verify response bodies without leaving your browser environment.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                6. Secure Cloud Infrastructure Deployment
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Convert local environment variables into battle-tested infrastructure manifests. Review our guides on <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-medium">Secret vs. ConfigMap Architecture</Link> and <Link to="/env-to-yaml/docker-compose-env-file-vs-environment/" className="text-primary hover:underline font-medium">Docker Compose Variable Precedence</Link> to prevent deployment misconfigurations.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Developer Mistakes We Help Prevent */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Critical Mistakes Prevented by Local-First Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Leaking Credentials to Remote Servers</strong>
              <p className="text-xs leading-relaxed">
                Pasting internal server logs, customer JSON data, or <code className="font-mono text-xs bg-muted px-1 rounded">.env</code> files into unknown third-party web tools risks exposing API keys and proprietary records. Quietbench runs in your browser sandbox, guaranteeing that data remains confidential.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Failing Accessibility Standards</strong>
              <p className="text-xs leading-relaxed">
                Assuming that brand color schemes are inherently accessible frequently leads to WCAG non-compliance. Our <Link to="/contrast-checker/" className="text-primary hover:underline font-medium">Contrast Checker</Link> verifies exact 4.5:1 ratios for normal text and auto-suggests passing colors before designs reach production.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Deploying Broken Cron Schedules</strong>
              <p className="text-xs leading-relaxed">
                Confusing 0-indexed days of week or deploying uneven step intervals (such as <code className="font-mono text-xs bg-muted px-1 rounded">*/7</code>) can cause production jobs to fire at unexpected hours. Real-time plain-English descriptions confirm execution patterns before scheduling jobs.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Catastrophic Regex Backtracking</strong>
              <p className="text-xs leading-relaxed">
                Unchecked nested quantifiers in regular expressions can freeze backend threads when presented with adversarial input. Testing patterns with live highlights and token explanations ensures expressions perform predictably.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Architecture and Privacy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary shrink-0" />
            Privacy Architecture and Security Model
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench does not operate a database of user submissions. All formatting, regex evaluation, cron parsing, and color calculations occur on your local device. In the API Tester, HTTP requests are dispatched directly from your browser to your specified target endpoints without intermediate proxy servers.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Non-sensitive user preferences (such as light/dark mode and your last 20 API requests) are stored exclusively in your browser&apos;s <code className="font-mono text-xs bg-muted px-1 rounded">localStorage</code> and can be cleared at any time via your browser settings.
          </p>
        </div>

        {/* Section 6: In-Depth Developer Guides */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
              <BookOpen size={18} className="text-primary shrink-0" />
              In-Depth Developer Guides &amp; References
            </h2>
            <Link to="/guides/" className="text-primary hover:underline font-semibold text-xs flex items-center gap-1">
              View All 14 Developer Guides &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-3 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">JSON Guides</strong>
              <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-medium">Common JSON Errors &amp; Fixes</Link>
              <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-medium">Trailing Comma Rules in JSON</Link>
              <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-medium">Fixing &quot;JSON object must be str&quot;</Link>
            </div>
            <div className="p-3 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">Regex &amp; Cron Guides</strong>
              <Link to="/regex-tester/cheat-sheet/" className="text-primary hover:underline font-medium">Regex Syntax Cheat Sheet</Link>
              <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-medium">Fixing Invalid Regex Errors</Link>
              <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium">Cron Syntax Explained</Link>
              <Link to="/cron-builder/cron-job-not-running/" className="text-primary hover:underline font-medium">Cron Job Not Running Fix</Link>
            </div>
            <div className="p-3 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">Design &amp; Networking</strong>
              <Link to="/contrast-checker/aa-vs-aaa/" className="text-primary hover:underline font-medium">WCAG AA vs AAA Contrast</Link>
              <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-medium">Contrast Ratio Formula Math</Link>
              <Link to="/contrast-checker/failed-contrast-fix/" className="text-primary hover:underline font-medium">Fixing Failed Contrast Ratios</Link>
              <Link to="/api-tester/what-is-cors/" className="text-primary hover:underline font-medium">Understanding CORS Errors</Link>
            </div>
            <div className="p-3 border rounded-md bg-muted/20 flex flex-col gap-1">
              <strong className="text-foreground text-sm">DevOps &amp; Config</strong>
              <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-medium">K8s Secret vs ConfigMap</Link>
              <Link to="/env-to-yaml/docker-compose-env-file-vs-environment/" className="text-primary hover:underline font-medium">Docker Compose env_file</Link>
              <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-medium">Every 5 Minutes Cron</Link>
              <Link to="/guides/" className="text-primary hover:underline font-medium">Browse All Guides &rarr;</Link>
            </div>
          </div>
        </div>

        {/* Section 7: Frequently Asked Questions */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-6">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <HelpCircle size={18} className="text-primary shrink-0" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-3 first:pt-0">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Is any of my data sent to Quietbench servers when I use these tools?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. All formatting, calculations, regex matching, and YAML conversions execute entirely in your web browser. We do not operate an ingestion server and your inputs are never transmitted over the internet or saved to our infrastructure.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Do I need to create an account or provide an email address?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No account, login, or registration is required. All utilities are immediately available as soon as you open the site.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                What data does Quietbench store in my browser?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Quietbench stores only two preference keys in your browser&apos;s localStorage: your theme preference (&quot;dark&quot; or &quot;light&quot;) and your last 20 API Tester requests (method and URL only). This data never leaves your device and can be cleared at any time.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Can I use these tools while offline?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Once the page is loaded in your browser, the JSON Formatter, Regex Tester, Cron Builder, Contrast Checker, and .env to YAML converter run locally without needing ongoing network access. The API Tester requires internet access to connect directly to the endpoints you specify.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                How do client-side developer tools differ from cloud-based tools?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Cloud-based tools send your inputs to a remote server for processing and return the output. Client-side tools use your browser&apos;s native JavaScript virtual machine to process inputs locally, eliminating network latency and preventing data exposure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Schema: FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Is any of my data sent to Quietbench servers when I use these tools?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. All formatting, calculations, regex matching, and YAML conversions execute entirely in your web browser. We do not operate an ingestion server and your inputs are never transmitted over the internet or saved to our infrastructure."
                }
              },
              {
                "@type": "Question",
                "name": "Do I need to create an account or provide an email address?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No account, login, or registration is required. All utilities are immediately available as soon as you open the site."
                }
              },
              {
                "@type": "Question",
                "name": "What data does Quietbench store in my browser?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Quietbench stores only two preference keys in your browser's localStorage: your theme preference ('dark' or 'light') and your last 20 API Tester requests (method and URL only). This data never leaves your device and can be cleared at any time."
                }
              },
              {
                "@type": "Question",
                "name": "Can I use these tools while offline?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Once the page is loaded in your browser, the JSON Formatter, Regex Tester, Cron Builder, Contrast Checker, and .env to YAML converter run locally without needing ongoing network access. The API Tester requires internet access to connect directly to the endpoints you specify."
                }
              },
              {
                "@type": "Question",
                "name": "How do client-side developer tools differ from cloud-based tools?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Cloud-based tools send your inputs to a remote server for processing and return the output. Client-side tools use your browser's native JavaScript virtual machine to process inputs locally, eliminating network latency and preventing data exposure."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
