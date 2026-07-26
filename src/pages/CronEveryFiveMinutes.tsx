import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Copy } from 'lucide-react';

export function CronEveryFiveMinutes() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Clock size={16} />
          <span>Cron Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Cron Expression for Every 5 Minutes (and Every N Minutes)
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          <p>
            The short answer: <code className="bg-muted px-1.5 py-0.5 rounded text-base font-mono text-foreground">*/5 * * * *</code>{' '}
            runs a job every 5 minutes, every hour, every day. The rest of this page covers why that syntax works,
            how to adapt it to other intervals, and the two mistakes that trip people up most often.
          </p>
        </div>

        {/* Big answer card */}
        <div className="mt-5 border rounded-lg overflow-hidden bg-card shadow-sm">
          <div className="bg-primary/10 px-4 py-2 border-b flex items-center justify-between">
            <span className="text-sm font-semibold text-primary">Every 5 minutes</span>
            <button
              onClick={() => navigator.clipboard?.writeText('*/5 * * * *')}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
              aria-label="Copy expression"
            >
              <Copy size={12} />
              Copy
            </button>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <span className="font-mono font-bold text-2xl text-foreground tracking-wide">*/5 * * * *</span>
            <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px] border-t pt-3">
              <div>
                <div className="text-primary font-bold">*/5</div>
                <div className="text-muted-foreground">Minute (every 5th)</div>
              </div>
              <div>
                <div className="text-foreground font-bold">*</div>
                <div className="text-muted-foreground">Hour</div>
              </div>
              <div>
                <div className="text-foreground font-bold">*</div>
                <div className="text-muted-foreground">Day (DOM)</div>
              </div>
              <div>
                <div className="text-foreground font-bold">*</div>
                <div className="text-muted-foreground">Month</div>
              </div>
              <div>
                <div className="text-foreground font-bold">*</div>
                <div className="text-muted-foreground">Day (DOW)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: How the syntax works */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            How the step syntax works
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A cron expression has five fields: minute, hour, day-of-month, month, and day-of-week. A bare{' '}
            <code className="bg-muted px-1 rounded text-xs font-mono">*</code> in a field means "every value" —
            so <code className="bg-muted px-1 rounded text-xs font-mono">*</code> in the minute field alone would
            mean every single minute.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The <code className="bg-muted px-1 rounded text-xs font-mono">/5</code> is a{' '}
            <strong className="text-foreground">step value</strong>. It tells the scheduler to take every 5th
            value starting from the field's minimum, rather than every single one. In the minute field, valid
            values run 0–59, so <code className="bg-muted px-1 rounded text-xs font-mono">*/5</code> selects 0, 5,
            10, 15 ... all the way to 55 — twelve runs per hour, evenly spaced.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: Other common intervals */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Other common intervals
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The same step pattern works for any interval that divides evenly into 60. Swap the number after the
            slash:
          </p>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Interval</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Expression</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Runs per hour</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every minute</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">* * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">60</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every 2 minutes</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">*/2 * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">30</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every 5 minutes</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">*/5 * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">12</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every 10 minutes</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">*/10 * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">6</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every 15 minutes</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">*/15 * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">4</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground">Every 30 minutes</td>
                  <td className="px-4 py-2.5"><code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">*/30 * * * *</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">2</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Avoid step values that don't divide 60 evenly, like <code className="bg-muted px-1 rounded text-xs font-mono">*/7</code>.
            It technically works, but the run times drift instead of landing on clean clock boundaries (0, 7, 14,
            21... 56, then wraps oddly at the top of the next hour) — confusing for anyone reading logs later.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: Two common mistakes */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Two mistakes that trip people up
          </h2>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">a. Confusing "every 5 minutes" with "at 5 minutes past the hour"</h3>
            <p className="text-muted-foreground leading-relaxed">
              <code className="bg-muted px-1 rounded text-xs font-mono">5 * * * *</code> (no slash) means run once,
              at minute 5 of every hour — a completely different schedule from{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">*/5 * * * *</code>, which runs twelve
              times an hour. The slash is what turns a single fixed value into a repeating step.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">b. Combining a step with a specific hour incorrectly</h3>
            <p className="text-muted-foreground leading-relaxed">
              To run every 5 minutes but only during business hours, the step goes in the minute field and a range
              goes in the hour field: <code className="bg-muted px-1 rounded text-xs font-mono">*/5 9-17 * * *</code>.
              A common mistake is writing <code className="bg-muted px-1 rounded text-xs font-mono">*/5 */9-17 * * *</code>{' '}
              or similar — mixing a step syntax into a field that just needs a plain range.
            </p>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: How to verify */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            How to verify before deploying
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Paste any expression into our{' '}
            <Link to="/cron-builder/" className="text-primary hover:underline font-semibold">Cron Builder</Link>{' '}
            to see a plain-English description and the next five actual run times calculated from right now. It's
            the fastest way to catch a mistake before it ends up in a crontab or a CI schedule file.
          </p>
        </section>

      </div>

      {/* Cross-link */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Need the full field-by-field breakdown?{' '}
            <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-semibold">
              Cron Syntax Explained
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Clock className="text-primary" size={20} />
            See exactly when your schedule will run.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Build cron schedules visually and preview the next five run-times, right in your browser.
          </p>
        </div>
        <Link
          to="/cron-builder/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open the free Cron Builder
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
