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
      '/': 'Quietbench — Free Developer Tools: JSON Formatter, Regex Tester, Cron Builder & More',
      '/json-formatter': 'JSON Formatter - Quietbench',
      '/json-formatter/common-errors': 'Common JSON Syntax Errors and How to Fix Them',
      '/regex-tester': 'Regex Tester - Quietbench',
      '/regex-tester/cheat-sheet': 'Regex Cheat Sheet: Common Patterns Explained',
      '/cron-builder': 'Cron Builder - Quietbench',
      '/cron-builder/syntax-explained': 'Cron Syntax Explained: Every Field in Plain English',
      '/contrast-checker': 'Contrast Checker - Quietbench',
      '/contrast-checker/aa-vs-aaa': 'WCAG AA vs AAA Color Contrast: What\'s the Difference?',
      '/api-tester': 'API Tester - Quietbench',
      '/api-tester/what-is-cors': 'What is CORS and Why Does It Block API Requests?',
      '/about': 'About - Quietbench',
      '/contact': 'Contact - Quietbench',
      '/privacy-policy': 'Privacy Policy — Quietbench',
    };
    document.title = titles[location.pathname] || 'Quietbench';

    const descriptions: Record<string, string> = {
      '/': 'Free browser-based developer utilities. JSON formatter, regex tester, cron expression builder, WCAG contrast checker, and API tester. No signup, no tracking, runs entirely in your browser.',
      '/json-formatter/common-errors': 'Learn the most common JSON syntax errors with examples and fixes. Validate your JSON instantly with our free tool.',
      '/regex-tester/cheat-sheet': 'A practical regex cheat sheet with patterns for email, URL, phone number, IP address, and hex colors. Test them instantly with our free Regex Tester.',
      '/cron-builder/syntax-explained': 'Understand cron syntax with simple explanations for every field. Includes special characters, common schedules, and examples. Build cron expressions with our free tool.',
      '/contrast-checker/aa-vs-aaa': 'Learn the difference between WCAG AA and AAA contrast standards with real examples. Check your colors instantly with our free contrast checker tool.',
      '/api-tester/what-is-cors': 'CORS explained in plain English — why it happens, what the error means, and how to fix it. Test your APIs directly in the browser with our free API tester.',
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
