import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Table, HelpCircle, Terminal } from 'lucide-react';

export function CronSyntaxExplained() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Clock size={16} />
          <span>Cron Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Cron Job Schedule Format & Crontab Syntax Explained
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            Cron is a time-based job scheduler in Unix-like operating systems. Developers use it to configure recurring tasks—often called "cron jobs"—such as database backups, system metrics collection, email deliveries, or log rotation.
          </p>
          <p>
            A cron schedule is defined by a short string of fields separated by spaces. While compact, deciphering them at a glance can be challenging. This guide breaks down the standard cron format, the 6-field crontab format, and common syntax rules.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: Understanding Cron Job Syntax */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            Understanding Cron Job Syntax
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The basic cron job syntax consists of a schedule expression followed by the command to execute. In a traditional Unix crontab file, a cron job line looks like this:
          </p>
          <div className="border rounded-lg p-4 bg-muted/10 font-mono text-xs text-foreground/90 border-primary/20 leading-normal">
            <span className="text-muted-foreground"># [cron schedule format] [command to run]</span>
            <div className="mt-1 font-bold text-primary">0 0 * * * /usr/local/bin/backup.sh</div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            The schedule expression tells the system daemon when to trigger the command. In the example above, the schedule <code className="bg-muted px-1 rounded">0 0 * * *</code> executes the backup script daily at midnight.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: The Standard Cron Format (5-Field Schedule) */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            The Standard Cron Format (5-Field Schedule)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The standard cron schedule format consists of exactly five fields separated by spaces. The fields are ordered from the smallest time unit (minute) to the largest (day of week):
          </p>
          
          <div className="bg-muted p-4 rounded-lg font-mono text-xs md:text-sm text-center border overflow-x-auto">
            <div className="flex justify-between min-w-[500px] text-muted-foreground">
              <div>Minute</div>
              <div>Hour</div>
              <div>Day of Month</div>
              <div>Month</div>
              <div>Day of Week</div>
            </div>
            <div className="flex justify-between min-w-[500px] text-primary font-bold text-lg mt-2 border-t pt-2">
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
            </div>
            <div className="flex justify-between min-w-[500px] text-[10px] text-muted-foreground/80 mt-2">
              <div>0 - 59</div>
              <div>0 - 23</div>
              <div>1 - 31</div>
              <div>1 - 12</div>
              <div>0 - 6 (Sun-Sat)</div>
            </div>
          </div>
          
          <p className="text-muted-foreground leading-relaxed mt-2">
            Each field corresponds to a specific unit of time and accepts numbers, wildcards, or operators to control the schedule's frequency.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: The 6-Field Crontab Format */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            The 6-Field Crontab Format (Crontab with 6 Fields)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            While standard crontab configurations use 5 fields, many modern schedulers (such as Spring Framework, Quartz Scheduler, or AWS EventBridge) support or require a <strong>6-field crontab format</strong>. 
          </p>
          <p className="text-muted-foreground leading-relaxed">
            In our Cron Builder's implementation, when a 6-field expression is detected, the additional field is prepended at the beginning to represent <strong>Seconds</strong>. This shifts the minute field to the second position:
          </p>

          <div className="bg-muted p-4 rounded-lg font-mono text-xs md:text-sm text-center border overflow-x-auto">
            <div className="flex justify-between min-w-[600px] text-muted-foreground">
              <div className="text-primary font-semibold">Seconds (1st field)</div>
              <div>Minute</div>
              <div>Hour</div>
              <div>Day of Month</div>
              <div>Month</div>
              <div>Day of Week</div>
            </div>
            <div className="flex justify-between min-w-[600px] text-primary font-bold text-lg mt-2 border-t pt-2">
              <div className="text-primary">*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
              <div>*</div>
            </div>
            <div className="flex justify-between min-w-[600px] text-[10px] text-muted-foreground/80 mt-2">
              <div className="text-primary font-semibold">0 - 59</div>
              <div>0 - 59</div>
              <div>0 - 23</div>
              <div>1 - 31</div>
              <div>1 - 12</div>
              <div>0 - 6 (Sun-Sat)</div>
            </div>
          </div>

          <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10 mt-2">
            <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
              <Terminal size={14} />
              <span>Concrete 6-Field Example</span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <div className="font-mono text-sm font-bold text-primary">0 30 9 * * 1</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This schedule runs at exactly <strong>09:30:00 AM on Monday</strong> every week:
              </p>
              <ul className="text-xs font-mono text-muted-foreground list-disc pl-4 space-y-1">
                <li><span className="text-foreground font-semibold">0</span>: At second 0</li>
                <li><span className="text-foreground font-semibold">30</span>: At minute 30</li>
                <li><span className="text-foreground font-semibold">9</span>: At hour 9 (9 AM)</li>
                <li><span className="text-foreground font-semibold">*</span>: Any day of the month</li>
                <li><span className="text-foreground font-semibold">*</span>: Any month</li>
                <li><span className="text-foreground font-semibold">1</span>: On Monday</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: The Cron Table Format (Crontab Structure) */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            The Cron Table Format
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The crontab syntax allows for complex time mappings using wildcards, ranges, steps, and lists. The table below represents the detailed structure of a cron table format:
          </p>

          <div className="border rounded-lg overflow-hidden bg-card">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="p-3 font-semibold text-foreground w-1/4">Field Name</th>
                  <th className="p-3 font-semibold text-foreground w-1/4">Allowed Values</th>
                  <th className="p-3 font-semibold text-foreground">Special Characters / Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y font-sans">
                <tr>
                  <td className="p-3 font-mono font-semibold text-foreground">Minute</td>
                  <td className="p-3 text-muted-foreground">0 - 59</td>
                  <td className="p-3 text-muted-foreground">*, - , / ,</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-foreground">Hour</td>
                  <td className="p-3 text-muted-foreground">0 - 23</td>
                  <td className="p-3 text-muted-foreground">*, - , / , (24-hour format)</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-foreground">Day of Month</td>
                  <td className="p-3 text-muted-foreground">1 - 31</td>
                  <td className="p-3 text-muted-foreground">*, - , / ,</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-foreground">Month</td>
                  <td className="p-3 text-muted-foreground">1 - 12 (or JAN-DEC)</td>
                  <td className="p-3 text-muted-foreground">*, - , / ,</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono font-semibold text-foreground">Day of Week</td>
                  <td className="p-3 text-muted-foreground">0 - 7 (0 or 7 is Sunday, or SUN-SAT)</td>
                  <td className="p-3 text-muted-foreground">*, - , / ,</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="font-semibold text-sm text-foreground mt-2">Special Operator Explanations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 bg-muted/20">
              <h4 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">*</span>
                Asterisk (Wildcard)
              </h4>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Represents "all values" for a field. Putting <code className="font-mono bg-muted px-1 rounded text-[11px]">*</code> in the hour field means execution will occur every hour.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h4 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">,</span>
                Comma (Value Lists)
              </h4>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Separates multiple values. An expression using <code className="font-mono bg-muted px-1 rounded text-[11px]">1,15</code> in the day-of-month field runs on the 1st and 15th.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h4 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">-</span>
                Hyphen (Ranges)
              </h4>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Specifies a closed range of values. A range of <code className="font-mono bg-muted px-1 rounded text-[11px]">1-5</code> in the day-of-week field means running Monday through Friday.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/20">
              <h4 className="font-semibold font-mono text-sm text-foreground flex items-center gap-1.5">
                <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold font-mono">/</span>
                Slash (Steps)
              </h4>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Defines increments or step intervals. Writing <code className="font-mono bg-muted px-1 rounded text-[11px]">*/15</code> in the minute field triggers execution every 15 minutes.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Worked Examples of Cron Job Schedule Formats */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Worked Examples of Cron Job Schedule Formats
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Understanding cron expressions becomes much easier with practice. Here are three common, real-world examples of standard cron schedule formats explained in detail.
          </p>

          <div className="flex flex-col gap-6 mt-2">
            {/* Example 1 */}
            <div className="border border-border rounded-lg overflow-hidden bg-card">
              <div className="bg-muted px-4 py-2 border-b flex justify-between items-center">
                <span className="font-mono font-bold text-primary text-sm">0 0 * * *</span>
                <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">Daily at Midnight</span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="text-sm text-foreground font-semibold">"Run every day at midnight (00:00)"</p>
                <p className="text-xs text-muted-foreground">
                  This expression is commonly used for daily database cleanups, backup scripts, and log rotations.
                </p>
                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px] mt-2 border-t pt-2">
                  <div>
                    <div className="text-foreground font-bold">0</div>
                    <div className="text-muted-foreground">Minute</div>
                  </div>
                  <div>
                    <div className="text-foreground font-bold">0</div>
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

            {/* Example 2 */}
            <div className="border border-border rounded-lg overflow-hidden bg-card">
              <div className="bg-muted px-4 py-2 border-b flex justify-between items-center">
                <span className="font-mono font-bold text-primary text-sm">0 9 * * 1</span>
                <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">Weekly on Mondays</span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="text-sm text-foreground font-semibold">"Run every Monday at 9:00 AM"</p>
                <p className="text-xs text-muted-foreground">
                  Perfect for weekly reporting, status emails, or initiating weekly queue workers.
                </p>
                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px] mt-2 border-t pt-2">
                  <div>
                    <div className="text-foreground font-bold">0</div>
                    <div className="text-muted-foreground">Minute</div>
                  </div>
                  <div>
                    <div className="text-foreground font-bold">9</div>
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
                    <div className="text-foreground font-bold">1</div>
                    <div className="text-muted-foreground">Mon (DOW)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Example 3 */}
            <div className="border border-border rounded-lg overflow-hidden bg-card">
              <div className="bg-muted px-4 py-2 border-b flex justify-between items-center">
                <span className="font-mono font-bold text-primary text-sm">*/15 14 * * 1-5</span>
                <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">Weekday Afternoon Intervals</span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <p className="text-sm text-foreground font-semibold">"Run every 15 minutes, between 02:00 PM and 02:59 PM, Monday through Friday"</p>
                <p className="text-xs text-muted-foreground">
                  Demonstrates step increments (<code className="font-mono bg-muted px-1 rounded text-[11px]">*/15</code>), exact hour matches (<code className="font-mono bg-muted px-1 rounded text-[11px]">14</code>), and weekday ranges (<code className="font-mono bg-muted px-1 rounded text-[11px]">1-5</code>).
                </p>
                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px] mt-2 border-t pt-2">
                  <div>
                    <div className="text-foreground font-bold">*/15</div>
                    <div className="text-muted-foreground">Every 15m</div>
                  </div>
                  <div>
                    <div className="text-foreground font-bold">14</div>
                    <div className="text-muted-foreground">Hour 14 (2 PM)</div>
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
                    <div className="text-foreground font-bold">1-5</div>
                    <div className="text-muted-foreground">Mon-Fri (DOW)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-link to related cron page */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Just need the "every 5 minutes" answer?{' '}
            <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-semibold">
              Cron Expression for Every 5 Minutes
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Clock className="text-primary" size={20} />
            Need to build or translate a custom cron schedule?
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Build cron schedule expressions visually, decode custom rules, and review the next five run-times in real-time.
          </p>
        </div>
        <Link 
          to="/cron-builder/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Use our free Cron Builder to construct schedules visually
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
