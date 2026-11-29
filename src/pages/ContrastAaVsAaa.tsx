import { Link } from 'react-router-dom';
import { Contrast, ArrowRight, Eye, AlertTriangle, HelpCircle, BookOpen, Layers, CheckCircle2, ShieldCheck } from 'lucide-react';

export function ContrastAaVsAaa() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Contrast size={16} />
          <span>A11y Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          WCAG AA vs AAA: Contrast Ratios Explained
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          The Web Content Accessibility Guidelines (WCAG) establish international digital accessibility benchmarks developed by the W3C. Color contrast is fundamental to ensuring digital content is legible for people with low vision, age-related vision loss, or color vision deficiencies. This guide explains the exact differences between Level AA and Level AAA compliance, how ratios are calculated, and how to choose the right standard for your design system.
        </p>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: Overview */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <Layers className="text-primary" size={20} />
            Understanding the WCAG Compliance Levels
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            WCAG categorizes accessibility guidelines into three successive tiers: <strong>Level A</strong> (minimal compliance, though text contrast is not regulated at this level), <strong>Level AA</strong> (the legal and industry standard for public web applications), and <strong>Level AAA</strong> (the highest accessibility standard for dedicated specialized interfaces). For visual color contrast, Level AA and Level AAA define distinct numerical contrast ratios between foreground text and its background.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: Contrast Ratios Table & Comparison */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <CheckCircle2 className="text-primary" size={20} />
            Contrast Thresholds: AA vs. AAA
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AA Column */}
            <div className="border rounded-xl p-5 bg-muted/20 flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Level AA (Legal &amp; Commercial Baseline)</span>
              <h3 className="text-2xl font-bold text-foreground">Level AA Standards</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Required by international regulations (ADA Title II/III, Section 508, EU EN 301 549) for all public web interfaces:
              </p>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4 mt-1">
                <li>
                  <strong className="text-foreground">Normal Body Text</strong> (&lt; 18pt / 24px regular or &lt; 14pt / 18.66px bold): Minimum <strong>4.5:1</strong> ratio.
                </li>
                <li>
                  <strong className="text-foreground">Large Text</strong> (&ge; 18pt / 24px regular or &ge; 14pt / 18.66px bold): Minimum <strong>3:1</strong> ratio.
                </li>
                <li>
                  <strong className="text-foreground">User Interface Components &amp; Icons</strong> (WCAG 2.1 SC 1.4.11): Minimum <strong>3:1</strong> against adjacent background colors for input borders, check boxes, and button states.
                </li>
              </ul>
            </div>

            {/* AAA Column */}
            <div className="border rounded-xl p-5 bg-muted/20 flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">Level AAA (Enhanced Accessibility Standard)</span>
              <h3 className="text-2xl font-bold text-foreground">Level AAA Standards</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The highest tier of legibility, recommended for reading-heavy portals, medical records, and senior-focused software:
              </p>
              <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4 mt-1">
                <li>
                  <strong className="text-foreground">Normal Body Text</strong> (&lt; 18pt / 24px regular or &lt; 14pt / 18.66px bold): Minimum <strong>7:1</strong> ratio.
                </li>
                <li>
                  <strong className="text-foreground">Large Text</strong> (&ge; 18pt / 24px regular or &ge; 14pt / 18.66px bold): Minimum <strong>4.5:1</strong> ratio.
                </li>
                <li>
                  <strong className="text-foreground">UI Components &amp; Graphics</strong>: While WCAG does not formally define a higher tier for non-text contrast under AAA, maintaining <strong>4.5:1</strong> or higher is standard best practice.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: The Luminance Formula Math */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <BookOpen className="text-primary" size={20} />
            How Contrast Ratios Are Calculated
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The WCAG contrast ratio is calculated using the relative luminance of two colors. Relative luminance ($L$) ranges from 0.0 for pure black (<code className="bg-muted px-1 rounded font-mono">#000000</code>) to 1.0 for pure white (<code className="bg-muted px-1 rounded font-mono">#FFFFFF</code>), calculated using gamma-corrected sRGB coordinates:
          </p>

          <div className="bg-muted/40 p-4 rounded-lg border font-mono text-xs text-foreground space-y-2">
            <div><strong>Relative Luminance:</strong> L = 0.2126 * R + 0.7152 * G + 0.0722 * B</div>
            <div><strong>Contrast Ratio Formula:</strong> (L1 + 0.05) / (L2 + 0.05)</div>
            <div className="text-muted-foreground font-sans text-xs pt-1">
              Where <strong>L1</strong> is the relative luminance of the lighter color, and <strong>L2</strong> is the relative luminance of the darker color. The addition of 0.05 prevents division by zero and offsets ambient light reflection on physical screens.
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Want to see the step-by-step color space transformations? Read our in-depth{' '}
            <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-semibold">
              WCAG Contrast Ratio Formula Guide
            </Link>
            .
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 4: Real-World Color Examples */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <Eye className="text-primary" size={20} />
            Real-World Color Pairings in Production
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Example 1 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-[#0f172a] text-[#f8fafc]">
                Slate 900 / Slate 50
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-green-600 dark:text-green-400">18.2:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Compliance:</span> <span>Passes AA &amp; AAA (All Sizes)</span></div>
              </div>
            </div>

            {/* Example 2 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-[#0284c7] text-white">
                Sky Blue 600 / White
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-primary">4.68:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Compliance:</span> <span>Passes AA; Passes AAA Large Only</span></div>
              </div>
            </div>

            {/* Example 3 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-white text-[#94a3b8]">
                Slate 400 / White
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-destructive">2.44:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Compliance:</span> <span>Fails Both AA &amp; AAA</span></div>
              </div>
            </div>

          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Common Accessibility Design Mistakes */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <AlertTriangle className="text-primary" size={20} />
            Common Contrast Mistakes to Avoid
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">1. Muted Placeholder Text in Form Fields</strong>
              <p className="leading-relaxed">
                Many popular CSS frameworks style input placeholder text using light gray (such as <code className="bg-muted px-1 rounded font-mono">#9ca3af</code> or <code className="bg-muted px-1 rounded font-mono">#cbd5e1</code>), which falls well below the 4.5:1 threshold on white backgrounds. Always ensure placeholder labels achieve adequate contrast or use floating label patterns.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">2. Low-Contrast Active Focus Indicators</strong>
              <p className="leading-relaxed">
                WCAG 2.1 SC 1.4.11 requires that focus outlines have at least a 3:1 contrast ratio against the background. Using faint browser defaults or removing outlines with <code className="bg-muted px-1 rounded font-mono">outline: none</code> without a high-contrast replacement fails compliance audits.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">3. Inverted Themes Without Contrast Testing</strong>
              <p className="leading-relaxed">
                When converting a light theme to dark mode, simply inverting color values often produces vibrant saturation combinations that strain eyes or muted text that drops below 4.5:1. Always verify both modes independently.
              </p>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-sm">4. Relying on Color Alone for Error States</strong>
              <p className="leading-relaxed">
                Even if an error message in red meets 4.5:1 contrast, users with red-green color blindness may not distinguish it from regular text. Pair contrast-compliant colors with iconography and clear descriptive copy.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 6: Frequently Asked Questions */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <HelpCircle className="text-primary" size={20} />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-4 first:pt-0">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Is WCAG Level AAA required for legal compliance?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. Most digital accessibility laws — including the Americans with Disabilities Act (ADA), Section 508 in the US, and the European Accessibility Act (EAA) — mandate <strong>WCAG 2.1 Level AA</strong> compliance. W3C notes that Level AAA cannot be achieved across all content types without severely constraining branding and design flexibility.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                What qualifies as &quot;large text&quot; under WCAG guidelines?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Under WCAG 2.1, large text is defined as at least 18pt (which translates to 24 CSS pixels) for normal font weights, or at least 14pt (which translates to approximately 18.66 CSS pixels) for bold text (font-weight 700 or higher).
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Do contrast requirements apply to logos and disabled buttons?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                WCAG explicitly exempts brand logos, logotypes, and inactive/disabled user interface components from minimum contrast standards. However, making disabled controls too faint still harms usability, so using high-contrast patterns with tooltip explanations is recommended.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Why does WCAG 2.1 require 3:1 contrast for UI components?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Success Criterion 1.4.11 was introduced to ensure that clickable elements, checkbox boundaries, text input borders, and essential navigation icons are clearly visible against adjacent surfaces, even for users who do not rely on screen readers.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                How can I fix a color combination that fails contrast checks?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You can adjust the lightness channel in HSL color space, darken the text color on light backgrounds, or lighten it on dark backgrounds. Our interactive Contrast Checker automatically calculates passing alternatives with a single click.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-links to related contrast pages */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Curious how the ratio is calculated?{' '}
            <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-semibold">
              WCAG Contrast Ratio Formula
            </Link>
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Colors not passing?{' '}
            <Link to="/contrast-checker/failed-contrast-fix/" className="text-primary hover:underline font-semibold">
              How to Fix Failed Contrast
            </Link>
          </span>
        </div>
      </div>

      {/* Related Tools & Guides Section */}
      <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
          <BookOpen size={18} className="text-primary shrink-0" />
          Related Tools &amp; Developer Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm">Related Developer Tools</strong>
            <div className="flex flex-col gap-1.5">
              <Link to="/contrast-checker/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Contrast Checker — Test ratios &amp; auto-suggest passing colors
              </Link>
              <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> JSON Formatter — Validate theme config files &amp; tokens
              </Link>
              <Link to="/regex-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> Regex Tester — Test hex and color pattern matchers
              </Link>
            </div>
          </div>
          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm">Accessibility &amp; Color Guides</strong>
            <div className="flex flex-col gap-1.5">
              <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> WCAG Contrast Ratio Formula &amp; Math
              </Link>
              <Link to="/contrast-checker/failed-contrast-fix/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> How to Fix Failed Contrast Ratios in CSS
              </Link>
              <Link to="/api-tester/what-is-cors/" className="text-primary hover:underline font-medium flex items-center gap-1">
                <ArrowRight size={12} /> What Is CORS &amp; How to Fix Origin Errors
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Eye className="text-primary" size={20} />
            Test your color palette live
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Check foreground/background color combinations with real-time AA/AAA validation and intelligent color adjustments.
          </p>
        </div>
        <Link 
          to="/contrast-checker/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          <span>Open Contrast Checker</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Structured Schema: FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Is WCAG Level AAA required for legal compliance?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Most digital accessibility laws — including the Americans with Disabilities Act (ADA), Section 508 in the US, and the European Accessibility Act (EAA) — mandate WCAG 2.1 Level AA compliance. W3C notes that Level AAA cannot be achieved across all content types without severely constraining branding and design flexibility."
                }
              },
              {
                "@type": "Question",
                "name": "What qualifies as 'large text' under WCAG guidelines?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Under WCAG 2.1, large text is defined as at least 18pt (which translates to 24 CSS pixels) for normal font weights, or at least 14pt (which translates to approximately 18.66 CSS pixels) for bold text (font-weight 700 or higher)."
                }
              },
              {
                "@type": "Question",
                "name": "Do contrast requirements apply to logos and disabled buttons?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "WCAG explicitly exempts brand logos, logotypes, and inactive/disabled user interface components from minimum contrast standards. However, making disabled controls too faint still harms usability, so using high-contrast patterns with tooltip explanations is recommended."
                }
              },
              {
                "@type": "Question",
                "name": "Why does WCAG 2.1 require 3:1 contrast for UI components?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Success Criterion 1.4.11 was introduced to ensure that clickable elements, checkbox boundaries, text input borders, and essential navigation icons are clearly visible against adjacent surfaces, even for users who do not rely on screen readers."
                }
              },
              {
                "@type": "Question",
                "name": "How can I fix a color combination that fails contrast checks?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can adjust the lightness channel in HSL color space, darken the text color on light backgrounds, or lighten it on dark backgrounds. Our interactive Contrast Checker automatically calculates passing alternatives with a single click."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
