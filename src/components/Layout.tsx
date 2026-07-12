import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Toaster } from './Toaster';

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Quietbench — Free Developer Utilities',
      '/json-formatter': 'JSON Formatter - Quietbench',
      '/json-formatter/common-errors': 'Common JSON Syntax Errors and How to Fix Them',
      '/json-formatter/json-object-must-be-str': 'Fix: JSON object must be str, bytes or bytearray',
      '/json-formatter/trailing-comma-not-allowed': 'Trailing Comma in JSON: Why It\'s Invalid (RFC 8259)',
      '/regex-tester': 'Regex Tester - Quietbench',
      '/regex-tester/cheat-sheet': 'Regex Cheat Sheet: Common Patterns Explained',
      '/cron-builder': 'Cron Builder - Quietbench',
      '/cron-builder/syntax-explained': 'Cron Syntax Explained: Every Field in Plain English',
      '/contrast-checker': 'Contrast Checker - Quietbench',
      '/contrast-checker/aa-vs-aaa': 'WCAG AA vs AAA Color Contrast: What\'s the Difference?',
      '/api-tester': 'API Tester - Quietbench',
      '/api-tester/what-is-cors': '"No \'Access-Control-Allow-Origin\' header is present" — what it means and how to fix it',
      '/about': 'About - Quietbench',
      '/contact': 'Contact - Quietbench',
      '/privacy-policy': 'Privacy Policy — Quietbench',
    };
    document.title = titles[location.pathname] || 'Quietbench';

    const descriptions: Record<string, string> = {
      '/': 'Free, no-signup developer tools: JSON formatter, regex tester, cron builder, contrast checker & API tester. Runs in your browser.',
      '/json-formatter': 'Format, validate, and minify JSON data instantly in your browser. Supports tree view, configurable indentation, and file download. Free, no signup required.',
      '/regex-tester': 'Test regular expressions with live match highlighting, capture group inspection, and plain-English pattern explanations. Free browser-based regex tool.',
      '/cron-builder': 'Build and parse cron schedule expressions visually. See the next 5 execution times instantly. Free browser-based cron tool, no signup required.',
      '/contrast-checker': 'Check WCAG color contrast ratios with live previews and AA/AAA compliance results. Get auto-suggested passing colors. Free browser-based accessibility tool.',
      '/api-tester': 'Send HTTP requests (GET, POST, PUT, DELETE) directly from your browser. Inspect response headers, status codes, and JSON bodies. Free, no signup required.',
      '/json-formatter/common-errors': 'Learn the most common JSON syntax errors with examples and fixes. Validate your JSON instantly with our free tool.',
      '/json-formatter/json-object-must-be-str': 'Fix Python\'s TypeError: the JSON object must be str, bytes or bytearray, not X. Covers dict, list, file object, and API response cases with code examples.',
      '/json-formatter/trailing-comma-not-allowed': 'JSON doesn\'t allow trailing commas, even though JavaScript does. See the exact error messages in Python, Node, and browsers, and how to fix it.',
      '/regex-tester/cheat-sheet': 'A practical regex cheat sheet with patterns for email, URL, phone number, IP address, and hex colors. Test them instantly with our free Regex Tester.',
      '/cron-builder/syntax-explained': 'Understand cron syntax with simple explanations for every field. Includes special characters, common schedules, and examples. Build cron expressions with our free tool.',
      '/contrast-checker/aa-vs-aaa': 'Learn the difference between WCAG AA and AAA contrast standards with real examples. Check your colors instantly with our free contrast checker tool.',
      '/api-tester/what-is-cors': 'Learn how to fix the "No Access-Control-Allow-Origin header is present" console error, why your browser blocks CORS requests, and how to configure your server.',
    };

    const description = descriptions[location.pathname];
    let metaDesc = document.querySelector('meta[name="description"]');
    if (description) {
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    } else if (metaDesc) {
      metaDesc.setAttribute('content', 'Free developer tools, no signup required. Fast, client-side utilities that run instantly in your browser.');
    }
  }, [location]);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex flex-1 flex-col">
        <TopBar setMobileOpen={setMobileOpen} />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
        <footer className="border-t py-6 md:py-8 px-4 md:px-6">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Quietbench. Runs entirely in your browser.</p>
            <div className="flex gap-4">
              <Link to="/about" className="hover:text-primary transition-colors">About</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </div>
      <Toaster />
    </div>
  );
}
