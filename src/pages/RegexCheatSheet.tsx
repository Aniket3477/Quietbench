import { Link } from 'react-router-dom';
import { Regex, ArrowRight, Code, Sparkles, Terminal, AlertTriangle, HelpCircle, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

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
          Regular expressions (regex) are standard pattern-matching tools used across modern software engineering for text validation, string parsing, and data sanitization. However, regex syntax can be terse and challenging to parse without a quick reference. This guide breaks down essential syntax tokens, common production patterns, and pitfalls to avoid when testing regex in your web applications.
        </p>
      </div>

      {/* Main Content Card: Core Building Blocks */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section: Regex Tokens Overview */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <Layers className="text-primary" size={20} />
            Core Regex Tokens &amp; Metacharacters
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Every regular expression is constructed from a combination of literal characters, character classes, quantifiers, and boundary anchors. Here is a breakdown of the foundational building blocks:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="border rounded-lg p-4 bg-muted/20 flex flex-col gap-2">
              <span className="font-sans font-bold text-foreground text-sm">Character Classes &amp; Anchors</span>
              <ul className="space-y-1.5 list-none p-0 text-muted-foreground">
                <li><code className="text-primary bg-muted px-1 rounded">\d</code> — Any digit (equivalent to [0-9])</li>
                <li><code className="text-primary bg-muted px-1 rounded">\D</code> — Any non-digit character</li>
                <li><code className="text-primary bg-muted px-1 rounded">\w</code> — Word character (alphanumeric + underscore)</li>
                <li><code className="text-primary bg-muted px-1 rounded">\W</code> — Any non-word character</li>
                <li><code className="text-primary bg-muted px-1 rounded">\s</code> — Any whitespace (space, tab, newline)</li>
                <li><code className="text-primary bg-muted px-1 rounded">.</code> — Any character except newline</li>
                <li><code className="text-primary bg-muted px-1 rounded">^</code> — Beginning of string (or line in multiline mode)</li>
                <li><code className="text-primary bg-muted px-1 rounded">$</code> — End of string (or line in multiline mode)</li>
                <li><code className="text-primary bg-muted px-1 rounded">\b</code> — Word boundary anchor</li>
              </ul>
            </div>

            <div className="border rounded-lg p-4 bg-muted/20 flex flex-col gap-2">
              <span className="font-sans font-bold text-foreground text-sm">Quantifiers &amp; Lookarounds</span>
              <ul className="space-y-1.5 list-none p-0 text-muted-foreground">
                <li><code className="text-primary bg-muted px-1 rounded">*</code> — Match 0 or more times (greedy)</li>
                <li><code className="text-primary bg-muted px-1 rounded">+</code> — Match 1 or more times (greedy)</li>
                <li><code className="text-primary bg-muted px-1 rounded">?</code> — Match 0 or 1 time</li>
                <li><code className="text-primary bg-muted px-1 rounded">{"{n}"}</code> — Match exactly n times</li>
                <li><code className="text-primary bg-muted px-1 rounded">{"{min,max}"}</code> — Match between min and max times</li>
                <li><code className="text-primary bg-muted px-1 rounded">*? / +?</code> — Lazy quantifiers (match minimum possible)</li>
                <li><code className="text-primary bg-muted px-1 rounded">(?=...)</code> — Positive lookahead assertion</li>
                <li><code className="text-primary bg-muted px-1 rounded">(?!...)</code> — Negative lookahead assertion</li>
                <li><code className="text-primary bg-muted px-1 rounded">(?&lt;=...)</code> — Positive lookbehind assertion</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section: Common Production Patterns */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <CheckCircle2 className="text-primary" size={20} />
            Common Production Regular Expressions
          </h2>

          {/* Pattern 1: Email Validation */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground font-sans">
              <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs">1</span>
              Email Address Validation
            </h3>
            <div className="bg-muted p-3.5 rounded-lg border font-mono text-xs md:text-sm break-all text-primary select-all">
              {"/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/"}
            </div>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              <strong>What it matches:</strong> Validates common email formats. Ensures alphanumeric characters, dots, percent signs, and hyphens precede an <code className="bg-muted px-1 rounded font-mono">@</code> symbol, followed by a domain name and a top-level domain (TLD) of at least 2 characters.
            </p>
            <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans">
              <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">user.name@example.com</code>, <code className="text-green-600 dark:text-green-400 font-mono">dev+tag@quietbench.dev</code></div>
              <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">user@example</code>, <code className="text-destructive font-mono">@domain.com</code></div>
            </div>
          </div>

          {/* Pattern 2: URL Matching */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground font-sans">
              <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs">2</span>
              Web URL Matching (HTTP/HTTPS)
            </h3>
            <div className="bg-muted p-3.5 rounded-lg border font-mono text-xs md:text-sm break-all text-primary select-all">
              {"/^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/"}
            </div>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              <strong>What it matches:</strong> Matches standard web URLs starting with <code className="bg-muted px-1 rounded font-mono">http://</code> or <code className="bg-muted px-1 rounded font-mono">https://</code>, handling optional subdomains (<code className="bg-muted px-1 rounded font-mono">www.</code>), valid domain characters, port numbers, paths, query parameters, and hash anchors.
            </p>
            <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans">
              <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">https://quietbench.dev/regex-tester/</code>, <code className="text-green-600 dark:text-green-400 font-mono">https://api.example.com/v1/users?limit=10</code></div>
              <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">ftp://server.example.com</code>, <code className="text-destructive font-mono">quietbench.dev</code> (missing scheme)</div>
            </div>
          </div>

          {/* Pattern 3: IPv4 Address */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground font-sans">
              <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs">3</span>
              IPv4 Address (0-255 Range Validated)
            </h3>
            <div className="bg-muted p-3.5 rounded-lg border font-mono text-xs md:text-sm break-all text-primary select-all">
              {"/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/"}
            </div>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              <strong>What it matches:</strong> Verifies four octets separated by literal dots. Unlike naive patterns that match any 3 digits, this pattern enforces numerical boundaries (0 through 255) per octet.
            </p>
            <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans">
              <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">192.168.1.1</code>, <code className="text-green-600 dark:text-green-400 font-mono">127.0.0.1</code>, <code className="text-green-600 dark:text-green-400 font-mono">10.0.0.254</code></div>
              <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">256.0.0.1</code> (256 out of range), <code className="text-destructive font-mono">192.168.1</code> (only 3 octets)</div>
            </div>
          </div>

          {/* Pattern 4: Hex Color Code */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground font-sans">
              <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs">4</span>
              Hexadecimal Color Code (3 or 6 Hex Digits)
            </h3>
            <div className="bg-muted p-3.5 rounded-lg border font-mono text-xs md:text-sm break-all text-primary select-all">
              {"/^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/"}
            </div>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              <strong>What it matches:</strong> Matches CSS hex colors with an optional leading <code className="bg-muted px-1 rounded font-mono">#</code> hash symbol, accepting either full 6-digit RGB hex values or 3-digit shorthand values.
            </p>
            <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans">
              <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">#0ea5e9</code>, <code className="text-green-600 dark:text-green-400 font-mono">#FFF</code>, <code className="text-green-600 dark:text-green-400 font-mono">1e293b</code></div>
              <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">#GGGGGG</code> (invalid hex letters), <code className="text-destructive font-mono">#1234</code> (4 digits)</div>
            </div>
          </div>

          {/* Pattern 5: Password Complexity with Lookaheads */}
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-foreground font-sans">
              <span className="flex items-center justify-center bg-primary/10 text-primary w-6 h-6 rounded-full text-xs">5</span>
              Password Complexity (Lookahead Assertions)
            </h3>
            <div className="bg-muted p-3.5 rounded-lg border font-mono text-xs md:text-sm break-all text-primary select-all">
              {"/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$/"}
            </div>
            <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
              <strong>What it matches:</strong> Uses positive lookaheads <code className="bg-muted px-1 rounded font-mono">(?=...)</code> to mandate at least one lowercase letter, one uppercase letter, one digit, and one special symbol, requiring a minimum total length of 8 characters.
            </p>
            <div className="bg-muted/30 border rounded-lg p-3 text-xs flex flex-col gap-1.5 font-sans">
              <div><span className="font-semibold text-foreground">Matches:</span> <code className="text-green-600 dark:text-green-400 font-mono">P@ssw0rd2026!</code>, <code className="text-green-600 dark:text-green-400 font-mono">Q#9xYz7$</code></div>
              <div><span className="font-semibold text-foreground">Fails:</span> <code className="text-destructive font-mono">password123</code> (missing uppercase &amp; special char)</div>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section: Common Pitfalls and Mistakes */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <AlertTriangle className="text-primary" size={20} />
            Common Regex Pitfalls &amp; Mistakes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">1. Catastrophic Backtracking (ReDoS)</strong>
              <p className="leading-relaxed">
                Nesting quantifiers such as <code className="bg-muted px-1 rounded font-mono">(a+)+$</code> cause exponential search branching when matching non-matching text. On web servers or client threads, this can freeze the process entirely. Always test patterns against adversarial input.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">2. Greedy vs. Lazy Matching In HTML/XML</strong>
              <p className="leading-relaxed">
                By default, quantifiers like <code className="bg-muted px-1 rounded font-mono">.*</code> are greedy and match as much as possible. When parsing HTML tags, <code className="bg-muted px-1 rounded font-mono">&lt;p&gt;.*&lt;/p&gt;</code> will match from the first paragraph to the last paragraph on the page. Use lazy matching <code className="bg-muted px-1 rounded font-mono">&lt;p&gt;.*?&lt;/p&gt;</code> instead.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">3. Forgetting to Escape Literal Dots</strong>
              <p className="leading-relaxed">
                In regular expressions, an unescaped dot <code className="bg-muted px-1 rounded font-mono">.</code> matches any character. Writing <code className="bg-muted px-1 rounded font-mono">quietbench.dev</code> accidentally matches <code className="bg-muted px-1 rounded font-mono">quietbenchXdev</code>. Always escape literal dots as <code className="bg-muted px-1 rounded font-mono">quietbench\.dev</code>.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">4. Missing Anchors on Form Validation</strong>
              <p className="leading-relaxed">
                If you validate postal codes with <code className="bg-muted px-1 rounded font-mono">\d{"{5}"}</code> without start and end anchors (<code className="bg-muted px-1 rounded font-mono">^</code> and <code className="bg-muted px-1 rounded font-mono">$</code>), strings like <code className="bg-muted px-1 rounded font-mono">abc12345xyz</code> will pass. Always wrap input validators with <code className="bg-muted px-1 rounded font-mono">^\d{"{5}"}$</code>.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section: Frequently Asked Questions */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <HelpCircle className="text-primary" size={20} />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-4 first:pt-0">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Why is regex validation alone not sufficient for email verification?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                While a regular expression verifies that an email address follows RFC syntax rules, it cannot verify whether the domain has valid MX (Mail Exchange) DNS records or if the mailbox actually exists. True verification requires sending a confirmation email containing a signed token.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                What is catastrophic backtracking and how can I avoid it?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Catastrophic backtracking happens when a regex engine evaluates ambiguous nested repetitions (e.g. <code className="bg-muted px-1 rounded font-mono">(x+x+)+y</code>). When presented with a string of &apos;x&apos;s without a &apos;y&apos;, the engine tests every permutation exponentially ($O(2^n)$). Avoid nesting quantifiers and use atomic grouping or possessive quantifiers where supported.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                What is the difference between greedy and lazy quantifiers?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                A greedy quantifier (<code className="bg-muted px-1 rounded font-mono">*</code>, <code className="bg-muted px-1 rounded font-mono">+</code>) matches as many characters as possible before backtracking. A lazy quantifier (<code className="bg-muted px-1 rounded font-mono">*?</code>, <code className="bg-muted px-1 rounded font-mono">+?</code>) matches as few characters as possible to satisfy the expression.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                When should I use positive lookaheads in regular expressions?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Positive lookaheads <code className="bg-muted px-1 rounded font-mono">(?=...)</code> assert that a condition is met ahead without consuming characters. They are ideal for password complexity checks where multiple independent rules (e.g. uppercase, number, symbol) must be satisfied anywhere in the string.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Are regular expressions processed client-side in Quietbench?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. In Quietbench, regex evaluation and match highlighting are executed entirely inside your browser using JavaScript&apos;s native <code className="bg-muted px-1 rounded font-mono">RegExp</code> engine. Your regular expressions and test strings are processed locally on your device and are not uploaded to our servers.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-link to related regex guide */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Getting a syntax error instead?{' '}
            <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-semibold">
              Fix &quot;Invalid Regular Expression&quot; Syntax Errors
            </Link>
          </span>
        </div>
      </div>

      {/* Related Tools & Guides Section */}
      <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
          <BookOpen size={18} className="text-primary shrink-0" />
          Related Tools &amp; Developer Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm">Related Developer Tools</strong>
            <div className="flex flex-col gap-1.5">
              <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Interactive Regex Tester — Live match highlighting
              </Link>
              <Link to="/cron-builder/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Cron Builder — Schedule visualizer &amp; parser
              </Link>
              <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> JSON Formatter — Validate and format JSON payloads
              </Link>
            </div>
          </div>
          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm">Syntax &amp; Parsing Guides</strong>
            <div className="flex flex-col gap-1.5">
              <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Fixing Invalid Regular Expression Errors
              </Link>
              <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Cron Schedule Syntax Explained
              </Link>
              <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Common JSON Syntax Errors &amp; Fixes
              </Link>
            </div>
          </div>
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
          <span>Open Regex Tester</span>
          <ArrowRight size={16} />
        </Link>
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
                "name": "Why is regex validation alone not sufficient for email verification?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "While a regular expression verifies that an email address follows RFC syntax rules, it cannot verify whether the domain has valid MX (Mail Exchange) DNS records or if the mailbox actually exists. True verification requires sending a confirmation email containing a signed token."
                }
              },
              {
                "@type": "Question",
                "name": "What is catastrophic backtracking and how can I avoid it?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Catastrophic backtracking happens when a regex engine evaluates ambiguous nested repetitions (e.g. (x+x+)+y). When presented with a string of 'x's without a 'y', the engine tests every permutation exponentially ($O(2^n)$). Avoid nesting quantifiers and use atomic grouping or possessive quantifiers where supported."
                }
              },
              {
                "@type": "Question",
                "name": "What is the difference between greedy and lazy quantifiers?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "A greedy quantifier (*, +) matches as many characters as possible before backtracking. A lazy quantifier (*?, +?) matches as few characters as possible to satisfy the expression."
                }
              },
              {
                "@type": "Question",
                "name": "When should I use positive lookaheads in regular expressions?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Positive lookaheads (?=...) assert that a condition is met ahead without consuming characters. They are ideal for password complexity checks where multiple independent rules (e.g. uppercase, number, symbol) must be satisfied anywhere in the string."
                }
              },
              {
                "@type": "Question",
                "name": "Are regular expressions processed client-side in Quietbench?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. In Quietbench, regex evaluation and match highlighting are executed entirely inside your browser using JavaScript's native RegExp engine. Your regular expressions and test strings are processed locally on your device and are not uploaded to our servers."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
