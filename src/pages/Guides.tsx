import { Link } from 'react-router-dom';
import {
  BookOpen,
  Braces,
  Regex,
  Clock,
  Contrast,
  Globe,
  FileCode,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface GuideItem {
  title: string;
  slug: string;
  description: string;
  readTime: string;
}

interface GuideGroup {
  toolName: string;
  toolSlug: string;
  icon: typeof Braces;
  summary: string;
  guides: GuideItem[];
}

const GUIDE_GROUPS: GuideGroup[] = [
  {
    toolName: 'JSON Formatter & Validator',
    toolSlug: '/json-formatter/',
    icon: Braces,
    summary: 'Master JSON syntax rules, debug tricky parser exceptions, and understand strict RFC 8259 specifications.',
    guides: [
      {
        title: 'Common JSON Syntax Errors and How to Fix Them',
        slug: '/json-formatter/common-errors/',
        description: 'Diagnose and resolve unexpected tokens, unquoted keys, single quotes, and parsing failures across Python, Node.js, and browser engines.',
        readTime: '4 min read',
      },
      {
        title: 'Fix: JSON object must be str, bytes or bytearray',
        slug: '/json-formatter/json-object-must-be-str/',
        description: 'Resolve Python\'s common TypeError when passing dictionaries, lists, or file streams directly into json.loads() instead of json.load() or json.dumps().',
        readTime: '5 min read',
      },
      {
        title: 'Trailing Comma in JSON: Why It\'s Invalid (RFC 8259)',
        slug: '/json-formatter/trailing-comma-not-allowed/',
        description: 'Learn why JavaScript objects permit trailing commas while standard JSON grammar strictly forbids them, and how to prevent parser breakages.',
        readTime: '5 min read',
      },
    ],
  },
  {
    toolName: 'Regex Tester & Debugger',
    toolSlug: '/regex-tester/',
    icon: Regex,
    summary: 'Deconstruct regular expression patterns, debug syntax exceptions, and test match groups with confidence.',
    guides: [
      {
        title: 'Regex Cheat Sheet: Common Patterns Explained',
        slug: '/regex-tester/cheat-sheet/',
        description: 'Quick reference for character classes, quantifiers, lookarounds, and battle-tested patterns for emails, URLs, IP addresses, and phone numbers.',
        readTime: '4 min read',
      },
      {
        title: '"Invalid Regular Expression": Common Causes and How to Fix Each One',
        slug: '/regex-tester/invalid-regular-expression/',
        description: 'Debug syntax errors including unmatched parentheses, invalid range quantifiers, unescaped delimiters, and lookbehind browser compatibility issues.',
        readTime: '6 min read',
      },
    ],
  },
  {
    toolName: 'Cron Schedule Builder',
    toolSlug: '/cron-builder/',
    icon: Clock,
    summary: 'Understand crontab timing syntax, step values, timezone differences, and silent job execution failures.',
    guides: [
      {
        title: 'Cron Job Schedule Format Explained — 6-Field Crontab Syntax',
        slug: '/cron-builder/syntax-explained/',
        description: 'Complete breakdown of the 5-field standard and 6-field extended cron syntax, step values, wildcards, ranges, and special frequency strings.',
        readTime: '6 min read',
      },
      {
        title: 'Cron Expression for Every 5 Minutes (and Every N Minutes)',
        slug: '/cron-builder/every-5-minutes/',
        description: 'Understand step expressions (*/5 * * * *), common schedule intervals, and how to avoid standard crontab timing pitfalls.',
        readTime: '4 min read',
      },
      {
        title: 'Cron Job Not Running: A Practical Debugging Checklist',
        slug: '/cron-builder/cron-job-not-running/',
        description: 'Step-by-step diagnostic checklist covering minimal cron PATH environments, missing trailing newlines, unescaped % symbols, and syslog inspection.',
        readTime: '7 min read',
      },
    ],
  },
  {
    toolName: 'WCAG Contrast Checker',
    toolSlug: '/contrast-checker/',
    icon: Contrast,
    summary: 'Build accessible interfaces, calculate relative luminance, and meet WCAG 2.1 Level AA and AAA standards.',
    guides: [
      {
        title: 'WCAG AA vs AAA Color Contrast: What\'s the Difference?',
        slug: '/contrast-checker/aa-vs-aaa/',
        description: 'Detailed comparison of Level AA (4.5:1 / 3:1) and Level AAA (7:1 / 4.5:1) accessibility criteria, large text definitions, and UI component standards.',
        readTime: '4 min read',
      },
      {
        title: 'The WCAG Contrast Ratio Formula, Explained Step by Step',
        slug: '/contrast-checker/wcag-contrast-ratio-formula/',
        description: 'Mathematical breakdown of relative luminance (L = 0.2126R + 0.7152G + 0.0722B) and the (L1 + 0.05) / (L2 + 0.05) ratio formula.',
        readTime: '5 min read',
      },
      {
        title: 'Failed a Contrast Check? Here\'s How to Fix It',
        slug: '/contrast-checker/failed-contrast-fix/',
        description: 'Practical techniques for fixing failing color pairs, adjusting lightness/saturation, utilizing large text thresholds, and maintaining brand identity.',
        readTime: '4 min read',
      },
    ],
  },
  {
    toolName: 'API & HTTP Tester',
    toolSlug: '/api-tester/',
    icon: Globe,
    summary: 'Understand browser networking constraints, cross-origin security headers, and HTTP payload handling.',
    guides: [
      {
        title: '"No Access-Control-Allow-Origin header is present" — What It Means and How to Fix It',
        slug: '/api-tester/what-is-cors/',
        description: 'Deep dive into the Same-Origin Policy, CORS preflight OPTIONS requests, and server configuration examples for Express, Nginx, and FastAPI.',
        readTime: '5 min read',
      },
    ],
  },
  {
    toolName: '.env to YAML Converter',
    toolSlug: '/env-to-yaml/',
    icon: FileCode,
    summary: 'Safely translate environment files into production-ready Kubernetes manifests and Docker Compose configurations.',
    guides: [
      {
        title: 'Kubernetes Secret vs ConfigMap: What Goes Where',
        slug: '/env-to-yaml/secret-vs-configmap/',
        description: 'Understand the architectural distinction between ConfigMaps and Secrets, why base64 is not encryption, and how automated key sensitivity detection works.',
        readTime: '7 min read',
      },
      {
        title: 'Docker Compose: env_file vs environment',
        slug: '/env-to-yaml/docker-compose-env-file-vs-environment/',
        description: 'Detailed analysis of Compose configuration mechanics, variable precedence, .env interpolation vs container runtime injection, and quoting rules.',
        readTime: '7 min read',
      },
    ],
  },
];

export function Guides() {
  const allGuides = GUIDE_GROUPS.flatMap((group) =>
    group.guides.map((g) => ({
      ...g,
      category: group.toolName,
      toolSlug: group.toolSlug,
    }))
  );

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Quietbench Developer Guides',
    description:
      'In-depth technical guides, debugging walkthroughs, and reference articles for developers working with JSON, regular expressions, cron schedules, WCAG accessibility, HTTP networking, and container configurations.',
    numberOfItems: allGuides.length,
    itemListElement: allGuides.map((guide, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: guide.title,
      url: `https://quietbench.dev${guide.slug}`,
      description: guide.description,
    })),
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-10 py-4">
      {/* Header & Architecture Introduction */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider">
          <BookOpen size={16} />
          <span>Knowledge Base &amp; Technical Reference</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Developer Reference Guides &amp; Debugging Tutorials
        </h1>
        <div className="text-base text-muted-foreground leading-relaxed flex flex-col gap-3">
          <p>
            Welcome to the Quietbench technical guides index. Quietbench tools are engineered to execute zero-latency, client-side operations directly in your browser. However, interactive tools are only half the equation when troubleshooting complex production issues. Understanding <em>why</em> a syntax error occurs, <em>how</em> a standard is specified, or <em>what</em> an operating system daemon expects under the hood is critical to preventing bugs before they reach your deployment pipeline.
          </p>
          <p>
            Each guide in this directory is written specifically for working software engineers, DevOps practitioners, and frontend developers. You will find exhaustive explanations grounded in official specifications (such as RFC 8259 for JSON, WCAG 2.1 for color contrast, and POSIX/Vixie standards for cron execution), real error messages encountered in runtime environments, concrete code fixes, and practical architecture comparisons.
          </p>
          <p>
            Every tutorial pairs directly with its corresponding interactive utility on Quietbench. Whether you need to validate a fixed JSON payload, test a resolved regex pattern, simulate upcoming cron schedules, or convert sanitized environment variables into Kubernetes YAML manifests, you can seamlessly jump between deep-dive explanations and browser-based tooling.
          </p>
        </div>
      </div>

      {/* Guide Categories */}
      <div className="flex flex-col gap-10">
        {GUIDE_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <section
              key={group.toolSlug}
              className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-6"
            >
              {/* Category Title & Tool Link */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-sans text-foreground">
                      {group.toolName}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {group.summary}
                    </p>
                  </div>
                </div>
                <Link
                  to={group.toolSlug}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0"
                >
                  Open Tool
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Guides List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.guides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={guide.slug}
                    className="group border rounded-lg p-4 bg-muted/20 hover:bg-muted/40 hover:border-primary/40 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {guide.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-2 border-t border-border/50">
                      <span className="font-medium">{guide.readTime}</span>
                      <span className="text-primary font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Read guide <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Quality Standards & Trust Note */}
      <div className="bg-muted/30 border border-dashed rounded-xl p-6 flex flex-col gap-3">
        <h3 className="text-sm font-bold font-sans text-foreground flex items-center gap-2">
          <CheckCircle2 size={16} className="text-primary" />
          Our Editorial &amp; Technical Standards
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          All Quietbench guides are created without generic filler, automated spinning, or unsubstantiated claims. Every code block, formula calculation, and error string is verified against actual language compilers, runtime engines, and official RFC standards. If you spot an inaccuracy or wish to suggest a topic, reach out via our contact page.
        </p>
      </div>

      {/* ItemList JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListSchema),
        }}
      />
    </div>
  );
}
