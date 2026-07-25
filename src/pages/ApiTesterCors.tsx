import { Link } from 'react-router-dom';
import { Globe, ArrowRight, ShieldAlert } from 'lucide-react';

export function ApiTesterCors() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Globe size={16} />
          <span>API Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          "No 'Access-Control-Allow-Origin' header is present" — what it means and how to fix it
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            If you've hit this error in your browser console, your request technically worked — the server responded — but your browser refused to hand you the response:
          </p>
          <div className="border rounded-lg p-4 bg-muted/10 font-mono text-xs text-foreground/90 border-destructive/20 leading-normal">
            Access to fetch at 'https://api.example.com/data' from origin 'https://quietbench.dev' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
          </div>
          <p>
            Here's what it means, why your browser is doing this on purpose, and how to actually fix it.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: What this error actually means */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            What this error actually means
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            This error is triggered by <strong>Cross-Origin Resource Sharing (CORS)</strong>, which is a browser safety rule. When JavaScript running on website A (<code className="bg-muted px-1 rounded">https://site-a.com</code>) tries to fetch data from site B (<code className="bg-muted px-1 rounded">https://api-b.com</code>), the browser blocks the response by default. To allow this access, the server (site B) must explicitly return response headers saying: "Yes, site A is allowed to read my data." If those headers are missing, the browser blocks the response and displays this error.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: Why your browser is doing this on purpose */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Why your browser is doing this on purpose
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Browsers enforce the <strong>Same-Origin Policy (SOP)</strong> to protect users. Without it, if you visited a malicious website in another tab, scripts on that site could silently send requests to your bank website, email portal, or social accounts using your active session cookies, stealing your personal information. CORS acts as a controlled gateway, letting servers explicitly state which origins are trusted.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: Other CORS errors you might see */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Other CORS errors you might see
          </h2>
          
          <div className="space-y-3">
            <div className="border rounded-lg p-4 bg-muted/10 font-mono text-xs flex flex-col gap-2">
              <span className="text-destructive font-semibold">Console Error:</span>
              <code className="text-foreground">"Response to preflight request doesn't pass access control check: Redirect is not allowed for a preflight request."</code>
              <p className="font-sans text-muted-foreground text-xs mt-1">
                <strong>Meaning:</strong> For complex requests (like JSON bodies or custom headers), the browser sends a preflight <code className="bg-muted px-1 rounded font-mono">OPTIONS</code> request first. The server failed to respond successfully to that check.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: How to fix it (server-side) */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            How to fix it (server-side)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Since CORS is client-side validation, <strong>you cannot bypass it in standard browsers without server authorization</strong>. To resolve CORS issues, you must configure your server or API gateway to return these HTTP headers in responses:
          </p>
          
          <div className="flex flex-col gap-3">
            <div className="bg-muted p-4 rounded-lg border font-mono text-xs text-primary space-y-1.5 overflow-x-auto">
              <div>Access-Control-Allow-Origin: * <span className="text-muted-foreground"># Allows any website to call this API</span></div>
            </div>
            
            <div className="border border-amber-500/20 rounded-lg p-4 bg-amber-500/5 text-xs text-muted-foreground flex gap-2.5 leading-relaxed">
              <span className="shrink-0 text-sm">⚠️</span>
              <div>
                <strong>Avoid <code className="bg-muted px-1 rounded font-mono text-amber-700 dark:text-amber-400">Access-Control-Allow-Origin: *</code> on endpoints that handle authenticated requests</strong> (cookies, auth tokens, sessions). Browsers block wildcard origins from being used with credentialed requests, and using <code className="bg-muted px-1 rounded font-mono text-amber-700 dark:text-amber-400">*</code> in production on sensitive endpoints is a security risk. Specify exact allowed origins instead, e.g. <code className="bg-muted px-1 rounded font-mono text-amber-700 dark:text-amber-400">Access-Control-Allow-Origin: https://yourtrustedapp.com</code>.
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg border font-mono text-xs text-primary space-y-1.5 overflow-x-auto">
              <div>Access-Control-Allow-Methods: GET, POST, OPTIONS <span className="text-muted-foreground"># Allowed HTTP methods</span></div>
              <div>Access-Control-Allow-Headers: Content-Type, Authorization <span className="text-muted-foreground"># Allowed request headers</span></div>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Why Our API Tester Shows a Warning */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Why Our API Tester Shows a Warning
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Unlike server-side tools like Postman, <strong>Quietbench's API Tester runs 100% in your local browser client-side</strong>. This guarantees your sensitive request data is never sent to a third-party server. However, it also means your browser's standard CORS restrictions apply. If you attempt to query a server that does not return CORS header credentials, the browser blocks the response. To bypass this for testing, enable CORS headers on your server or test using a browser extension that temporarily disables CORS checks.
          </p>
        </section>

      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <ShieldAlert className="text-primary" size={20} />
            Ready to test your API endpoints?
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Send HTTP requests, customize payload headers, and inspect response status and bodies directly from your browser.
          </p>
        </div>
        <Link 
          to="/api-tester/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Send requests instantly with our free API Tester
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
