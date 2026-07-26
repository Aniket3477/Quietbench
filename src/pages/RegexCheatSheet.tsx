import { Link } from 'react-router-dom';
import { Regex, ArrowRight, Code, Sparkles, Terminal } from 'lucide-react';

export function RegexCheatSheet() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Regex size={16} />
          <span>Regex Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Regex Cheat Sheet: Common Patterns Explained
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          Regular expressions (regex) are incredibly powerful tools for matching, parsing, and validating text input. However, their syntax is notoriously dense and hard to parse at a glance. Having a quick-reference guide for standard search patterns can save developers hours of trial and error. Below is a cheat sheet of the five most common regular expressions used in modern web applications.
        </p>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Pattern 1: Email Validation */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            Email Validation
          </h2>
          <div className="bg-muted p-3.5 rounded-lg border font-mono text-sm break-all text-primary select-all">
            {"/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/"}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-1">
            <strong>What it matches:</strong> Validates the general structure of email addresses. It ensures characters are present before the <code className="bg-muted px-1 rounded">@</code> symbol, followed by a valid domain host, and a top-level domain (TLD) extension that is at least 2 letters long.
          </p>
          <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans mt-1">
            <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">user.name@example.com</code>, <code className="text-green-600 dark:text-green-400 font-mono">hello_world123@quietbench.dev</code></div>
            <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">user@example</code>, <code className="text-destructive font-mono">@domain.com</code></div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Pattern 2: URL Matching */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            URL Matching
          </h2>
          <div className="bg-muted p-3.5 rounded-lg border font-mono text-sm break-all text-primary select-all">
            {"/^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/"}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-1">
            <strong>What it matches:</strong> Matches standard web URLs beginning with either <code className="bg-muted px-1 rounded">http://</code> or <code className="bg-muted px-1 rounded">https://</code>. It supports optional subdomains, paths, parameters, anchors, and queries.
          </p>
          <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans mt-1">
            <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">https://quietbench.dev/regex-tester?q=active</code>, <code className="text-green-600 dark:text-green-400 font-mono">http://www.google.com/</code></div>
            <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">ftp://files.example.com</code>, <code className="text-destructive font-mono">quietbench.dev</code> (no protocol)</div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Pattern 3: US Phone Number */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            US Phone Number
          </h2>
          <div className="bg-muted p-3.5 rounded-lg border font-mono text-sm break-all text-primary select-all">
            {"/^\\(?([0-9]{3})\\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/"}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-1">
            <strong>What it matches:</strong> Validates 10-digit telephone numbers in standard US formats. It handles an optional 3-digit area code enclosed in parentheses, followed by digits separated by dashes, dots, spaces, or nothing at all.
          </p>
          <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans mt-1">
            <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">(555) 123-4567</code>, <code className="text-green-600 dark:text-green-400 font-mono">555-123-4567</code>, <code className="text-green-600 dark:text-green-400 font-mono">5551234567</code></div>
            <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">555-12-34</code>, <code className="text-destructive font-mono">+1-555-123-45678</code></div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Pattern 4: IPv4 Address */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            IPv4 Address
          </h2>
          <div className="bg-muted p-3.5 rounded-lg border font-mono text-sm break-all text-primary select-all">
            {"/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/"}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-1">
            <strong>What it matches:</strong> Matches IP addresses in dotted-decimal format. The expression verifies that all four segments (octets) of the address contain numbers falling strictly within the allowed range of 0 to 255.
          </p>
          <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans mt-1">
            <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">192.168.1.100</code>, <code className="text-green-600 dark:text-green-400 font-mono">127.0.0.1</code></div>
            <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">256.0.0.1</code> (above range), <code className="text-destructive font-mono">192.168.1</code> (incomplete)</div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Pattern 5: Hex Color Code */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Hex Color Code
          </h2>
          <div className="bg-muted p-3.5 rounded-lg border font-mono text-sm break-all text-primary select-all">
            {"/^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/"}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mt-1">
            <strong>What it matches:</strong> Validates HTML/CSS hex color codes. The expression matches an optional leading hash <code className="bg-muted px-1 rounded">#</code> followed by either a 6-digit hex representation (two digits each for red, green, and blue) or a shorthand 3-digit version.
          </p>
          <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans mt-1">
            <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">#3b82f6</code>, <code className="text-green-600 dark:text-green-400 font-mono">#FFF</code>, <code className="text-green-600 dark:text-green-400 font-mono">000</code></div>
            <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">#GGGGGG</code> (invalid letters), <code className="text-destructive font-mono">#FF12</code> (invalid length)</div>
          </div>
        </section>

      </div>

      {/* CTA Section */}
      {/* Cross-link to related regex page */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Getting a syntax error instead?{' '}
            <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-semibold">
              Fix "Invalid Regular Expression"
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Sparkles className="text-primary animate-pulse" size={20} />
            Need to test or write a custom regex pattern?
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Test regular expressions with live highlighting, test suites, and plain-English explanations.
          </p>
        </div>
        <Link 
          to="/regex-tester/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Test your expressions instantly with our free Regex Tester
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
