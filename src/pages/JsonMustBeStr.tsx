import { Link } from 'react-router-dom';
import { FileJson, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';

export function JsonMustBeStr() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <FileJson size={16} />
          <span>Python JSON Reference</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          The JSON object must be str, bytes or bytearray — what it means and how to fix it
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            This is a Python <code className="bg-muted px-1 rounded">TypeError</code>, not a JSON formatting problem. It happens when <code className="bg-muted px-1 rounded">json.loads()</code> receives something that isn't already a string, bytes, or bytearray — most commonly because the value passed in is already a Python object (a dict, list, file handle, or HTTP response object) rather than raw JSON text.
          </p>
          <div className="border rounded-lg p-4 bg-muted/10 font-mono text-xs text-foreground/90 border-destructive/20 leading-normal">
            TypeError: the JSON object must be str, bytes or bytearray, not dict
          </div>
          <p>
            Below are the four most common variants of this error and how to fix each one.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: not dict / not list */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            "not dict" or "not list"
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            This happens when you already have a native Python <code className="bg-muted px-1 rounded">dict</code> or <code className="bg-muted px-1 rounded">list</code> and mistakenly call <code className="bg-muted px-1 rounded">json.loads()</code> on it. The two main functions go in <strong>opposite directions</strong>: <code className="bg-muted px-1 rounded">json.dumps()</code> converts a Python object <em>to</em> a JSON string, while <code className="bg-muted px-1 rounded">json.loads()</code> parses a JSON string back <em>into</em> a Python object. If you already have the object, you don't need to parse it — and if you need JSON text, you need <code className="bg-muted px-1 rounded">dumps()</code>, not <code className="bg-muted px-1 rounded">loads()</code>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — loads() on a dict</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`import json

data = {"name": "Alice", "age": 30}
text = json.loads(data)
# TypeError: the JSON object must be
# str, bytes or bytearray, not dict`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — use dumps() instead</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`import json

data = {"name": "Alice", "age": 30}
text = json.dumps(data)
# '{"name": "Alice", "age": 30}'`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: not TextIOWrapper */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            "not TextIOWrapper"
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            This happens when you pass an open file object directly to <code className="bg-muted px-1 rounded">json.loads()</code> instead of <code className="bg-muted px-1 rounded">json.load()</code> (no <strong>s</strong>). The difference: <code className="bg-muted px-1 rounded">json.load()</code> reads directly from a file-like object, while <code className="bg-muted px-1 rounded">json.loads()</code> expects a string that has already been read into memory. Either switch to <code className="bg-muted px-1 rounded">json.load(f)</code>, or read the file first with <code className="bg-muted px-1 rounded">f.read()</code>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — loads() on a file object</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`import json

with open("config.json") as f:
    data = json.loads(f)
# TypeError: the JSON object must be
# str, bytes or bytearray, not
# TextIOWrapper`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — use load() (no s)</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`import json

with open("config.json") as f:
    data = json.load(f)
# Reads and parses in one step`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: not Response */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            "not Response"
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            This is extremely common when using the <code className="bg-muted px-1 rounded">requests</code> library. Calling <code className="bg-muted px-1 rounded">json.loads()</code> on a <code className="bg-muted px-1 rounded">Response</code> object passes the entire object — not its body text. The <code className="bg-muted px-1 rounded">requests</code> library already provides a built-in <code className="bg-muted px-1 rounded">.json()</code> method that handles decoding for you. Alternatively, you can pass <code className="bg-muted px-1 rounded">response.text</code> to <code className="bg-muted px-1 rounded">json.loads()</code>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — loads() on Response</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`import json, requests

resp = requests.get("https://api.example.com/data")
data = json.loads(resp)
# TypeError: the JSON object must be
# str, bytes or bytearray, not Response`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — use .json()</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`import requests

resp = requests.get("https://api.example.com/data")
data = resp.json()
# Built-in method, no import json needed`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: not coroutine */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            "not coroutine"
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In async code (e.g. <code className="bg-muted px-1 rounded">aiohttp</code>, <code className="bg-muted px-1 rounded">httpx</code>, or FastAPI), forgetting to <code className="bg-muted px-1 rounded">await</code> an async function call means you get a coroutine object instead of the actual result. Passing that coroutine to <code className="bg-muted px-1 rounded">json.loads()</code> triggers this TypeError. The fix is to <code className="bg-muted px-1 rounded">await</code> the async call first so you receive the resolved string value.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Wrong — missing await</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-destructive dark:text-red-400">
{`import json, aiohttp

async def fetch():
    async with aiohttp.ClientSession() as s:
        resp = await s.get("https://api.example.com")
        body = resp.text()   # missing await!
        data = json.loads(body)
        # TypeError: ... not coroutine`}
              </pre>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Correct — await first</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-green-600 dark:text-green-400">
{`import json, aiohttp

async def fetch():
    async with aiohttp.ClientSession() as s:
        resp = await s.get("https://api.example.com")
        body = await resp.text()
        data = json.loads(body)`}
              </pre>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-link to trailing comma page */}
      <div className="flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
        <span className="text-sm text-muted-foreground">
          Getting a syntax error instead of a TypeError? You may have a{' '}
          <Link to="/json-formatter/trailing-comma-not-allowed/" className="text-primary hover:underline font-semibold">
            trailing comma in your JSON
          </Link>
          .
        </span>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <FileJson className="text-primary" size={20} />
            Already have a JSON string? Validate it instantly.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Paste your JSON into our formatter to check for syntax errors, pretty-print, or minify — all in your browser.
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
