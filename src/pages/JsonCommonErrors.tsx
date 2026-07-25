import { Link } from 'react-router-dom';
import { FileJson, ArrowRight, XCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

export function JsonCommonErrors() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <FileJson size={16} />
          <span>JSON Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Common JSON Syntax Errors and How to Fix Them
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          JSON (JavaScript Object Notation) is the standard format for data exchange on the modern web. While it looks simple, its structure is strictly defined. Even a single misplaced character will fail parsing in engines like JavaScript's <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">JSON.parse()</code>, throwing cryptic exceptions. Learn why these common errors happen and how to resolve them instantly.
        </p>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Error 1: Trailing Commas */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            Trailing Commas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In modern JavaScript, writing trailing commas after the last element in an object or array is considered a best practice because it makes Git diffs cleaner. However, the <strong>JSON specification strictly forbids trailing commas</strong>. Having a comma after the final key-value pair or list item will cause parser failures in almost all environments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong (Trailing Commas)</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`{
  "name": "Quietbench",
  "tools": ["formatter", "regex",],
}`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`{
  "name": "Quietbench",
  "tools": ["formatter", "regex"]
}`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Error 2: Single Quotes Instead of Double Quotes */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Single Quotes Instead of Double Quotes
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Unlike JavaScript or Python where single quotes (<code className="bg-muted px-1 py-0.5 rounded text-xs font-mono">'</code>) and double quotes (<code className="bg-muted px-1 py-0.5 rounded text-xs font-mono">"</code>) are interchangeable, the official JSON standard (RFC 8259) requires all strings, key names, and string values to be wrapped in <strong>double quotes</strong>. Single quotes are syntactically invalid JSON.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong (Single Quotes)</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`{
  'status': 'active',
  'message': 'Success'
}`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`{
  "status": "active",
  "message": "Success"
}`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Error 3: Unquoted Keys */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Unquoted Keys
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In standard JavaScript objects, keys do not require quotes unless they contain special characters or spaces. In JSON, however, <strong>every object key must be a valid string wrapped in double quotes</strong>. Leaving keys unquoted will result in an immediate parsing error.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong (Unquoted Keys)</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`{
  host: "localhost",
  port: 8080
}`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`{
  "host": "localhost",
  "port": 8080
}`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Error 4: Missing or Extra Brackets/Braces */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            Missing or Mismatched Brackets/Braces
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            JSON structures rely heavily on matching curly braces <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono">{"{}"}</code> for objects and square brackets <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono">{"[]"}</code> for arrays. When nesting arrays within objects or objects within arrays, it is extremely common to miss a closing tag, or close an array using a brace. Double-check that every opening bracket or brace has its corresponding closing tag at the correct indentation level.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong (Missing Closing Brace)</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`{
  "db": {
    "url": "postgresql://localhost:5432"
  // Missing closing brace for "db" or main object`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`{
  "db": {
    "url": "postgresql://localhost:5432"
  }
}`}
              </pre>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-links to related pages */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Getting a Python error instead? See our guide on{' '}
            <Link to="/json-formatter/json-object-must-be-str/" className="text-primary hover:underline font-semibold">
              the "must be str, bytes or bytearray" TypeError
            </Link>
            .
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Need the deep dive on trailing commas?{' '}
            <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-semibold">
              Why JSON forbids trailing commas (RFC 8259)
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <AlertTriangle className="text-primary" size={20} />
            Struggling to locate a JSON syntax error?
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Validate your payload instantly. Our browser-based tool finds syntax errors and highlights exact line numbers.
          </p>
        </div>
        <Link 
          to="/json-formatter/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Use our free JSON Formatter to validate and fix your JSON instantly
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
