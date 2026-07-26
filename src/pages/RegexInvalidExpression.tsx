import { Link } from 'react-router-dom';
import { Regex, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';

export function RegexInvalidExpression() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Regex size={16} />
          <span>Regex Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          "Invalid Regular Expression": Common Causes and How to Fix Each One
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            A regular expression engine parses your pattern as its own tiny language, with its own grammar for
            brackets, quantifiers, and escape sequences. When that grammar is violated, the engine throws before
            your code ever runs a match — usually with a message that names the syntax problem but not the
            character that caused it.
          </p>
          <p>
            This error is especially common when patterns are built dynamically (concatenated from user input or
            variables) or copied between languages that don't share identical regex dialects. Below are the four
            causes that account for the vast majority of "invalid regular expression" errors, with a fix for each.
          </p>
        </div>

        {/* Quick before/after examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
            <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
              <XCircle size={14} />
              <span>Invalid — unescaped special character</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`/price: $5.00 (usd)/`}
            </pre>
          </div>
          <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
            <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
              <CheckCircle2 size={14} />
              <span>Valid — parentheses and dot escaped</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`/price: \\$5\\.00 \\(usd\\)/`}
            </pre>
          </div>
          <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
            <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
              <XCircle size={14} />
              <span>Invalid — unbalanced group</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`/(foo|bar/`}
            </pre>
          </div>
          <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
            <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
              <CheckCircle2 size={14} />
              <span>Valid — closing parenthesis added</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`/(foo|bar)/`}
            </pre>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: What error message will I see? */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            What error message will I see?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The wording differs by language, but all of them are telling you the same thing: the pattern string
            you passed in isn't valid regex syntax for that engine.
          </p>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Environment</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Error message</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">JavaScript</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      SyntaxError: Invalid regular expression: /.../: Unterminated group
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Python (re module)</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      re.error: missing ), unterminated subpattern at position N
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Java</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      java.util.regex.PatternSyntaxException: Unclosed group
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">.NET / C#</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      System.Text.RegularExpressions.RegexParseException: Not enough )'s
                    </code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Notice that every engine names the <em>structural</em> problem (an unterminated group, a missing
            bracket) rather than pointing at a single bad character. That's because regex parsers read
            left-to-right and only realize something's wrong once they reach the end of the string still expecting
            a closing token.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: The four most common causes */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            The four most common causes
          </h2>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">a. Unescaped special characters</h3>
            <p className="text-muted-foreground leading-relaxed">
              Twelve characters carry special meaning in regex: <code className="bg-muted px-1 rounded text-xs font-mono">. * + ? ( ) [ ] {"{"} {"}"} | ^ $ \</code>.
              If you want to match one of them <em>literally</em> — a dollar sign in a price, a dot in a domain
              name — it must be escaped with a backslash. This is by far the most frequent cause, especially when
              a pattern is built from user-supplied text that happens to contain one of these characters.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">b. Unbalanced groups or brackets</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every opening <code className="bg-muted px-1 rounded text-xs font-mono">(</code> needs a matching{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">)</code>, and every{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">[</code> needs a matching{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">]</code>. This is easy to lose track of in
              long patterns with several nested groups, particularly when alternation
              (<code className="bg-muted px-1 rounded text-xs font-mono">|</code>) is involved.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">c. A quantifier with nothing to repeat</h3>
            <p className="text-muted-foreground leading-relaxed">
              Quantifiers (<code className="bg-muted px-1 rounded text-xs font-mono">* + ? {"{n,m}"}</code>) must
              follow a character, group, or character class. A pattern like{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">*abc</code> or a doubled-up quantifier like{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">a++</code> (outside of engines that support
              possessive quantifiers) has nothing valid for the quantifier to attach to.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">d. An invalid or duplicate flag</h3>
            <p className="text-muted-foreground leading-relaxed">
              This one is specific to JavaScript's <code className="bg-muted px-1 rounded text-xs font-mono">RegExp</code>{' '}
              constructor and literal syntax: passing a flag the engine doesn't recognize, or passing the same flag
              twice (e.g. <code className="bg-muted px-1 rounded text-xs font-mono">/foo/gg</code>), throws{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">SyntaxError: Invalid flags</code> or{' '}
              <code className="bg-muted px-1 rounded text-xs font-mono">Invalid regular expression flags</code>{' '}
              rather than a group/bracket error.
            </p>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Fix examples */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Fixes for each cause
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — unescaped brackets</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`// Matching literal [tag] text
const re = /[tag]/;
// This matches a SINGLE
// character: t, a, or g`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — brackets escaped</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`const re = /\\[tag\\]/;
// Matches the literal
// text "[tag]"`}
              </pre>
            </div>
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — pattern built from raw input</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`// userInput = "3.5 (kg)"
const re = new RegExp(userInput);
// Throws: Invalid regular
// expression`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — escape before compiling</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`function escapeRegex(s) {
  return s.replace(
    /[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'
  );
}
const re = new RegExp(escapeRegex(userInput));`}
              </pre>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            That last pattern is worth keeping on hand: any time you're building a{' '}
            <code className="bg-muted px-1 rounded text-xs font-mono">RegExp</code> from a variable rather than a
            literal, escape the twelve special characters first — otherwise any special character in the input
            (a stray parenthesis, a plus sign in a phone number) can throw at runtime.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 4: How to find and fix it */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            How to find and fix it
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Paste your pattern into our{' '}
            <Link to="/regex-tester/" className="text-primary hover:underline font-semibold">Regex Tester</Link>{' '}
            — it validates as you type, so you'll see immediately whether the expression compiles, plus a
            plain-English breakdown of what each token does. That makes it much faster to spot an unescaped
            character or a missing bracket than reading the raw pattern character by character.
          </p>
        </section>

      </div>

      {/* Cross-links to related regex pages */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Need a working pattern instead?{' '}
            <Link to="/regex-tester/cheat-sheet/" className="text-primary hover:underline font-semibold">
              Regex Cheat Sheet
            </Link>
            {' '}has ready-to-use patterns for email, URL, phone, IP, and hex color.
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Regex className="text-primary" size={20} />
            Test your pattern and catch syntax errors instantly.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Live validation, match highlighting, and a plain-English explanation — right in your browser.
          </p>
        </div>
        <Link
          to="/regex-tester/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open the free Regex Tester
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
