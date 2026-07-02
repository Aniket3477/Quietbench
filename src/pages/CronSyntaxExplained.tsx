import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Table, HelpCircle, Terminal } from 'lucide-react';

export function CronSyntaxExplained() {
  const commonSchedules = [
    { expr: '* * * * *', meaning: 'Every minute' },
    { expr: '0 * * * *', meaning: 'Hourly (at minute 0)' },
    { expr: '0 0 * * *', meaning: 'Daily at midnight (00:00)' },
    { expr: '0 12 * * 1-5', meaning: 'At 12:00 PM, Monday through Friday' },
    { expr: '0 0 1 * *', meaning: 'Monthly on the 1st day of the month at midnight' },
    { expr: '*/15 9-17 * * *', meaning: 'Every 15 minutes, between 09:00 AM and 05:59 PM' },
  ];

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Clock size={16} />
          <span>Cron Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Cron Syntax Explained: Every Field in Plain English
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          Cron is a time-based job scheduler in Unix-like operating systems. Developers use it to automate recurring tasks—often called "cron jobs"—such as database backups, system metrics collection, email deliveries, or log rotation. A cron schedule is defined by a short string of five fields separated by spaces. While compact, deciphering them at a glance can be challenging. This guide breaks down every field and character in plain English.
        </p>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: The 5 Fields */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            The 5 Standard Fields
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Every standard cron expression consists of exactly five fields, ordered from smallest unit of time to largest. Each field is separated by a space:
          </p>
          <div className="bg-muted p-4 rounded-lg font-mono text-xs md:text-sm text-center border overflow-x-auto">
            <div className="flex justify-between min-w-[400px] text-muted-foreground">
              <div>minute</div>
              <div>hour</div>
              <div>day of month</div>
              <div>month</div>
              <div>day of week</div>
            </div>
            <div className="flex justify-between min-w-[400px] text-primary font-bold text-lg mt-2 border-t pt-2">
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
            </div>
            <div className="flex justify-between min-w-[400px] text-[10px] text-muted-foreground/80 mt-2">
              <div>0 - 59</div>
              <div>0 - 23</div>
              <div>1 - 31</div>
              <div>1 - 12</div>
              <div>0 - 6 (Sun-Sat)</div>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed mt-2">
            For instance, a schedule like <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-xs text-foreground font-semibold">30 4 1 * *</code> instructs the scheduler to execute the command at exactly 04:30 AM on the 1st of every month.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: Special Characters */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Special Operators
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            To define complex frequencies and intervals, cron provides several special operators:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 bg-muted/20">
              <h3 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">*</span>
                Asterisk (Wildcard)
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Represents "all values" for a field. Putting <code className="font-mono bg-muted px-1 rounded text-[11px]">*</code> in the hour field means execution will occur every hour.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h3 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">,</span>
                Comma (Value Lists)
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Separates multiple values. An expression using <code className="font-mono bg-muted px-1 rounded text-[11px]">1,15</code> in the day-of-month field runs on the 1st and 15th.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h3 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">-</span>
                Hyphen (Ranges)
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Specifies a closed range of values. A range of <code className="font-mono bg-muted px-1 rounded text-[11px]">1-5</code> in the day-of-week field means running Monday through Friday.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h3 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">/</span>
                Slash (Steps)
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Defines increments or step intervals. Writing <code className="font-mono bg-muted px-1 rounded text-[11px]">*/15</code> in the minute field triggers execution every 15 minutes.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Schedule Table */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Common Cron Examples
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-1">
            Below are six standard cron schedule expressions mapped directly to their plain-English translations:
          </p>
          <div className="border rounded-lg overflow-hidden bg-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="p-3 font-semibold text-foreground w-1/3">Expression</th>
                  <th className="p-3 font-semibold text-foreground">English Translation</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {commonSchedules.map((schedule, idx) => (
                  <tr key={idx} className="hover:bg-muted/10 transition-colors">
                    <td className="p-3 font-mono font-bold text-primary text-xs md:text-sm select-all">{schedule.expr}</td>
                    <td className="p-3 text-muted-foreground">{schedule.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Clock className="text-primary" size={20} />
            Need to build or translate a custom cron schedule?
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Build cron schedules visually, decode custom expressions, and review the next five run-times in real-time.
          </p>
        </div>
        <Link 
          to="/cron-builder" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Use our free Cron Builder to construct schedules visually
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
