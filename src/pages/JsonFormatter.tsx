import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileJson, HelpCircle, AlertTriangle, FileCode } from 'lucide-react';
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

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex flex-col lg:h-[calc(100vh-140px)] gap-4">
        <div className="flex-none">
          <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
            <FileJson className="text-primary" />
            JSON Formatter & Validator
          </h1>
          <p className="text-muted-foreground mt-1">
            Format, minify, and validate JSON data instantly. All processing happens locally in your browser.
          </p>
          <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
            <span className="font-semibold text-foreground">Guides:</span>
            <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-medium">Common Syntax Errors</Link>
            <span>•</span>
            <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-medium">Fix Python TypeError</Link>
            <span>•</span>
            <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-medium">Trailing Commas Rule</Link>
          </div>
        </div>

        <div className="flex-none flex flex-wrap items-center gap-4 bg-card border rounded-lg p-3 shadow-sm">
          <div className="flex items-center gap-2 border-r pr-4">
            <span className="text-sm font-medium">Indent:</span>
            <select 
              value={indent.toString()} 
              onChange={(e) => setIndent(e.target.value === 'tab' ? '\t' : Number(e.target.value))}
              className="h-8 rounded-md border bg-background px-2 text-sm disabled:opacity-50"
              disabled={minify || viewMode === 'tree'}
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab</option>
            </select>
          </div>
          
          <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input 
              type="checkbox" 
              checked={minify} 
              onChange={(e) => setMinify(e.target.checked)}
              className="rounded border-input text-primary focus:ring-primary h-4 w-4"
              disabled={viewMode === 'tree'}
            />
            Minify
          </label>

          <div className="flex items-center gap-2 border-l pl-4 ml-auto">
            <span className="text-sm font-medium">View:</span>
            <div className="flex rounded-md border">
              <button
                onClick={() => setViewMode('text')}
                className={`px-3 py-1 text-sm font-medium rounded-l-md transition-colors ${viewMode === 'text' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'}`}
              >
                Text
              </button>
              <button
                onClick={() => setViewMode('tree')}
                className={`px-3 py-1 text-sm font-medium rounded-r-md transition-colors ${viewMode === 'tree' ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'}`}
                disabled={!parsed}
              >
                Tree
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
          {/* Input Pane */}
          <div className="flex-1 flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm min-h-[300px]">
            <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground">
              Input JSON
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your JSON here..."
              className="flex-1 w-full p-4 bg-transparent font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary/50"
              spellCheck={false}
            />
          </div>

          {/* Output Pane */}
          <div className="flex-1 flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm min-h-[300px]">
            <div className="h-10 border-b flex items-center px-4 bg-muted/50 justify-between">
              <span className="font-medium text-sm text-muted-foreground">
                {error ? <span className="text-destructive">Invalid JSON</span> : <span className="text-green-500 dark:text-green-400">Valid JSON</span>}
              </span>
              {!error && (
                <div className="flex items-center gap-1">
                  <CopyButton text={output} />
                  <button
                    onClick={handleDownload}
                    className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                    title="Download .json"
                  >
                    <Download size={16} />
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 relative overflow-hidden bg-background">
              {error ? (
                <div className="p-4 text-destructive font-mono text-sm">
                  <p className="font-bold mb-2">Parse Error:</p>
                  <p>{error.message}</p>
                  {error.line && <p className="mt-2 text-muted-foreground">Approximate location: Line {error.line}</p>}
                </div>
              ) : viewMode === 'tree' ? (
                <JsonTreeView data={parsed} />
              ) : (
                <textarea
                  readOnly
                  value={output}
                  className="w-full h-full p-4 bg-transparent font-mono text-sm resize-none focus:outline-none text-foreground"
                  spellCheck={false}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Structured Content Grid: Troubleshooting and FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-border max-w-5xl w-full mx-auto pb-8">
        {/* Left Column: Common JSON Errors */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Common JSON Errors & Troubleshooting
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            JSON parsing failures usually trace back to minor formatting differences. Learn how to diagnose and fix them:
          </p>
          <ul className="space-y-4 pt-1 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">Trailing Commas:</strong>{' '}
                JSON strictly prohibits commas after the last element in an object or array.{' '}
                <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-semibold">
                  See Trailing Comma in JSON: Why It's Invalid
                </Link>
                .
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">Python TypeError (str/bytes/bytearray):</strong>{' '}
                Python's <code className="bg-muted px-1 rounded text-xs font-mono">json.loads()</code> requires a string or byte object, not dictionaries or lists.{' '}
                <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-semibold">
                  See The JSON object must be str, bytes or bytearray
                </Link>
                .
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">General Syntax Errors:</strong>{' '}
                Common syntax mistakes include single quotes around keys/strings, unquoted keys, or mismatched brackets.{' '}
                <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-semibold">
                  Read Common JSON Syntax Errors and How to Fix Them
                </Link>
                .
              </div>
            </li>
          </ul>
        </div>

        {/* Right Column: FAQ Section */}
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
              <h3 className="text-sm font-semibold text-foreground mb-1.5">What's the difference between formatting and minifying?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Formatting adds whitespace, indentation (using spaces or tabs), and newlines to make raw JSON highly readable for developers. Minifying removes all optional whitespace and indentation, reducing payload size to optimize network transfers.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Does this tool validate JSON, or just format it?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                It does both. As you type, the tool validates your input in real-time. If it finds syntax errors, formatting is disabled, and the parser displays a specific error message along with the approximate line number to help you fix it.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Can I format large JSON files?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. Quietbench does not enforce any artificial size limits on the input text. However, since the validation runs client-side in your browser, extremely large payloads (such as hundreds of megabytes) may cause a brief thread block depending on your device's processing power.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">Do I need to install anything to use this?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No setup is required. Quietbench is a completely free, browser-based web utility. You don't need to install packages, browser extensions, or even sign up for an account to use any of our developer utilities.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-none flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 max-w-5xl w-full mx-auto">
        <FileCode size={16} className="text-primary shrink-0" />
        <span className="text-sm text-muted-foreground">
          Working with config files? Convert your .env file into Docker Compose environment blocks and Kubernetes ConfigMaps/Secrets with our{' '}
          <Link to="/env-to-yaml/" className="text-primary hover:underline font-semibold">
            .env to YAML Converter
          </Link>
          .
        </span>
      </div>

      {/* FAQ Schema */}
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
                "name": "What's the difference between formatting and minifying?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Formatting adds whitespace, indentation (using spaces or tabs), and newlines to make raw JSON highly readable for developers. Minifying removes all optional whitespace and indentation, reducing payload size to optimize network transfers."
                }
              },
              {
                "@type": "Question",
                "name": "Does this tool validate JSON, or just format it?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It does both. As you type, the tool validates your input in real-time. If it finds syntax errors, formatting is disabled, and the parser displays a specific error message along with the approximate line number to help you fix it."
                }
              },
              {
                "@type": "Question",
                "name": "Can I format large JSON files?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Quietbench does not enforce any artificial size limits on the input text. However, since the validation runs client-side in your browser, extremely large payloads (such as hundreds of megabytes) may cause a brief thread block depending on your device's processing power."
                }
              },
              {
                "@type": "Question",
                "name": "Do I need to install anything to use this?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No setup is required. Quietbench is a completely free, browser-based web utility. You don't need to install packages, browser extensions, or even sign up for an account to use any of our developer utilities."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
