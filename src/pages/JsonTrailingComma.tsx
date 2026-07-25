import { Link } from 'react-router-dom';
import { FileJson, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';

export function JsonTrailingComma() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <FileJson size={16} />
          <span>JSON Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Trailing Comma in JSON: Why It's Invalid and How to Fix It
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            A comma in JSON serves as a <strong>separator</strong> between values, not a terminator after each one.
            Placing a comma after the final item in an object or array — directly before the closing <code className="bg-muted px-1 rounded">{"}"}</code> or <code className="bg-muted px-1 rounded">{"]"}</code> — violates the grammar defined in <strong>RFC 8259</strong>, the specification that governs JSON.
          </p>
          <p>
            This is the single most common JSON syntax error because JavaScript's visually identical object and array literal syntax <em>does</em> allow trailing commas (since ES5).
            Developers frequently copy a JS object into a <code className="bg-muted px-1 rounded">.json</code> file or paste it into an API request body without realizing the two formats follow different grammars — and every JSON parser in existence will reject it.
          </p>
        </div>

        {/* Quick before/after examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
            <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
              <XCircle size={14} />
              <span>Invalid — trailing comma in object</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`{"name": "Alice", "age": 30,}`}
            </pre>
          </div>
          <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
            <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
              <CheckCircle2 size={14} />
              <span>Valid — no trailing comma</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`{"name": "Alice", "age": 30}`}
            </pre>
          </div>
          <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
            <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
              <XCircle size={14} />
              <span>Invalid — trailing comma in array</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`[1, 2, 3,]`}
            </pre>
          </div>
          <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
            <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
              <CheckCircle2 size={14} />
              <span>Valid — no trailing comma</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`[1, 2, 3]`}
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
            Every JSON parser rejects trailing commas, but the wording of the error message varies dramatically across environments. None of them actually say "trailing comma" — they describe what the parser <em>expected</em> to find instead, which is why this error is often confusing to debug at first.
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
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Node.js / V8 (Chrome)</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      SyntaxError: Unexpected token {"}"} in JSON at position N
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Python (json module)</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Firefox</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      SyntaxError: JSON.parse: unexpected character
                    </code>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">Safari</td>
                  <td className="px-4 py-2.5">
                    <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono text-destructive dark:text-red-400">
                      SyntaxError: JSON Parse error: Unexpected comma at end of array expression
                    </code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Safari is the only environment that directly mentions a comma. In Node/Chrome, you'll see <code className="bg-muted px-1 rounded text-xs font-mono">Unexpected token {"}"}</code> or <code className="bg-muted px-1 rounded text-xs font-mono">Unexpected token {"]"}</code> because the parser hits the closing bracket where it expected another value. Python's <code className="bg-muted px-1 rounded text-xs font-mono">json.loads()</code> reports it as expecting a property name — because after a comma, the parser assumes another key-value pair must follow.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: Why does JavaScript allow this but JSON doesn't? */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Why does JavaScript allow this but JSON doesn't?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            JSON was designed as a <strong>strict, minimal data-interchange format</strong> intended to be parsed identically by every language on every platform. RFC 8259 intentionally kept the grammar as small and unambiguous as possible — no comments, no trailing commas, no unquoted keys — because each extra tolerance creates room for parser disagreements across implementations.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            JavaScript's object and array literal syntax, by contrast, is part of a <em>programming language</em> that's maintained and evolved by TC39. Trailing commas were formally permitted in ES5 (2009) as an editing convenience: they make it easier to reorder lines and produce cleaner Git diffs. That's a reasonable trade-off for hand-edited source code, but it's not safe for a data format that has to be parsed by Python, Go, Java, Rust, C#, and every other language identically.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The practical result: <code className="bg-muted px-1 rounded text-xs font-mono">{"const obj = {a: 1, b: 2,}"}</code> is perfectly valid JavaScript, but the string <code className="bg-muted px-1 rounded text-xs font-mono">{`'{"a": 1, "b": 2,}'`}</code> will fail if you pass it to <code className="bg-muted px-1 rounded text-xs font-mono">JSON.parse()</code> — even in the same JavaScript engine.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: How to find and fix it */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            How to find and fix it
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong>For existing JSON you need to debug:</strong> paste it into our{' '}
            <Link to="/json-formatter/" className="text-primary hover:underline font-semibold">JSON Formatter</Link>{' '}
            tool. The validator will point to the exact line and character position where parsing failed, so you can jump straight to the trailing comma and remove it.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong>For JSON you're generating programmatically:</strong> never build JSON strings via manual string concatenation or template literals — this is the #1 source of trailing commas in production code (e.g. looping over items and appending <code className="bg-muted px-1 rounded text-xs font-mono">{`+ ","`}</code> after each one, then forgetting to trim the last one).
            Always use your language's built-in serializer:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — manual concatenation</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`# Python
items = ["a", "b", "c"]
json_str = "[" + ",".join(
  f'"{i}"' for i in items
) + ",]"  # trailing comma!`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — use the serializer</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`# Python
import json
items = ["a", "b", "c"]
json_str = json.dumps(items)
# '["a", "b", "c"]' — always valid`}
              </pre>
            </div>
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — template literal</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`// JavaScript
const body = \`{
  "user": "\${name}",
  "role": "\${role}",
}\`;  // trailing comma!`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — use JSON.stringify</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`// JavaScript
const body = JSON.stringify({
  user: name,
  role: role,
}); // always valid JSON output`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: What if I actually want trailing commas? */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            What if I actually want trailing commas?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Two well-known JSON supersets <em>do</em> permit trailing commas (and comments):
          </p>
          <ul className="list-disc list-inside text-muted-foreground leading-relaxed space-y-1 ml-1">
            <li>
              <strong>JSON5</strong> — a formal extension of JSON that adds trailing commas, single-quoted strings, comments, and more. Used in some build tools and config files.
            </li>
            <li>
              <strong>JSONC</strong> (JSON with Comments) — the format VS Code uses for <code className="bg-muted px-1 rounded text-xs font-mono">settings.json</code>, <code className="bg-muted px-1 rounded text-xs font-mono">tsconfig.json</code>, and other editor configs. Allows trailing commas and <code className="bg-muted px-1 rounded text-xs font-mono">{"//"}</code> comments.
            </li>
          </ul>
          <div className="border border-amber-500/20 rounded-lg p-4 bg-amber-500/5 text-sm text-muted-foreground flex gap-2.5 leading-relaxed">
            <span className="shrink-0">⚠️</span>
            <div>
              <strong>These are not valid JSON.</strong> Files in JSON5 or JSONC format will be rejected by <code className="bg-muted px-1 rounded text-xs font-mono">JSON.parse()</code>, Python's <code className="bg-muted px-1 rounded text-xs font-mono">json.loads()</code>, and any strict JSON parser. They are designed for configuration files consumed by tooling that explicitly supports them — not for API request/response bodies, data interchange, or any context where you need standard JSON compliance.
            </div>
          </div>
        </section>

      </div>

      {/* Cross-links to related JSON error pages */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            See also:{' '}
            <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-semibold">
              Common JSON Syntax Errors
            </Link>
            {' '}for other frequent mistakes like single quotes and unquoted keys.
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Getting a Python TypeError?{' '}
            <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-semibold">
              Fix "must be str, bytes or bytearray"
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <FileJson className="text-primary" size={20} />
            Paste your JSON and find the trailing comma instantly.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Our formatter highlights the exact line and position where the syntax breaks — fix it in seconds, right in your browser.
          </p>
        </div>
        <Link
          to="/json-formatter/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open the free JSON Formatter
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
