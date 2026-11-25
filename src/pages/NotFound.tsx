import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  useEffect(() => {
    document.title = '404: Page Not Found — Quietbench';

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'noindex, follow');

    return () => {
      // Clean up robots tag when navigating away
      const el = document.querySelector('meta[name="robots"]');
      if (el && el.getAttribute('content') === 'noindex, follow') {
        el.remove();
      }
    };
  }, []);

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="max-w-md w-full text-center border bg-card rounded-xl p-8 shadow-sm">
        <div className="text-6xl font-bold font-mono text-primary mb-2">404</div>
        <h1 className="text-2xl font-bold font-sans text-foreground mb-2">Page not found</h1>
        <p className="text-sm text-muted-foreground mb-6">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Go to the homepage
          </Link>
          <div className="text-xs text-muted-foreground leading-relaxed pt-2 border-t">
            <span className="font-medium text-foreground">Explore developer utilities:</span>
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 mt-2">
              <Link to="/json-formatter/" className="text-primary hover:underline">JSON Formatter</Link>
              <span>&middot;</span>
              <Link to="/regex-tester/" className="text-primary hover:underline">Regex Tester</Link>
              <span>&middot;</span>
              <Link to="/cron-builder/" className="text-primary hover:underline">Cron Builder</Link>
              <span>&middot;</span>
              <Link to="/contrast-checker/" className="text-primary hover:underline">Contrast Checker</Link>
              <span>&middot;</span>
              <Link to="/api-tester/" className="text-primary hover:underline">API Tester</Link>
              <span>&middot;</span>
              <Link to="/env-to-yaml/" className="text-primary hover:underline">.env to YAML</Link>
              <span>&middot;</span>
              <Link to="/guides/" className="text-primary hover:underline">Developer Guides</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
