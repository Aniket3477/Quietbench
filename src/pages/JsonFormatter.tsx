import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileJson, HelpCircle, AlertTriangle, FileCode, CheckCircle2, BookOpen, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import { JsonTreeView } from '../components/JsonTreeView';

export function JsonFormatter() {
  const [input, setInput] = useState('{\n  "hello": "world",\n  "tools": ["formatter", "regex", "cron"]\n}');
  const [parsed, setParsed] = useState<any>(null);
  const [error, setError] = useState<{ message: string, line?: number } | null>(null);
  
  const [indent, setIndent] = useState<number | string>(2);
  const [minify, setMinify] = useState(false);
  const [viewMode, setViewMode] = useState<'text' | 'tree'>('text');

  // Debounced parsing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!input.trim()) {
        setParsed(null);
        setError(null);
        return;
      }
      try {
        const result = JSON.parse(input);
        setParsed(result);
        setError(null);
      } catch (err: any) {
        setParsed(null);
        let message = err.message;
        let line: number | undefined;
        
        // Extract position to calculate line number
        const match = message.match(/position (\d+)/);
        if (match) {
          const pos = parseInt(match[1], 10);
          const textUntilError = input.substring(0, pos);
          line = (textUntilError.match(/\n/g) || []).length + 1;
        }
        setError({ message, line });
      }
    }, 300); // 300ms debounce
    return () => clearTimeout(timer);
  }, [input]);

  const output = useMemo(() => {
    if (!parsed) return '';
    return JSON.stringify(parsed, null, minify ? 0 : indent);
  }, [parsed, minify, indent]);

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const loadSample = () => {
    setInput(`{
  "name": "Quietbench",
  "version": "1.0.0",
  "private": true,
  "features": {
    "offlineFirst": true,
    "clientSideParsing": true,
    "supportedFormats": ["json", "regex", "cron", "yaml"]
  },
  "contributors": [
    {"name": "Developer", "role": "Maintainer"}
  ]
}`);
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans">JSON Formatter &amp; Validator</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Format, validate, and minify your JSON data in real-time. Completely client-side — your data never leaves your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[550px] min-h-[450px]">
        {/* Left Column: Input */}
        <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm h-full">
          <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/40">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Input JSON</span>
              {error && (
                <span className="text-xs text-destructive font-medium bg-destructive/10 px-2 py-0.5 rounded">
                  Invalid JSON {error.line && `(Line ${error.line})`}
                </span>
              )}
              {!error && parsed && (
                <span className="text-xs text-green-600 dark:text-green-400 font-medium bg-green-500/10 px-2 py-0.5 rounded">
                  Valid JSON
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button 
                onClick={loadSample}
                className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-muted"
              >
                Sample
              </button>
              <button 
                onClick={() => setInput('')}
                className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-muted"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="relative flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your JSON here..."
              className="w-full h-full p-3 font-mono text-xs md:text-sm bg-transparent resize-none border-0 focus:ring-0 focus:outline-none"
              spellCheck={false}
            />
          </div>
          {error && (
            <div className="p-2 border-t bg-destructive/5 text-destructive text-xs font-mono break-all flex-none">
              {error.message}
            </div>
          )}
        </div>

        {/* Right Column: Output */}
        <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm h-full">
          <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/40 gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Output</span>
              {parsed && (
                <div className="flex rounded bg-muted p-0.5 text-[11px]">
                  <button
                    onClick={() => setViewMode('text')}
                    className={`px-2 py-0.5 rounded ${viewMode === 'text' ? 'bg-background shadow-xs font-medium' : 'text-muted-foreground'}`}
                  >
                    Text
                  </button>
                  <button
                    onClick={() => setViewMode('tree')}
                    className={`px-2 py-0.5 rounded ${viewMode === 'tree' ? 'bg-background shadow-xs font-medium' : 'text-muted-foreground'}`}
                  >
                    Tree
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {viewMode === 'text' && (
                <>
                  <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={minify} 
                      onChange={(e) => setMinify(e.target.checked)}
                      className="rounded border-border text-primary focus:ring-primary w-3.5 h-3.5"
                    />
                    Minify
                  </label>
                  {!minify && (
                    <select
                      value={indent}
                      onChange={(e) => setIndent(e.target.value === 'tab' ? '\t' : Number(e.target.value))}
                      className="text-xs bg-background border rounded px-1.5 py-0.5 text-foreground"
                    >
                      <option value="2">2 Spaces</option>
                      <option value="4">4 Spaces</option>
                      <option value="tab">Tab</option>
                    </select>
                  )}
                </>
              )}
              
              <CopyButton text={output} />
              
              <button
                onClick={handleDownload}
                disabled={!output}
                className="p-1.5 hover:bg-muted text-muted-foreground hover:text-foreground rounded transition-colors disabled:opacity-40"
                title="Download JSON"
              >
                <Download size={14} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-muted/10 relative">
            {viewMode === 'tree' && parsed ? (
              <div className="p-3">
                <JsonTreeView data={parsed} />
              </div>
            ) : (
              <textarea
                readOnly
                value={output}
                placeholder="Formatted JSON will appear here..."
                className="w-full h-full p-3 font-mono text-xs md:text-sm bg-transparent resize-none border-0 focus:ring-0 focus:outline-none"
                spellCheck={false}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Substantive Editorial & Technical Content ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border max-w-5xl w-full mx-auto">
        
        {/* Section 1: How It Works */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Layers size={18} className="text-primary shrink-0" />
            How the Quietbench JSON Formatter Works
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Quietbench JSON Formatter executes entirely client-side using modern browser JavaScript engines (V8, JavaScriptCore, SpiderMonkey). Unlike cloud-based formatters that upload your data to remote logging backends, your JSON is processed strictly inside your browser sandbox:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground pt-1">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">1</span>
                Strict Lexical Parsing
              </strong>
              <p className="leading-relaxed">
                Input text is analyzed using the browser&apos;s native <code className="bg-muted px-1 rounded font-mono">JSON.parse()</code> engine according to RFC 8259 specifications. Syntax errors, mismatched delimiters, and invalid characters are trapped instantly with exact line numbers.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">2</span>
                Abstract Syntax Tree
              </strong>
              <p className="leading-relaxed">
                When valid, the payload generates an in-memory object hierarchy. For the interactive Tree View, key-value pairs are recursively mapped into expandable and collapsible UI nodes with distinct data-type indicators.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">3</span>
                Controlled Serialization
              </strong>
              <p className="leading-relaxed">
                Formatted output is produced via <code className="bg-muted px-1 rounded font-mono">JSON.stringify(tree, null, indent)</code>. You can toggle between 2 spaces, 4 spaces, or hard tabs, or strip all whitespace characters for production payload minification.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Real-World Use Cases */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Practical Use Cases for Developers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">1. REST API Response Inspection &amp; Debugging</strong>
              <p className="text-xs leading-relaxed">
                When testing REST endpoints using <code className="bg-muted px-1 rounded font-mono">curl</code> or our built-in API Tester, raw responses often arrive as minified single-line strings. Pasting them here clarifies nested objects, timestamps, and schema definitions.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">2. Configuration File Validation</strong>
              <p className="text-xs leading-relaxed">
                Validate configuration manifests like <code className="bg-muted px-1 rounded font-mono">package.json</code>, <code className="bg-muted px-1 rounded font-mono">tsconfig.json</code>, and AWS IAM policies before committing code to version control, preventing CI/CD build breaks.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">3. Minifying Payloads for Web Performance</strong>
              <p className="text-xs leading-relaxed">
                Eliminate unneeded whitespace, indentation characters, and newlines before sending JSON payloads over HTTP POST requests or saving configuration objects to Redis key-value caches to save bandwidth.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">4. Inspecting Structured Application Logs</strong>
              <p className="text-xs leading-relaxed">
                Debug log entries generated by Pino, Winston, or Docker container stdout streams. Formatting unrolls dense log blobs into readable stacks with clearly segmented metadata and timestamps.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Common JSON Syntax Mistakes & Code Examples */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Common JSON Syntax Mistakes &amp; How to Fix Them
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The JSON standard (RFC 8259) is strictly typed and rejects JavaScript language relaxed features such as single quotes, trailing commas, or code comments:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            {/* Mistake 1 */}
            <div className="border rounded-md p-3 bg-muted/20 flex flex-col gap-2">
              <span className="font-sans font-semibold text-destructive flex items-center gap-1">
                ✕ Invalid: Single Quotes &amp; Unquoted Keys
              </span>
              <pre className="bg-background p-2 rounded border text-muted-foreground overflow-x-auto">
{`{
  name: 'Quietbench',
  'active': true
}`}
              </pre>
              <span className="font-sans font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                ✓ Valid: Double Quotes Around Keys &amp; Strings
              </span>
              <pre className="bg-background p-2 rounded border text-foreground overflow-x-auto">
{`{
  "name": "Quietbench",
  "active": true
}`}
              </pre>
            </div>

            {/* Mistake 2 */}
            <div className="border rounded-md p-3 bg-muted/20 flex flex-col gap-2">
              <span className="font-sans font-semibold text-destructive flex items-center gap-1">
                ✕ Invalid: Trailing Commas &amp; Comments
              </span>
              <pre className="bg-background p-2 rounded border text-muted-foreground overflow-x-auto">
{`{
  "items": [1, 2, 3,], // comment
  "enabled": true,
}`}
              </pre>
              <span className="font-sans font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
                ✓ Valid: No Trailing Commas, Clean Syntax
              </span>
              <pre className="bg-background p-2 rounded border text-foreground overflow-x-auto">
{`{
  "items": [1, 2, 3],
  "enabled": true
}`}
              </pre>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-semibold">
              Read guide: Why Trailing Commas Are Invalid in JSON &rarr;
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-semibold">
              Read guide: Fixing Python &quot;JSON object must be str&quot; &rarr;
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-semibold">
              Read guide: Complete Guide to Common JSON Errors &rarr;
            </Link>
          </div>
        </div>

        {/* Section 4: Frequently Asked Questions */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <HelpCircle size={18} className="text-primary shrink-0" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-4 first:pt-0">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Is it safe to paste sensitive JSON data into this tool?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes, it is completely safe. The Quietbench JSON Formatter runs entirely client-side in your browser. All parsing, validation, and minification occur locally, meaning your data never leaves your device and is never sent over the network or stored on any server.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">What is the difference between formatting (pretty-printing) and minifying JSON?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Formatting adds whitespace, indentation (using 2 spaces, 4 spaces, or tabs), and newlines to make raw JSON highly readable for human developers. Minifying removes all optional whitespace and indentation, reducing payload size to optimize network transfers in production environments.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Why does JSON reject single quotes and trailing commas?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                JSON was standardized under RFC 8259 as a universal language-independent data interchange format. To prevent parser ambiguities across different programming languages (such as C++, Java, and Python), the specification strictly requires double quotes for keys and string values, and explicitly forbids trailing commas.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Can I format large JSON files without freezing my browser?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. Quietbench handles typical multi-megabyte API payloads smoothly. Because execution is client-side, the speed depends on your local device CPU. For files over 20MB, we recommend using Text mode rather than Tree mode for optimal performance.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">How does the Interactive Tree View work?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Tree View parses your JSON object into collapsible nodes. You can expand and collapse individual branches, inspect array lengths, and see color-coded indicators for strings, numbers, booleans, and null values, making it easier to navigate large nested structures.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Does Quietbench send telemetry or log user input?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. Quietbench operates with zero telemetry, zero analytics trackers, and zero server logging of your input text. You can even run this utility offline once the static bundle is loaded into your browser cache.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Related Tools & Guides */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            Related Tools &amp; Developer Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Related Developer Tools</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/api-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> API Tester — Send HTTP requests &amp; inspect responses
                </Link>
                <Link to="/env-to-yaml/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> .env to YAML Converter — Generate Docker &amp; K8s configs
                </Link>
                <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Regex Tester — Test and validate regular expressions
                </Link>
              </div>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Troubleshooting Guides</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Common JSON Syntax Errors &amp; Fixes
                </Link>
                <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Trailing Comma in JSON: Why It&apos;s Invalid
                </Link>
                <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> The JSON Object Must Be Str, Bytes or ByteArray
                </Link>
              </div>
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
                "name": "Is it safe to paste sensitive JSON data into this tool?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, it is completely safe. The Quietbench JSON Formatter runs entirely client-side in your browser. All parsing, validation, and minification occur locally, meaning your data never leaves your device and is never sent over the network or stored on any server."
                }
              },
              {
                "@type": "Question",
                "name": "What is the difference between formatting (pretty-printing) and minifying JSON?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Formatting adds whitespace, indentation (using 2 spaces, 4 spaces, or tabs), and newlines to make raw JSON highly readable for human developers. Minifying removes all optional whitespace and indentation, reducing payload size to optimize network transfers in production environments."
                }
              },
              {
                "@type": "Question",
                "name": "Why does JSON reject single quotes and trailing commas?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "JSON was standardized under RFC 8259 as a universal language-independent data interchange format. To prevent parser ambiguities across different programming languages, the specification strictly requires double quotes for keys and string values, and explicitly forbids trailing commas."
                }
              },
              {
                "@type": "Question",
                "name": "Can I format large JSON files without freezing my browser?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Quietbench handles typical multi-megabyte API payloads smoothly. Because execution is client-side, the speed depends on your local device CPU. For files over 20MB, we recommend using Text mode rather than Tree mode for optimal performance."
                }
              },
              {
                "@type": "Question",
                "name": "How does the Interactive Tree View work?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The Tree View parses your JSON object into collapsible nodes. You can expand and collapse individual branches, inspect array lengths, and see color-coded indicators for strings, numbers, booleans, and null values, making it easier to navigate large nested structures."
                }
              },
              {
                "@type": "Question",
                "name": "Does Quietbench send telemetry or log user input?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Quietbench operates with zero telemetry, zero analytics trackers, and zero server logging of your input text. You can even run this utility offline once the static bundle is loaded into your browser cache."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
