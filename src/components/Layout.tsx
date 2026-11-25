import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Toaster } from './Toaster';

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Normalize the path so '/json-formatter/' and '/json-formatter' resolve the
    // same metadata. Canonicalization already strips/adds trailing slashes; the
    // lookups below must not miss just because of one.
    const pathname = location.pathname.replace(/\/+$/, '') || '/';
    const titles: Record<string, string> = {
      '/': 'Quietbench — Free Developer Utilities',
      '/json-formatter': 'JSON Formatter - Quietbench',
      '/json-formatter/common-errors': 'Common JSON Syntax Errors and How to Fix Them',
      '/json-formatter/json-object-must-be-str': 'Fix: JSON object must be str, bytes or bytearray',
      '/json-formatter/trailing-comma-not-allowed': 'Trailing Comma in JSON: Why It\'s Invalid (RFC 8259)',
      '/regex-tester': 'Regex Tester - Quietbench',
      '/regex-tester/cheat-sheet': 'Regex Cheat Sheet: Common Patterns Explained',
      '/regex-tester/invalid-regular-expression': '"Invalid Regular Expression": Common Causes and How to Fix Each One',
      '/cron-builder': 'Cron Builder - Quietbench',
      '/cron-builder/syntax-explained': 'Cron Job Schedule Format Explained — 6-Field Crontab Syntax',
      '/cron-builder/every-5-minutes': 'Cron Expression for Every 5 Minutes (and Every N Minutes)',
      '/cron-builder/cron-job-not-running': 'Cron Job Not Running: A Practical Debugging Checklist',
      '/contrast-checker': 'Contrast Checker - Quietbench',
      '/contrast-checker/aa-vs-aaa': 'WCAG AA vs AAA Color Contrast: What\'s the Difference?',
      '/contrast-checker/wcag-contrast-ratio-formula': 'The WCAG Contrast Ratio Formula, Explained Step by Step',
      '/contrast-checker/failed-contrast-fix': 'Failed a Contrast Check? Here\'s How to Fix It',
      '/api-tester': 'API Tester - Quietbench',
      '/api-tester/what-is-cors': '"No \'Access-Control-Allow-Origin\' header is present" — what it means and how to fix it',
      '/env-to-yaml': '.env to Docker Compose & Kubernetes YAML Converter | Quietbench',
      '/env-to-yaml/secret-vs-configmap': 'Kubernetes Secret vs ConfigMap: What Goes Where',
      '/env-to-yaml/docker-compose-env-file-vs-environment': 'Docker Compose: env_file vs environment Explained',
      '/guides': 'Developer Reference Guides & Debugging Tutorials — Quietbench',
      '/about': 'About - Quietbench',
      '/contact': 'Contact - Quietbench',
      '/privacy-policy': 'Privacy Policy — Quietbench',
      '/terms': 'Terms of Service — Quietbench',
    };
    const isKnownRoute = Boolean(titles[pathname]);
    const title = titles[pathname] || '404: Page Not Found — Quietbench';
    document.title = title;

    const descriptions: Record<string, string> = {
      '/': 'Free, no-signup developer tools: JSON formatter, regex tester, cron builder, contrast checker & API tester. Runs in your browser.',
      '/json-formatter': 'Format, validate, and minify JSON data instantly in your browser. Supports tree view, configurable indentation, and file download. Free, no signup required.',
      '/regex-tester': 'Test regular expressions with live match highlighting, capture group inspection, and plain-English pattern explanations. Free browser-based regex tool.',
      '/cron-builder': 'Build and parse cron schedule expressions visually. See the next 5 execution times instantly. Free browser-based cron tool, no signup required.',
      '/contrast-checker': 'Check WCAG color contrast ratios with live previews and AA/AAA compliance results. Get auto-suggested passing colors. Free browser-based accessibility tool.',
      '/api-tester': 'Send HTTP requests (GET, POST, PUT, DELETE) directly from your browser. Inspect response headers, status codes, and JSON bodies. Free, no signup required.',
      '/env-to-yaml': 'Convert .env to Docker Compose environment blocks, Kubernetes ConfigMaps, and base64-encoded Secrets with automatic secret detection. Free client-side tool.',
      '/json-formatter/common-errors': 'Learn the most common JSON syntax errors with examples and fixes. Validate your JSON instantly with our free tool.',
      '/json-formatter/json-object-must-be-str': 'Fix Python\'s TypeError: the JSON object must be str, bytes or bytearray, not X. Covers dict, list, file object, and API response cases with code examples.',
      '/json-formatter/trailing-comma-not-allowed': 'JSON doesn\'t allow trailing commas, even though JavaScript does. See the exact error messages in Python, Node, and browsers, and how to fix it.',
      '/regex-tester/cheat-sheet': 'A practical regex cheat sheet with patterns for email, URL, phone number, IP address, and hex colors. Test them instantly with our free Regex Tester.',
      '/regex-tester/invalid-regular-expression': 'Fix "SyntaxError: Invalid regular expression" and similar errors in JavaScript, Python, Java, and .NET. Covers unescaped characters, unbalanced groups, and bad quantifiers.',
      '/cron-builder/syntax-explained': 'Learn the cron job schedule format, crontab syntax, and cron table structure. See 5-field and 6-field cron formats with concrete examples.',
      '/cron-builder/every-5-minutes': 'The cron expression for every 5 minutes is */5 * * * *. Covers the step-value syntax, common intervals, and mistakes to avoid when scheduling cron jobs.',
      '/cron-builder/cron-job-not-running': 'Step-by-step diagnostic checklist covering minimal cron PATH environments, missing trailing newlines, unescaped percent symbols, and syslog inspection.',
      '/contrast-checker/aa-vs-aaa': 'Learn the difference between WCAG AA and AAA contrast standards with real examples. Check your colors instantly with our free contrast checker tool.',
      '/contrast-checker/wcag-contrast-ratio-formula': 'How is WCAG contrast ratio calculated? A step-by-step breakdown of the relative luminance formula, with a worked example and the AA/AAA thresholds.',
      '/contrast-checker/failed-contrast-fix': 'How to fix a failed WCAG contrast check: darken or lighten colors, qualify for the large-text threshold, add backgrounds, and verify with our free checker.',
      '/api-tester/what-is-cors': 'Learn how to fix the "No Access-Control-Allow-Origin header is present" console error, why your browser blocks CORS requests, and how to configure your server.',
      '/env-to-yaml/secret-vs-configmap': 'Understand the difference between Kubernetes ConfigMaps and Secrets, base64 encoding mechanics, security implications, and automated key sensitivity detection.',
      '/env-to-yaml/docker-compose-env-file-vs-environment': 'Detailed analysis of Docker Compose configuration mechanics, variable precedence, .env interpolation vs container runtime injection, and quoting rules.',
      '/guides': 'In-depth technical guides, crontab syntax rules, regex patterns, WCAG contrast formulas, and container configuration tutorials. Free and open source.',
      '/about': 'Quietbench is a collection of 5 free, privacy-first developer utilities—including formatting, regex, cron, accessibility, and API testing tools.',
      '/contact': 'Get in touch with the Quietbench team. We welcome your feedback, bug reports, and suggestions for improving our client-side developer tools.',
      '/privacy-policy': 'Quietbench is a 100% serverless, local-first site. All tools run entirely in your browser; we never collect, store, or transmit your data.',
      '/terms': 'The terms of service for Quietbench: free, browser-based developer tools provided as-is, with no warranty and no user accounts.',
    };

    const description = descriptions[pathname] || 'The page you requested does not exist on Quietbench. Browse our free, browser-based developer tools instead.';
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Robots tag: noindex for unknown routes (404)
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!isKnownRoute) {
      if (!metaRobots) {
        metaRobots = document.createElement('meta');
        metaRobots.setAttribute('name', 'robots');
        document.head.appendChild(metaRobots);
      }
      metaRobots.setAttribute('content', 'noindex, follow');
    } else if (metaRobots) {
      metaRobots.remove();
    }

    // Set canonical link tag (only for valid known routes)
    const SITE_URL = 'https://quietbench.dev';
    const canonicalPath = location.pathname === '/'
      ? '/'
      : `${location.pathname.replace(/\/+$/, '')}/`;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (isKnownRoute) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    } else if (canonicalLink) {
      canonicalLink.remove();
    }

    // Set Open Graph & Twitter Card tags
    const metaTags = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://quietbench.dev/og-image.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ];

    metaTags.forEach(tag => {
      let element: Element | null = null;
      if ('property' in tag) {
        element = document.querySelector(`meta[property="${tag.property}"]`);
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute('property', tag.property);
          document.head.appendChild(element);
        }
      } else {
        element = document.querySelector(`meta[name="${tag.name}"]`);
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute('name', tag.name);
          document.head.appendChild(element);
        }
      }
      element.setAttribute('content', tag.content);
    });

    // Inject/replace structured JSON-LD data (uses normalized `pathname` from above)
    let schemaData: any = null;

    if (pathname === '/') {
      schemaData = [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Quietbench",
          "url": "https://quietbench.dev/"
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Quietbench",
          "url": "https://quietbench.dev/"
        }
      ];
    } else if ([
      '/json-formatter',
      '/regex-tester',
      '/cron-builder',
      '/contrast-checker',
      '/api-tester',
      '/env-to-yaml'
    ].includes(pathname)) {
      const toolNameMap: Record<string, string> = {
        '/json-formatter': 'JSON Formatter',
        '/regex-tester': 'Regex Tester',
        '/cron-builder': 'Cron Builder',
        '/contrast-checker': 'Contrast Checker',
        '/api-tester': 'API Tester',
        '/env-to-yaml': '.env to Docker Compose & Kubernetes YAML Converter'
      };
      schemaData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": toolNameMap[pathname] || title,
        "url": canonicalUrl,
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Any",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": description
      };
    } else if ([
      '/json-formatter/common-errors',
      '/json-formatter/json-object-must-be-str',
      '/json-formatter/trailing-comma-not-allowed',
      '/regex-tester/cheat-sheet',
      '/regex-tester/invalid-regular-expression',
      '/cron-builder/syntax-explained',
      '/cron-builder/every-5-minutes',
      '/cron-builder/cron-job-not-running',
      '/contrast-checker/aa-vs-aaa',
      '/contrast-checker/wcag-contrast-ratio-formula',
      '/contrast-checker/failed-contrast-fix',
      '/api-tester/what-is-cors',
      '/env-to-yaml/secret-vs-configmap',
      '/env-to-yaml/docker-compose-env-file-vs-environment'
    ].includes(pathname)) {
      let parentPath = '';
      let parentName = '';
      if (pathname.startsWith('/json-formatter/')) {
        parentPath = '/json-formatter';
        parentName = 'JSON Formatter';
      } else if (pathname.startsWith('/regex-tester/')) {
        parentPath = '/regex-tester';
        parentName = 'Regex Tester';
      } else if (pathname.startsWith('/cron-builder/')) {
        parentPath = '/cron-builder';
        parentName = 'Cron Builder';
      } else if (pathname.startsWith('/contrast-checker/')) {
        parentPath = '/contrast-checker';
        parentName = 'Contrast Checker';
      } else if (pathname.startsWith('/api-tester/')) {
        parentPath = '/api-tester';
        parentName = 'API Tester';
      } else if (pathname.startsWith('/env-to-yaml/')) {
        parentPath = '/env-to-yaml';
        parentName = '.env to YAML';
      }

      schemaData = [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": title,
          "description": description,
          "url": canonicalUrl,
          "mainEntityOfPage": canonicalUrl,
          "author": {
            "@type": "Organization",
            "name": "Quietbench"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Quietbench",
            "logo": {
              "@type": "ImageObject",
              "url": "https://quietbench.dev/og-image.png"
            }
          }
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://quietbench.dev/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": parentName,
              "item": `https://quietbench.dev${parentPath}/`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": title,
              "item": canonicalUrl
            }
          ]
        }
      ];
    } else if ([
      '/about',
      '/contact',
      '/privacy-policy',
      '/terms',
      '/guides'
    ].includes(pathname)) {
      schemaData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": title,
        "description": description,
        "url": canonicalUrl
      };
    }

    let jsonLdScript = document.querySelector('script[data-seo-jsonld]');
    if (schemaData) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.setAttribute('type', 'application/ld+json');
        jsonLdScript.setAttribute('data-seo-jsonld', 'true');
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(schemaData);
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }

    // ── AdSense Auto Ads: load only on content-rich pages (skip during prerender) ──
    const AD_EXCLUDED = [
      '/',              // thin homepage
      '/about',         // thin static
      '/contact',       // legal/utility
      '/terms',         // legal
      '/privacy-policy', // legal
      '/regex-tester',  // thin tool
      '/cron-builder',  // thin tool
      '/contrast-checker', // thin tool
      '/api-tester',    // thin tool
    ];
    const isPrerender = typeof window !== 'undefined' && Boolean((window as any).__PRERENDER__);
    const adsAllowed = isKnownRoute && !AD_EXCLUDED.includes(pathname) && !isPrerender;
    const AD_SCRIPT_ID = 'adsense-autoads';
    const AD_SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7614332685309006';
    const existingAdScript = document.getElementById(AD_SCRIPT_ID) as HTMLScriptElement | null;

    if (adsAllowed && !existingAdScript) {
      const s = document.createElement('script');
      s.id = AD_SCRIPT_ID;
      s.async = true;
      s.src = AD_SRC;
      s.crossOrigin = 'anonymous';
      document.head.appendChild(s);
    } else if (!adsAllowed && existingAdScript) {
      existingAdScript.remove();
      // Hide any Auto-Ads injected slots so they don't linger after navigation
      document.querySelectorAll('ins.adsbygoogle').forEach(el => {
        (el as HTMLElement).style.display = 'none';
      });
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
              <Link to="/guides/" className="hover:text-primary transition-colors">Guides</Link>
              <Link to="/about/" className="hover:text-primary transition-colors">About</Link>
              <Link to="/contact/" className="hover:text-primary transition-colors">Contact</Link>
              <Link to="/privacy-policy/" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms/" className="hover:text-primary transition-colors">Terms</Link>
            </div>
          </div>
        </footer>
      </div>
      <Toaster />
    </div>
  );
}
