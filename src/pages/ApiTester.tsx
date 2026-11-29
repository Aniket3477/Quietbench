import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Play, History, Trash2, AlertTriangle, HelpCircle, FileCode, CheckCircle2, BookOpen, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { JsonTreeView } from '../components/JsonTreeView';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestHistory {
  id: string;
  method: HttpMethod;
  url: string;
  timestamp: number;
}

interface Header {
  key: string;
  value: string;
}

export function ApiTester() {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/todos/1');
  const [headers, setHeaders] = useState<Header[]>([{ key: '', value: '' }]);
  const [body, setBody] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [history, setHistory] = useState<RequestHistory[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('apiHistory');
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch (e) {}
    }
  }, []);

  const saveHistory = (newEntry: Omit<RequestHistory, 'id' | 'timestamp'>) => {
    const entry: RequestHistory = {
      ...newEntry,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now()
    };
    const newHistory = [entry, ...history.slice(0, 19)]; // Keep last 20
    setHistory(newHistory);
    localStorage.setItem('apiHistory', JSON.stringify(newHistory));
  };

  const handleSend = async () => {
    if (!url) return;
    setLoading(true);
    setResponse(null);
    
    saveHistory({ method, url });

    const startTime = performance.now();
    try {
      const fetchHeaders: Record<string, string> = {};
      headers.forEach(h => {
        if (h.key.trim() && h.value.trim()) {
          fetchHeaders[h.key.trim()] = h.value.trim();
        }
      });

      const options: RequestInit = {
        method,
        headers: fetchHeaders,
      };

      if (method !== 'GET' && method !== 'HEAD' && body) {
        options.body = body;
        if (!fetchHeaders['Content-Type']) {
          fetchHeaders['Content-Type'] = 'application/json';
        }
      }

      const res = await fetch(url, options);
      const time = Math.round(performance.now() - startTime);
      
      const resHeaders: Record<string, string> = {};
      res.headers.forEach((value, key) => {
        resHeaders[key] = value;
      });

      let resBody: any;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        resBody = await res.json();
      } else {
        resBody = await res.text();
      }

      setResponse({
        status: res.status,
        statusText: res.statusText,
        time,
        headers: resHeaders,
        body: resBody,
        isError: !res.ok
      });
    } catch (err: any) {
      const time = Math.round(performance.now() - startTime);
      setResponse({
        isNetworkError: true,
        message: err.message || 'Failed to fetch. This may be due to CORS restrictions.',
        time
      });
    } finally {
      setLoading(false);
    }
  };

  const updateHeader = (index: number, field: 'key' | 'value', val: string) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = val;
    if (index === newHeaders.length - 1 && (newHeaders[index].key || newHeaders[index].value)) {
      newHeaders.push({ key: '', value: '' });
    }
    setHeaders(newHeaders);
  };

  const removeHeader = (index: number) => {
    if (headers.length > 1) {
      setHeaders(headers.filter((_, i) => i !== index));
    } else {
      setHeaders([{ key: '', value: '' }]);
    }
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-5xl mx-auto w-full">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Globe className="text-primary" />
          API Request Tester
        </h1>
        <p className="text-muted-foreground mt-1">
          Send HTTP requests directly from your browser.
        </p>
        <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
          <span className="font-semibold text-foreground">Guides:</span>
          <Link to="/api-tester/what-is-cors/" className="text-primary hover:underline font-medium">Understanding CORS & "Access-Control-Allow-Origin" Errors</Link>
        </div>
      </div>

      <div 
        className="flex-none w-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3 text-sm text-amber-800 dark:text-amber-300 flex items-start gap-2 overflow-hidden"
      >
        <AlertTriangle size={16} className="mt-0.5 shrink-0" />
        <p className="text-sm break-words min-w-0">
          <strong>CORS Warning:</strong> Since this runs client-side, the browser enforces Cross-Origin Resource Sharing (CORS). Requests to APIs that don't explicitly allow your origin will fail with a Network Error. 
        </p>
      </div>

      <div className="flex-none text-xs text-muted-foreground -mt-2 px-1">
        <p>
          Need a backend without CORS restrictions?{' '}
          <a 
            href="https://m.do.co/c/38f9e062d23d" 
            target="_blank" 
            rel="sponsored noopener noreferrer" 
            className="text-primary hover:underline font-semibold"
          >
            Try DigitalOcean App Platform →
          </a>{' '}
          <span>(affiliate link)</span>
        </p>
      </div>

      <div className="flex-none flex flex-wrap sm:flex-nowrap items-center gap-2 w-full">
        <select 
          value={method} 
          onChange={(e) => setMethod(e.target.value as HttpMethod)}
          className="h-10 rounded-md border bg-card px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary w-[calc(50%-4px)] sm:w-28 order-2 sm:order-none flex-1 sm:flex-none"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>
        
        <input 
          type="url" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/v1/users"
          className="h-10 rounded-md border bg-card px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary w-full order-1 sm:order-none sm:flex-1 min-w-0"
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        
        <button 
          onClick={handleSend}
          disabled={loading || !url}
          className="h-10 bg-primary text-primary-foreground font-medium rounded-md flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 w-[calc(50%-4px)] min-w-[80px] sm:w-auto sm:min-w-0 sm:px-4 order-3 sm:order-none flex-1 sm:flex-none"
        >
          <Play size={16} className="shrink-0" />
          <span className="shrink-0">{loading ? '...' : 'Send'}</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-[480px]">
        {/* Left Column: Request Config */}
        <div className="flex-1 flex flex-col gap-4 overflow-auto">
          <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
            <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground">
              Headers
            </div>
            <div className="p-4 space-y-2">
              {headers.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Key" 
                    value={h.key}
                    onChange={(e) => updateHeader(i, 'key', e.target.value)}
                    className="flex-1 min-w-0 h-8 rounded border bg-background px-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input 
                    type="text" 
                    placeholder="Value" 
                    value={h.value}
                    onChange={(e) => updateHeader(i, 'value', e.target.value)}
                    className="flex-1 min-w-0 h-8 rounded border bg-background px-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button 
                    onClick={() => removeHeader(i)}
                    className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-card border rounded-lg shadow-sm overflow-hidden flex flex-col min-h-[200px]">
            <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground">
              Body
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              disabled={method === 'GET' || method === 'HEAD'}
              placeholder={method === 'GET' ? 'Body not allowed for GET requests' : '{\n  "key": "value"\n}'}
              className="flex-1 w-full p-4 bg-transparent font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary/50 disabled:opacity-50"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Right Column: Response */}
        <div className="flex-1 flex flex-col gap-4 overflow-auto">
          {response ? (
            response.isNetworkError ? (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-lg p-6 flex flex-col items-center justify-center text-center h-full">
                <AlertTriangle size={32} className="mb-4 opacity-80" />
                <h3 className="font-bold text-lg mb-2">Network Error</h3>
                <p className="text-sm max-w-md">{response.message}</p>
                <div className="mt-4 text-xs font-mono opacity-70">Time: {response.time}ms</div>
              </div>
            ) : (
              <div className="flex-1 bg-card border rounded-lg shadow-sm overflow-hidden flex flex-col">
                <div className="h-10 border-b flex items-center px-4 bg-muted/50 justify-between">
                  <div className="flex items-center gap-4 text-sm font-medium">
                    <span className={response.isError ? 'text-destructive' : 'text-green-500 dark:text-green-400'}>
                      {response.status} {response.statusText}
                    </span>
                    <span className="text-muted-foreground">{response.time}ms</span>
                  </div>
                </div>
                <div className="p-4 border-b bg-background overflow-x-auto">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Response Headers</h4>
                  <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 font-mono text-xs">
                    {Object.entries(response.headers).map(([k, v]) => (
                      <div key={k} className="contents">
                        <span className="text-primary">{k}:</span>
                        <span className="text-foreground break-all">{v as string}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 bg-background relative overflow-hidden min-h-[220px]">
                  {typeof response.body === 'object' ? (
                    <JsonTreeView data={response.body} />
                  ) : (
                    <textarea
                      readOnly
                      value={response.body}
                      className="w-full h-full p-4 bg-transparent font-mono text-sm resize-none focus:outline-none text-foreground"
                    />
                  )}
                </div>
              </div>
            )
          ) : (
            <div className="flex-1 border rounded-lg border-dashed flex flex-col items-center justify-center text-muted-foreground min-h-[300px]">
              <Globe size={48} className="mb-4 opacity-20" />
              <p>Send a request to see the response here.</p>
            </div>
          )}

          {/* History */}
          {history.length > 0 && (
            <div className="bg-card border rounded-lg shadow-sm max-h-[200px] flex flex-col">
              <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground flex-none">
                <History size={16} className="mr-2" /> History
              </div>
              <div className="overflow-auto p-2">
                {history.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setMethod(item.method);
                      setUrl(item.url);
                    }}
                    className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-accent flex items-center gap-3"
                  >
                    <span className={`font-mono text-xs font-bold w-12 ${item.method === 'GET' ? 'text-blue-500' : item.method === 'POST' ? 'text-green-500' : item.method === 'DELETE' ? 'text-red-500' : 'text-orange-500'}`}>
                      {item.method}
                    </span>
                    <span className="font-mono text-xs truncate flex-1 text-muted-foreground">{item.url}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Substantive Editorial & Reference Section ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border mt-2">
        {/* Section 1: What this tool does */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            What This API Tester Does and When You Need It
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Testing REST API endpoints typically requires installing bulky desktop applications like Postman or Insomnia, or writing repetitive command-line <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">curl</code> scripts. When you simply need to verify whether a public endpoint is responding, inspect JSON output schemas, test request headers, or debug CORS configurations, a fast browser-based utility saves significant setup time.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Quietbench API Request Tester dispatches HTTP requests directly from your browser client using the native <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">fetch()</code> API. It displays exact latency measurements in milliseconds, visualizes complex JSON structures in an interactive tree view, catalogs returned HTTP response headers, and maintains a local history of your recent endpoints.
          </p>
        </div>

        {/* Section 2: How to use it (Numbered Steps) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Layers size={18} className="text-primary shrink-0" />
            How to Test HTTP API Endpoints Step-by-Step
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-4 list-none p-0 m-0">
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
              <strong className="text-sm font-semibold text-foreground">Select Method</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Choose an HTTP verb (<strong>GET</strong>, <strong>POST</strong>, <strong>PUT</strong>, <strong>PATCH</strong>, or <strong>DELETE</strong>) from the dropdown.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
              <strong className="text-sm font-semibold text-foreground">Enter URL</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Type or paste the fully qualified API endpoint URL (including <code className="font-mono text-xs">https://</code>).
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
              <strong className="text-sm font-semibold text-foreground">Set Headers</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Add optional key-value pairs (such as <code className="font-mono text-xs">Authorization</code> or <code className="font-mono text-xs">Accept</code>) in the Headers card.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">4</span>
              <strong className="text-sm font-semibold text-foreground">Provide Body</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                For write requests (POST/PUT/PATCH), paste your JSON payload into the Body textarea.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">5</span>
              <strong className="text-sm font-semibold text-foreground">Send &amp; Inspect</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Click <strong>Send</strong> to inspect the response status, latency, response headers, and expandable JSON body tree.
              </p>
            </li>
          </ol>
        </div>

        {/* Section 3: Worked Examples */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Worked Examples Tested in This Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 1: Fetching JSON Resource (GET)
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Method:</span> GET</div>
                <div><span className="text-muted-foreground">URL:</span> https://jsonplaceholder.typicode.com/todos/1</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Response Output:</strong> Returns status <code className="text-xs bg-muted px-1 rounded font-mono">200 OK</code> in ~80ms. The response body is parsed into an expandable tree view rendering <code className="text-xs bg-muted px-1 rounded font-mono">&#123; id: 1, title: "delectus aut autem", completed: false &#125;</code>.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 2: Creating a Record (POST)
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Method:</span> POST</div>
                <div><span className="text-muted-foreground">URL:</span> https://jsonplaceholder.typicode.com/posts</div>
                <div><span className="text-muted-foreground">Body:</span> &#123; "title": "Test Post", "userId": 1 &#125;</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Response Output:</strong> Returns status <code className="text-xs bg-muted px-1 rounded font-mono">201 Created</code>. Headers indicate JSON content, and the response body returns the newly created object with its assigned id <code className="text-xs bg-muted px-1 rounded font-mono">101</code>.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 3: Diagnosing CORS Errors
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Method:</span> GET</div>
                <div><span className="text-muted-foreground">URL:</span> Internal or localhost endpoint</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Response Output:</strong> If the destination server lacks an <code className="text-xs bg-muted px-1 rounded font-mono">Access-Control-Allow-Origin</code> header, the browser blocks the payload and displays a red <strong>Network Error</strong> card explaining the CORS origin restriction.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Mistakes & Edge Cases */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Common API Testing Mistakes and Edge Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">CORS Restrictions in Browsers</strong>
              <p className="text-xs leading-relaxed">
                Unlike CLI tools like curl or standalone desktop apps, web-based tools execute inside the browser's security sandbox. If an external API does not allow cross-origin requests, the browser silently blocks response body access with a Network Error.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Payloads on GET Requests</strong>
              <p className="text-xs leading-relaxed">
                The HTTP/1.1 and HTTP/2 standards disallow or strongly discourage body payloads on GET and HEAD requests. Browser <code className="font-mono text-xs bg-muted px-1 rounded">fetch()</code> throws a TypeError if a body is supplied on a GET request, so the Body tab is automatically disabled.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">JSON Content-Type Headers</strong>
              <p className="text-xs leading-relaxed">
                Many modern API servers strictly validate request headers. If you send a JSON string without setting <code className="font-mono text-xs bg-muted px-1 rounded">Content-Type: application/json</code>, the backend may ignore the body or return a 400 Bad Request. This tool automatically injects this header if omitted.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Mixed Content Over HTTPS</strong>
              <p className="text-xs leading-relaxed">
                Because Quietbench is served securely over HTTPS, browsers block requests to insecure <code className="font-mono text-xs bg-muted px-1 rounded">http://</code> endpoints due to Mixed Content security policies. Always target <code className="font-mono text-xs bg-muted px-1 rounded">https://</code> URLs.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: How It Works & Client-Side Privacy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary shrink-0" />
            Client-Side Architecture and Privacy
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench API Request Tester runs 100% locally in your web browser. When you click Send, your browser makes a direct network connection from your machine to the destination server.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We operate no backend proxy server, do not log your requests, and cannot view your API keys, bearer tokens, or response payloads. Your recent request history is stored exclusively in your browser's <code className="font-mono text-xs bg-muted px-1 rounded">localStorage</code> under the key <code className="font-mono text-xs bg-muted px-1 rounded">apiHistory</code> and can be cleared at any time.
          </p>
        </div>

        {/* Section 6: Related Tools & In-Depth Guides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <HelpCircle size={16} className="text-primary" />
              Related Network &amp; API Guides
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/api-tester/what-is-cors/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Understanding CORS &amp; &quot;Access-Control-Allow-Origin&quot; Errors <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/json-formatter/common-errors/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Common JSON Errors in API Responses &amp; How to Fix Them <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Kubernetes Secret vs. ConfigMap: Managing API Tokens Securely <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Globe size={16} className="text-primary" />
              Complementary Developer Tools
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  JSON Formatter: Format, Validate, and Minify Response Payloads <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/env-to-yaml/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  .env to YAML: Manage API Secrets and Environment Variables <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Regex Tester: Validate Response Body Matchers &amp; Patterns <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 7: Frequently Asked Questions */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-6">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <HelpCircle size={18} className="text-primary shrink-0" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-3 first:pt-0">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Why does my request fail with a "Network Error"?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                In almost all cases, a Network Error in a browser-based tester indicates a CORS (Cross-Origin Resource Sharing) block. If the API server does not return an Access-Control-Allow-Origin response header permitting the request, your browser prohibits the frontend script from reading the response.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Does Quietbench route my API requests through a proxy server?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. All requests are sent directly from your browser to the entered endpoint using standard JavaScript fetch(). No intermediate servers are used, meaning your API tokens, payloads, and response data remain strictly between you and your API provider.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                How many requests are saved in the History panel?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The History panel stores your last 20 requests (HTTP method and URL only). This history is saved locally in your browser's localStorage under the key apiHistory. It never leaves your machine and can be cleared by deleting your browser site data.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Can I send Bearer tokens or custom authentication headers?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. In the Headers configuration table, you can add an Authorization key with a Value like "Bearer your_token_here". Note that sending custom headers triggers a CORS preflight (OPTIONS) request, so your API server must allow the Authorization header.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                What formats can the response viewer handle?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If the server returns a Content-Type containing application/json, the tool parses the body into an interactive, expandable JSON tree view. If the response is plaintext, HTML, or XML, it displays the raw text in a monospace viewer.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Schema: FAQPage + HowTo */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "Why does my request fail with a 'Network Error'?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "In almost all cases, a Network Error in a browser-based tester indicates a CORS (Cross-Origin Resource Sharing) block. If the API server does not return an Access-Control-Allow-Origin response header permitting the request, your browser prohibits the frontend script from reading the response."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does Quietbench route my API requests through a proxy server?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. All requests are sent directly from your browser to the entered endpoint using standard JavaScript fetch(). No intermediate servers are used, meaning your API tokens, payloads, and response data remain strictly between you and your API provider."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How many requests are saved in the History panel?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The History panel stores your last 20 requests (HTTP method and URL only). This history is saved locally in your browser's localStorage under the key apiHistory. It never leaves your machine and can be cleared by deleting your browser site data."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Can I send Bearer tokens or custom authentication headers?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. In the Headers configuration table, you can add an Authorization key with a Value like 'Bearer your_token_here'. Note that sending custom headers triggers a CORS preflight (OPTIONS) request, so your API server must allow the Authorization header."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What formats can the response viewer handle?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "If the server returns a Content-Type containing application/json, the tool parses the body into an interactive, expandable JSON tree view. If the response is plaintext, HTML, or XML, it displays the raw text in a monospace viewer."
                    }
                  }
                ]
              },
              {
                "@type": "HowTo",
                "name": "How to Test HTTP API Endpoints Step-by-Step",
                "description": "Step-by-step instructions to send HTTP requests, configure custom headers, submit request bodies, and inspect response headers and JSON schemas.",
                "step": [
                  {
                    "@type": "HowToStep",
                    "position": 1,
                    "name": "Select Method",
                    "text": "Choose an HTTP verb (GET, POST, PUT, PATCH, or DELETE) from the dropdown."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 2,
                    "name": "Enter URL",
                    "text": "Type or paste the fully qualified API endpoint URL (including https://)."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 3,
                    "name": "Set Headers",
                    "text": "Add optional key-value pairs (such as Authorization or Accept) in the Headers card."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 4,
                    "name": "Provide Body",
                    "text": "For write requests (POST/PUT/PATCH), paste your JSON payload into the Body textarea."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 5,
                    "name": "Send & Inspect",
                    "text": "Click Send to inspect the response status, latency, response headers, and expandable JSON body tree."
                  }
                ]
              }
            ]
          })
        }}
      />
    </div>
  );
}
