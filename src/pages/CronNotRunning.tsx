import { Link } from 'react-router-dom';
import {
  Clock,
  ArrowRight,
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  HelpCircle,
} from 'lucide-react';

export function CronNotRunning() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Visible Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link to="/cron-builder/" className="hover:text-foreground transition-colors">Cron Builder</Link>
        <span>/</span>
        <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">Cron Job Debugging Checklist</span>
      </nav>

      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Clock size={16} />
          <span>Troubleshooting &amp; Operations Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Cron Job Not Running: A Practical Debugging Checklist
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            You configured a schedule in your crontab, tested the command manually in your terminal where it worked without issue, but the scheduled job never appears to execute. This is one of the most common operational headaches in Unix system administration.
          </p>
          <p>
            Cron daemons (such as Vixie cron, cronie, or systemd-cron) run scheduled tasks in an isolated, non-interactive shell environment with minimal variables, a restricted <code className="bg-muted px-1 rounded">PATH</code>, and no interactive terminal attached. When a job fails under cron, it fails silently unless errors are explicitly captured. This guide provides a systematic, step-by-step checklist to diagnose and resolve why your cron job is not running.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: The #1 Cause: PATH and Environment Differences */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            PATH and Environment Differences
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            When you log into an interactive shell session via SSH, your shell sources configuration files such as <code className="bg-muted px-1 rounded text-xs font-mono">~/.bashrc</code>, <code className="bg-muted px-1 rounded text-xs font-mono">~/.bash_profile</code>, or <code className="bg-muted px-1 rounded text-xs font-mono">/etc/profile</code>. These scripts populate your <code className="bg-muted px-1 rounded text-xs font-mono">PATH</code> with directories like <code className="bg-muted px-1 rounded text-xs font-mono">/usr/local/bin</code>, Node version managers (NVM), or Python virtual environments.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Cron, by contrast, launches jobs in a non-interactive, non-login subshell (typically <code className="bg-muted px-1 rounded text-xs font-mono">/bin/sh</code>) with an extremely stripped-down environment. On most Linux distributions (Ubuntu, Debian, CentOS, RHEL), cron's default <code className="bg-muted px-1 rounded text-xs font-mono">PATH</code> is merely:
          </p>
          <div className="bg-muted p-3 rounded font-mono text-xs text-foreground">
            PATH=/usr/bin:/bin
          </div>
          <p className="text-muted-foreground leading-relaxed text-sm">
            If your script relies on commands installed in <code className="bg-muted px-1 rounded text-xs font-mono">/usr/local/bin</code> (such as <code className="bg-muted px-1 rounded text-xs font-mono">docker</code>, <code className="bg-muted px-1 rounded text-xs font-mono">aws</code>, <code className="bg-muted px-1 rounded text-xs font-mono">node</code>, or custom scripts), cron will fail immediately with <code className="bg-muted px-1 rounded text-xs font-mono">command not found</code>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
            <div className="border border-destructive/20 rounded-lg p-3.5 bg-destructive/5 dark:bg-destructive/10">
              <div className="text-destructive font-semibold text-xs flex items-center gap-1.5 mb-2">
                <XCircle size={14} />
                <span>Wrong — relies on user session PATH</span>
              </div>
              <pre className="text-xs font-mono text-destructive dark:text-red-400 overflow-x-auto">
{`0 3 * * * python3 /var/www/script.py`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg p-3.5 bg-green-500/5 dark:bg-green-500/10">
              <div className="text-green-600 dark:text-green-400 font-semibold text-xs flex items-center gap-1.5 mb-2">
                <CheckCircle2 size={14} />
                <span>Correct — specify absolute binary path</span>
              </div>
              <pre className="text-xs font-mono text-green-600 dark:text-green-400 overflow-x-auto">
{`0 3 * * * /usr/bin/python3 /var/www/script.py`}
              </pre>
            </div>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Alternatively, you can define the complete <code className="bg-muted px-1 rounded font-mono">PATH</code> directly at the top of your crontab file:
          </p>
          <div className="bg-background border rounded p-3 font-mono text-xs text-foreground">
            PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin<br />
            0 3 * * * python3 /var/www/script.py
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: Relative Paths and Working Directory */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Relative Paths and Working Directory
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            When cron spawns a job, the current working directory defaults to the user's home directory (<code className="bg-muted px-1 rounded text-xs font-mono">$HOME</code> or <code className="bg-muted px-1 rounded text-xs font-mono">/root</code>), <em>not</em> the directory where your project files live.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            If your script attempts to open relative files (e.g., <code className="bg-muted px-1 rounded text-xs font-mono">open('data.csv')</code> or <code className="bg-muted px-1 rounded text-xs font-mono">require('./config.json')</code>), the process will crash with a missing file error. Always either change directory explicitly in the cron command or use absolute paths throughout your script:
          </p>
          <div className="bg-background border rounded p-3 font-mono text-xs text-foreground">
            0 2 * * * cd /var/www/my-app &amp;&amp; /usr/bin/node worker.js
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Timezone and UTC Discrepancies */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Timezone &amp; UTC Discrepancies
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Most cloud servers (AWS EC2, DigitalOcean, Hetzner, Google Cloud Compute) default their system clock to <strong>UTC (Coordinated Universal Time)</strong>. If you configure a cron job to run at <code className="bg-muted px-1 rounded text-xs font-mono">0 9 * * *</code> expecting it to fire at 9:00 AM local time (e.g., Eastern Standard Time UTC-5), the job will actually execute at 9:00 AM UTC (4:00 AM EST).
          </p>
          <p className="text-muted-foreground leading-relaxed text-sm">
            Check your server's current system time and active timezone using:
          </p>
          <div className="bg-background border rounded p-2.5 font-mono text-xs text-foreground">
            timedatectl
            <span className="block text-muted-foreground mt-1"># Look for "Time zone: Etc/UTC" or your regional zone</span>
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            In modern Vixie cron and cronie implementations, you can declare the target timezone inside your crontab using the <code className="bg-muted px-1 rounded font-mono">CRON_TZ</code> variable:
          </p>
          <div className="bg-background border rounded p-3 font-mono text-xs text-foreground">
            CRON_TZ=America/New_York<br />
            0 9 * * * /usr/local/bin/send_daily_report.sh
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: The % Character Crontab Escape Rule */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            The % (Percent Sign) Crontab Escape Rule
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In standard crontab syntax, the percent sign (<code className="bg-muted px-1 rounded font-mono">%</code>) has a special built-in meaning: unless escaped with a backslash (<code className="bg-muted px-1 rounded font-mono">\%</code>), the first percent sign is translated into a newline character, and all subsequent data after the percent sign is piped to the command's standard input (stdin).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-destructive/20 rounded-lg p-3.5 bg-destructive/5 dark:bg-destructive/10">
              <div className="text-destructive font-semibold text-xs flex items-center gap-1.5 mb-2">
                <XCircle size={14} />
                <span>Fails — % interpreted as newline</span>
              </div>
              <pre className="text-xs font-mono text-destructive dark:text-red-400 overflow-x-auto">
{`0 0 * * * tar -czf backup-$(date +%Y-%m-%d).tar.gz /data`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg p-3.5 bg-green-500/5 dark:bg-green-500/10">
              <div className="text-green-600 dark:text-green-400 font-semibold text-xs flex items-center gap-1.5 mb-2">
                <CheckCircle2 size={14} />
                <span>Works — % characters escaped</span>
              </div>
              <pre className="text-xs font-mono text-green-600 dark:text-green-400 overflow-x-auto">
{`0 0 * * * tar -czf backup-$(date +\\%Y-\\%m-\\%d).tar.gz /data`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Missing Trailing Newline */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Missing Trailing Newline in Crontab
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In standard Vixie cron, crontab files require a trailing newline character (<code className="bg-muted px-1 rounded font-mono">\n</code>) after the final line. If a crontab ends immediately after the last command without a concluding blank line, many cron parser versions will silently ignore that final line completely.
          </p>
          <div className="border border-amber-500/20 rounded-lg p-4 bg-amber-500/5 text-sm text-muted-foreground flex gap-2.5 leading-relaxed">
            <AlertTriangle className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" size={18} />
            <div>
              <strong>Always leave a blank line at the bottom:</strong> When editing your crontab with <code className="bg-muted px-1 rounded font-mono">crontab -e</code>, ensure you press <kbd className="bg-muted px-1.5 py-0.5 rounded border text-xs">Enter</kbd> on the last line so there is a final empty row before saving.
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 6: Redirecting Output & Checking Logs */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">6</span>
            Redirecting Output &amp; Inspecting System Logs
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            By default, cron captures standard output (stdout) and standard error (stderr) and attempts to send it via local email to the user account using the local mail transfer agent (MTA, e.g., sendmail or postfix). On modern Linux servers without a configured local MTA, these error messages are discarded.
          </p>
          <p className="text-muted-foreground leading-relaxed text-sm">
            Redirect both stdout and stderr to a log file to immediately see error messages:
          </p>
          <div className="bg-background border rounded p-3 font-mono text-xs text-foreground">
            0 * * * * /usr/bin/python3 /app/sync.py &gt;&gt; /var/log/my-sync.log 2&gt;&amp;1
          </div>

          <p className="text-muted-foreground leading-relaxed text-sm mt-2">
            To verify whether the cron daemon is even firing your task, check your distribution's system logs:
          </p>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="text-left px-4 py-2 font-semibold text-foreground">Distribution</th>
                  <th className="text-left px-4 py-2 font-semibold text-foreground">Log Inspection Command</th>
                </tr>
              </thead>
              <tbody className="divide-y text-xs font-mono">
                <tr>
                  <td className="px-4 py-2 font-sans font-medium text-foreground">Ubuntu / Debian</td>
                  <td className="px-4 py-2 text-muted-foreground">grep CRON /var/log/syslog</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans font-medium text-foreground">RHEL / CentOS / Rocky</td>
                  <td className="px-4 py-2 text-muted-foreground">tail -f /var/log/cron</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-sans font-medium text-foreground">Systemd Journal</td>
                  <td className="px-4 py-2 text-muted-foreground">journalctl -u cron -f</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 7: The Master Diagnostic Checklist */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">7</span>
            Master Cron Debugging Checklist
          </h2>
          <div className="space-y-3">
            {[
              {
                step: '1. Verify cron daemon is running',
                detail: 'Run systemctl status cron (Debian/Ubuntu) or systemctl status crond (RHEL/CentOS). Ensure active (running).',
              },
              {
                step: '2. Check binary permissions',
                detail: 'Ensure the target script has execute permissions (chmod +x /path/to/script.sh) and is owned by the expected user.',
              },
              {
                step: '3. Use absolute paths everywhere',
                detail: 'Replace python3 with /usr/bin/python3 and relative file paths with absolute paths.',
              },
              {
                step: '4. Escape percent signs',
                detail: 'Ensure all date formatting symbols like %Y-%m-%d are escaped as \\%Y-\\%m-\\%d.',
              },
              {
                step: '5. Verify server timezone',
                detail: 'Confirm whether the system clock matches UTC or your local zone via timedatectl.',
              },
              {
                step: '6. Add output redirection',
                detail: 'Append >> /path/to/log.log 2>&1 to your crontab entry so exceptions are logged.',
              },
              {
                step: '7. Ensure trailing newline',
                detail: 'Verify crontab ends with a blank line after the last schedule definition.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border bg-muted/20 text-xs">
                <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground block text-sm mb-0.5">{item.step}</strong>
                  <span className="text-muted-foreground leading-relaxed">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Cross-links to related guides */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Need syntax reference?{' '}
            <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-semibold">
              Crontab Schedule Syntax Explained
            </Link>
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Every 5 minutes syntax:{' '}
            <Link to="/cron-builder/every-5-minutes/" className="text-primary hover:underline font-semibold">
              Cron Expression for Every N Minutes
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Clock className="text-primary" size={20} />
            Build and validate cron expressions visually
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Test intervals, inspect upcoming execution schedules, and eliminate timing mistakes with our free Cron Builder.
          </p>
        </div>
        <Link
          to="/cron-builder/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open Cron Builder
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
