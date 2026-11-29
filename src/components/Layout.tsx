import { useState, useEffect, Suspense } from 'react';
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
      '/': 'Free Developer Utilities and Online Tools | Quietbench',
      '/json-formatter': 'JSON Formatter & Validator Online - Free | Quietbench',
      '/json-formatter/common-errors': 'Common JSON Syntax Errors & How to Fix Them | Quietbench',
      '/json-formatter/json-object-must-be-str': 'Fix: JSON Object Must Be Str, Bytes or Bytearray | Guide',
      '/json-formatter/trailing-comma-not-allowed': 'Trailing Comma in JSON: Why It\'s Invalid (RFC 8259)',
      '/regex-tester': 'Regex Tester & Debugger with Match Highlighting | Free',
      '/regex-tester/cheat-sheet': 'Regular Expression Regex Cheat Sheet & Patterns | Guide',
      '/regex-tester/invalid-regular-expression': 'Fix Invalid Regular Expression Syntax Errors | Quietbench',
      '/cron-builder': 'Cron Schedule Expression Builder & Crontab Generator',
      '/cron-builder/syntax-explained': 'Crontab Syntax Explained: 5-Field & 6-Field Format Guide',
      '/cron-builder/every-5-minutes': 'Cron Expression for Every 5 Minutes & Intervals | Guide',
      '/cron-builder/cron-job-not-running': 'Cron Job Not Running: Diagnostic & Debugging Checklist',
      '/contrast-checker': 'WCAG Color Contrast Checker Online - AA & AAA | Free',
      '/contrast-checker/aa-vs-aaa': 'WCAG AA vs AAA Color Contrast: Standards & Differences',
      '/contrast-checker/wcag-contrast-ratio-formula': 'WCAG Contrast Ratio Formula & Relative Luminance Math',
      '/contrast-checker/failed-contrast-fix': 'How to Fix Failed Color Contrast Checks: WCAG Guide',
      '/api-tester': 'Online HTTP API Tester: Send Requests Directly | Free',
      '/api-tester/what-is-cors': 'Fix No Access-Control-Allow-Origin CORS Error | Guide',
      '/env-to-yaml': '.env to Docker Compose & Kubernetes YAML Converter',
      '/env-to-yaml/secret-vs-configmap': 'Kubernetes Secret vs ConfigMap: Architecture & Security',
      '/env-to-yaml/docker-compose-env-file-vs-environment': 'Docker Compose env_file vs environment: Precedence Guide',
      '/guides': 'Developer Reference Guides & Tutorials | Quietbench',
      '/about': 'About Quietbench: Privacy-First Client-Side Utilities',
      '/contact': 'Contact Quietbench: Feedback, Bug Reports & Support',
      '/privacy-policy': 'Quietbench Privacy Policy: How Your Data Is Handled',
      '/terms': 'Terms of Service & Usage Conditions for Quietbench',
    };
    const isKnownRoute = Boolean(titles[pathname]);
    const title = titles[pathname] || '404: Page Not Found — Quietbench';
    document.title = title;

    const descriptions: Record<string, string> = {
      '/': 'Free browser-based developer tools. Tool inputs are processed locally and not uploaded to our servers; API Tester requests go directly to chosen endpoints.',
      '/json-formatter': 'Format, validate, and minify JSON data instantly in your browser. Features tree view, syntax error detection, and indentation control without server uploads.',
      '/regex-tester': 'Test regular expressions with real-time match highlighting, capture group inspection, and pattern breakdowns. Fast, client-side regex debugger in browser.',
      '/cron-builder': 'Build, validate, and parse cron schedule expressions visually. Preview the next 5 upcoming execution times in your browser. Free crontab generator online.',
      '/contrast-checker': 'Check color contrast ratios against WCAG 2.1 Level AA and AAA standards. Test text and UI components with live previews and auto-suggested passing colors.',
      '/api-tester': 'Send HTTP requests directly from your browser to the endpoints you enter. Review status, headers, and response data; each request goes to that endpoint.',
      '/env-to-yaml': 'Convert .env files to Docker Compose and Kubernetes ConfigMap or Secret YAML manifests. Features automated sensitive key detection and browser-side base64.',
      '/json-formatter/common-errors': 'Diagnose and fix common JSON syntax errors: unquoted keys, single quotes, trailing commas, and formatting bugs across Python, Node.js, and web browsers.',
      '/json-formatter/json-object-must-be-str': 'Fix Python\'s TypeError: the JSON object must be str, bytes or bytearray, not dict. Covers json.loads() vs json.load() and request parsing with code fixes.',
      '/json-formatter/trailing-comma-not-allowed': 'Understand why RFC 8259 strictly forbids trailing commas in JSON. Compare JavaScript object literals with JSON rules and resolve parser breakages cleanly.',
      '/regex-tester/cheat-sheet': 'Essential regex cheat sheet covering character classes, quantifiers, lookarounds, and tested patterns for emails, URLs, IP addresses, and phone numbers.',
      '/regex-tester/invalid-regular-expression': 'Fix SyntaxError: Invalid regular expression in JavaScript, Python, and Java. Debug unescaped delimiters, unmatched brackets, and invalid quantifiers easily.',
      '/cron-builder/syntax-explained': 'Learn the crontab syntax format for Unix and Quartz cron jobs. Complete guide to 5-field and 6-field schedules with step values, wildcards, and examples.',
      '/cron-builder/every-5-minutes': 'Master the */5 * * * * cron expression for every 5 minutes. Learn crontab step-value syntax, common interval patterns, and timing pitfalls to avoid.',
      '/cron-builder/cron-job-not-running': 'Troubleshoot crontab jobs that fail silently. Step-by-step checklist covering minimal PATH environments, permissions, missing newlines, and syslog checks.',
      '/contrast-checker/aa-vs-aaa': 'Compare WCAG Level AA (4.5:1) and AAA (7:1) accessibility criteria. Learn large text rules, non-text UI contrast requirements, and compliance strategies.',
      '/contrast-checker/wcag-contrast-ratio-formula': 'Step-by-step mathematical breakdown of the WCAG contrast ratio formula. Calculate relative luminance from sRGB values and verify passing AA/AAA thresholds.',
      '/contrast-checker/failed-contrast-fix': 'Actionable steps to fix failing WCAG color contrast ratios. Learn how to tweak HSL lightness, leverage large-text criteria, and preserve brand aesthetics.',
      '/api-tester/what-is-cors': 'Fix the No Access-Control-Allow-Origin browser CORS error. Understand preflight OPTIONS requests and configure Express, Nginx, or FastAPI cleanly.',
      '/env-to-yaml/secret-vs-configmap': 'Understand the key differences between Kubernetes ConfigMaps and Secrets. Compare base64 storage, RBAC protection, encryption at rest, and practical usage.',
      '/env-to-yaml/docker-compose-env-file-vs-environment': 'Learn the differences between Docker Compose env_file and environment directives. Understand variable interpolation, runtime precedence, and syntax rules.',
      '/guides': 'Comprehensive technical guides and tutorials for developers. Practical breakdowns of JSON syntax, regular expressions, crontab schedules, and WCAG standards.',
      '/about': 'Learn about Quietbench and our browser-based developer tools. Built for fast everyday workflows where tool input is processed locally on your own device.',
      '/contact': 'Get in touch with the creator of Quietbench. Submit bug reports, feature requests, and feedback for our client-side browser developer tools.',
      '/privacy-policy': 'Learn how Quietbench handles tool inputs, browser storage, Google AdSense cookies, and Cloudflare Pages hosting logs in this privacy policy.',
      '/terms': 'Terms of Service for Quietbench. Understand terms of use, licensing, and limitations for our free, browser-based client-side developer utilities.',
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
          <Suspense fallback={<div className="min-h-32" aria-busy="true" aria-label="Loading page" />}>
            <Outlet />
          </Suspense>
        </main>
        <footer className="border-t py-6 md:py-8 px-4 md:px-6">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 Quietbench. Tool inputs are processed in your browser.</p>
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
