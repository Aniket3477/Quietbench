import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, HelpCircle, FileCode, CheckCircle2, AlertTriangle, BookOpen, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { getNextExecutions, describeCronExpression } from '../lib/cronUtils';

const PRESETS = [
  { label: 'Every minute', expr: '* * * * *' },
  { label: 'Every 5 minutes', expr: '*/5 * * * *' },
  { label: 'Hourly', expr: '0 * * * *' },
  { label: 'Daily at midnight', expr: '0 0 * * *' },
  { label: 'Every Monday', expr: '0 0 * * 1' },
];

export function CronBuilder() {
  const [expression, setExpression] = useState('0 * * * *');
  const [nextRuns, setNextRuns] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string>('At minute 0 of every hour');
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    try {
      if (hasInteracted) {
        const runs = getNextExecutions(expression, 5);
        const formattedRuns = runs.map(d => {
          const pad = (n: number) => n.toString().padStart(2, '0');
          return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        });
        setNextRuns(formattedRuns);
      }
      setError(null);
      setExplanation(describeCronExpression(expression));
    } catch (err: any) {
      setError(err.message);
      setNextRuns([]);
      setExplanation('');
    }
  }, [expression, hasInteracted]);

  const parts = expression.trim().split(/\s+/);
  const isSixFields = parts.length === 6;

  return (
    <div className="flex flex-col h-full gap-6 max-w-4xl mx-auto">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Clock className="text-primary" />
          Cron Expression Builder
        </h1>
        <p className="text-muted-foreground mt-1">
          Parse, validate, and build cron schedules with instant plain-English explanations.
        </p>
        <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
          <span className="font-semibold text-foreground">Guides:</span>
          <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium">Cron Syntax Explained</Link>
          <span>•</span>
          <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-medium">Every 5 Minutes Cron</Link>
          <span>•</span>
          <Link to="/cron-builder/cron-job-not-running/" className="text-primary hover:underline font-medium">Cron Not Running Fix</Link>
        </div>
      </div>

      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <label className="block text-sm font-medium mb-2">Cron Expression</label>
        <input 
          type="text" 
          value={expression}
          onChange={(e) => {
            setHasInteracted(true);
            setExpression(e.target.value);
          }}
          onFocus={() => setHasInteracted(true)}
          className="w-full h-12 bg-background border rounded-md px-4 font-mono text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        
        {error ? (
          <div className="text-destructive text-sm mt-2 font-mono">
            Error: {error}
          </div>
        ) : (
          <div className="text-green-500 dark:text-green-400 text-sm mt-2 font-medium">
            {explanation}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {PRESETS.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setHasInteracted(true);
                setExpression(p.expr);
              }}
              className="px-3 py-1.5 text-sm bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold text-sm mb-4">Expression Breakdown</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-medium text-muted-foreground">Minute (0 - 59)</span>
              <span className="font-mono bg-muted px-2 py-0.5 rounded">{parts[isSixFields ? 1 : 0] || ''}</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-medium text-muted-foreground">Hour (0 - 23)</span>
              <span className="font-mono bg-muted px-2 py-0.5 rounded">{parts[isSixFields ? 2 : 1] || ''}</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-medium text-muted-foreground">Day of Month (1 - 31)</span>
              <span className="font-mono bg-muted px-2 py-0.5 rounded">{parts[isSixFields ? 3 : 2] || ''}</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-medium text-muted-foreground">Month (1 - 12)</span>
              <span className="font-mono bg-muted px-2 py-0.5 rounded">{parts[isSixFields ? 4 : 3] || ''}</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-medium text-muted-foreground">Day of Week (0 - 7)</span>
              <span className="font-mono bg-muted px-2 py-0.5 rounded">{parts[isSixFields ? 5 : 4] || ''}</span>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold text-sm mb-4">Next 5 Executions</h3>
          {hasInteracted ? (
            nextRuns.length > 0 ? (
              <div className="space-y-2">
                {nextRuns.map((run, i) => (
                  <div key={i} className="bg-background border rounded p-3 text-sm font-mono flex items-center">
                    <span className="w-6 text-muted-foreground">{i + 1}.</span>
                    {run}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">Fix the expression to see upcoming executions.</p>
            )
          ) : (
            <div className="text-xs text-muted-foreground leading-relaxed p-3 border rounded-md bg-muted/20">
              Upcoming execution times are calculated dynamically in your browser relative to your system clock. Click a preset or type an expression above to generate upcoming execution timestamps.
            </div>
          )}
        </div>
      </div>

      {/* ── Substantive Editorial & Reference Section ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border mt-2">
        {/* Section 1: What this tool does */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            What This Cron Builder Does and When You Need It
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Cron expressions configure recurring automated tasks across Linux servers, Kubernetes CronJobs, GitHub Actions workflows, cloud schedulers, and application job queues. However, slight misunderstandings of step operators, day ranges, or zero-indexed weekdays can cause critical jobs to fire at unexpected times or skip execution entirely.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Quietbench Cron Expression Builder parses standard 5-field cron strings in real time. It translates cryptic asterisk patterns into unambiguous English statements, breaks down the schedule across individual time units, verifies syntax constraints, and projects the next 5 execution timestamps directly in your browser.
          </p>
        </div>

        {/* Section 2: How to use it (Numbered Steps) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Layers size={18} className="text-primary shrink-0" />
            How to Build and Test Cron Schedules Step-by-Step
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 list-none p-0 m-0">
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
              <strong className="text-sm font-semibold text-foreground">Input Expression</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Type or paste a 5-field cron string into the <strong>Cron Expression</strong> input box.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
              <strong className="text-sm font-semibold text-foreground">Or Pick a Preset</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Click presets like <strong>Every 5 minutes</strong>, <strong>Hourly</strong>, or <strong>Daily at midnight</strong> for instant baselines.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
              <strong className="text-sm font-semibold text-foreground">Verify Breakdown</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Check the <strong>Expression Breakdown</strong> panel to confirm how Minute, Hour, Day, Month, and Weekday map out.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">4</span>
              <strong className="text-sm font-semibold text-foreground">Review Timestamps</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Check the <strong>Next 5 Executions</strong> panel to verify exact upcoming run times before scheduling your job.
              </p>
            </li>
          </ol>
        </div>

        {/* Section 3: Worked Examples */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Worked Examples Tested in This Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 1: Business Hours Sync
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground">
                <code>*/15 9-17 * * 1-5</code>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Schedule Output:</strong> Runs every 15 minutes past the hour, between 09:00 and 17:59, Monday through Friday. Perfect for syncing inventory or pulling queue metrics during core office hours.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 2: Weekly Maintenance Window
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground">
                <code>0 3 * * 0</code>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Schedule Output:</strong> Runs at 03:00 AM every Sunday morning. Ideal for running database index reindexing, vacuum operations, and cold storage snapshot backups when site traffic is lowest.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 3: Monthly Billing Run
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground">
                <code>30 2 1 * *</code>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Schedule Output:</strong> Runs at 02:30 AM on the 1st calendar day of every month. Standard for generating customer invoices, computing subscription renewals, and archiving monthly log buckets.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Mistakes & Edge Cases */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Common Cron Pitfalls and Edge Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">5-Field vs 6-Field Formats</strong>
              <p className="text-xs leading-relaxed">
                Standard Linux/Unix cron uses exactly 5 fields (minute through weekday). Quartz, Spring, and AWS CloudWatch frequently use 6 or 7 fields by adding seconds or years. Entering a 6-field string here triggers an explicit format error.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Sunday Indexing (0 vs 7)</strong>
              <p className="text-xs leading-relaxed">
                BSD and AT&amp;T Unix implementations introduced differing conventions for Sunday. Standard modern cron implementations — including this tool — accept both <code className="font-mono text-xs bg-muted px-1 rounded">0</code> and <code className="font-mono text-xs bg-muted px-1 rounded">7</code> as valid representations of Sunday.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Uneven Step Division</strong>
              <p className="text-xs leading-relaxed">
                A pattern like <code className="font-mono text-xs bg-muted px-1 rounded">*/7 * * * *</code> does not mean "every 7 minutes forever". It fires at minutes 0, 7, 14, 21, 28, 35, 42, 49, 56 — then resets to minute 0 at the top of the next hour, creating a 4-minute interval between 56 and 00.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Server UTC vs Local Browser Time</strong>
              <p className="text-xs leading-relaxed">
                Most cloud virtual machines and container runtimes operate on UTC. If your local machine is in EST or PST, a job configured for <code className="font-mono text-xs bg-muted px-1 rounded">0 2 * * *</code> will execute at 2:00 AM UTC, not 2:00 AM local time.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: How It Works & Client-Side Privacy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary shrink-0" />
            Client-Side Architecture and Privacy
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench Cron Builder performs all expression parsing, syntactic validation, and date calculations directly in your browser. No cron strings, server details, or schedule intervals are transmitted to any server or stored remotely.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Because calculations run locally, you can safely paste internal infrastructure schedules and sensitive batch job timings without risking operational security leaks.
          </p>
        </div>

        {/* Section 6: Related Tools & In-Depth Guides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <BookOpen size={16} className="text-primary" />
              Related Cron Guides
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Cron Syntax Explained: Every Field in Plain English <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  How to Set Up an "Every 5 Minutes" Cron Expression <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/cron-builder/cron-job-not-running/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Cron Job Not Running: Practical Troubleshooting Guide <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Layers size={16} className="text-primary" />
              Complementary Developer Tools
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/env-to-yaml/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  .env to YAML: Convert Config to Kubernetes CronJob YAML <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Regex Tester: Validate Input Strings and Patterns <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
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
                What format does this cron builder expect?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This tool parses standard POSIX 5-field cron expressions: Minute (0-59), Hour (0-23), Day of Month (1-31), Month (1-12), and Day of Week (0-7). It does not use the optional 6th seconds field found in Quartz or Spring schedulers.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Why do both 0 and 7 represent Sunday?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Different Unix variants historically used either 0 or 7 for Sunday. The POSIX standard and most modern cron implementations accept both numbers to ensure compatibility across older and newer crontab configurations.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                How does the step operator (/) work in cron?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The forward slash specifies step values across a range or wildcard. For example, */5 in the minute field means "every 5 minutes starting from 0" (0, 5, 10, 15...). Similarly, 10-30/10 means every 10 minutes between minute 10 and 30 (10, 20, 30).
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Does this tool account for server timezones?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The execution times shown in the browser are calculated relative to your local computer's clock. Most production servers execute crontabs in UTC. Always verify whether your target hosting environment expects UTC or local wall-clock time.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Are my scheduled expressions transmitted or saved?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All schedule parsing and date projections execute client-side in your browser. The cron expressions you enter are processed locally on your device and are not uploaded to or stored on our servers.
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: Related Tools & In-Depth Guides */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            Related Developer Tools &amp; Cron Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Related Developer Tools</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Regex Tester — Test and validate log parsing patterns
                </Link>
                <Link to="/env-to-yaml/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> .env to YAML — Convert variables for Docker &amp; K8s CronJobs
                </Link>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> JSON Formatter — Format and validate scheduled event payloads
                </Link>
              </div>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Cron &amp; Scheduling Guides</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Schedule Syntax Explained (5-Field POSIX)
                </Link>
                <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> How to Schedule Every 5 Minutes in Cron
                </Link>
                <Link to="/cron-builder/cron-job-not-running/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Job Not Running: 7 Common Fixes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Schema: FAQPage + HowTo */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What format does this cron builder expect?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "This tool parses standard POSIX 5-field cron expressions: Minute (0-59), Hour (0-23), Day of Month (1-31), Month (1-12), and Day of Week (0-7). It does not use the optional 6th seconds field found in Quartz or Spring schedulers."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Why do both 0 and 7 represent Sunday?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Different Unix variants historically used either 0 or 7 for Sunday. The POSIX standard and most modern cron implementations accept both numbers to ensure compatibility across older and newer crontab configurations."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the step operator (/) work in cron?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The forward slash specifies step values across a range or wildcard. For example, */5 in the minute field means 'every 5 minutes starting from 0' (0, 5, 10, 15...). Similarly, 10-30/10 means every 10 minutes between minute 10 and 30 (10, 20, 30)."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does this tool account for server timezones?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The execution times shown in the browser are calculated relative to your local computer's clock. Most production servers execute crontabs in UTC. Always verify whether your target hosting environment expects UTC or local wall-clock time."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Are my scheduled expressions transmitted or saved?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "All schedule parsing and date projections execute client-side in your browser. The cron expressions you enter are processed locally on your device and are not uploaded to or stored on our servers."
                    }
                  }
                ]
              },
              {
                "@type": "HowTo",
                "name": "How to Build and Test Cron Schedules Step-by-Step",
                "description": "Step-by-step instructions to create, validate, and verify 5-field cron schedule expressions with plain-English breakdowns.",
                "step": [
                  {
                    "@type": "HowToStep",
                    "position": 1,
                    "name": "Input Expression",
                    "text": "Type or paste a 5-field cron string into the Cron Expression input box."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 2,
                    "name": "Or Pick a Preset",
                    "text": "Click presets like Every 5 minutes, Hourly, or Daily at midnight for instant baselines."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 3,
                    "name": "Verify Breakdown",
                    "text": "Check the Expression Breakdown panel to confirm how Minute, Hour, Day, Month, and Weekday map out."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 4,
                    "name": "Review Timestamps",
                    "text": "Check the Next 5 Executions panel to verify exact upcoming run times before scheduling your job."
                  }
                ]
              }
            ]
          })
        }}
      />
    </div>
  );
}
