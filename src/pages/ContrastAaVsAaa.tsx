import { Link } from 'react-router-dom';
import { Contrast, ArrowRight, Eye, AlertTriangle } from 'lucide-react';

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
          WCAG AA vs AAA: What's the Difference?
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          The Web Content Accessibility Guidelines (WCAG) are a set of international standards designed to make web content accessible to all users, including those with visual impairments. Color contrast is a critical pillar of accessibility. WCAG defines two primary compliance tiers for color contrast: Level AA and Level AAA. Here is a breakdown of their rules, differences, and how to choose the right standard.
        </p>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">
        
        {/* Section 1: What is WCAG */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            What is WCAG?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            WCAG stands for Web Content Accessibility Guidelines, developed by the W3C Web Accessibility Initiative. It establishes global recommendations for making the web accessible to individuals with visual, auditory, motor, or cognitive disabilities. For color contrast, the goal is simple: ensure text is readable against its background color for people with low vision or color blindness.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: AA vs AAA Ratios */}
        <section className="flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            The Standard Contrast Ratios
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AA Column */}
            <div className="border rounded-xl p-5 bg-muted/20 flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Level AA (Mid-Tier Compliance)</span>
              <h3 className="text-2xl font-bold text-foreground">Level AA</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The minimum target for most commercial and public-facing websites:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-4 mt-1">
                <li>Normal Text (under 18pt/24px): <strong>4.5:1</strong> ratio</li>
                <li>Large Text (18pt/24px+ or 14pt/18.67px+ bold): <strong>3:1</strong> ratio</li>
              </ul>
            </div>

            {/* AAA Column */}
            <div className="border rounded-xl p-5 bg-muted/20 flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">Level AAA (Gold Standard)</span>
              <h3 className="text-2xl font-bold text-foreground">Level AAA</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The highest standard of readability, catering to users with moderate visual impairment:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-4 mt-1">
                <li>Normal Text (under 18pt/24px): <strong>7:1</strong> ratio</li>
                <li>Large Text (18pt/24px+ or 14pt/18.67px+ bold): <strong>4.5:1</strong> ratio</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Which Standard to Aim For */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Which Standard Should You Target?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            For general commercial sites, SaaS tools, and content blogs, <strong>Level AA</strong> is the standard requirement (often enforced by accessibility laws like Section 508 or WCAG 2.1 AA mandates). It provides a solid baseline without excessively restricting design palettes.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-2">
            Target <strong>Level AAA</strong> when designing educational sites, government portals, healthcare dashboards, or interfaces built specifically for older adults or visually impaired audiences. Be aware that AAA requires very dark text on light backgrounds or vice-versa, making vibrant branding colors difficult to use.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 4: Real Examples */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            Real-World Combinations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Example 1 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-[#f1f5f9] text-[#1e293b]">
                Dark Slate on Light Grey
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-green-600 dark:text-green-400">13.5:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Status:</span> <span>Passes AA & AAA</span></div>
              </div>
            </div>

            {/* Example 2 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-[#3b82f6] text-white">
                White on Primary Blue
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-primary">4.54:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Status:</span> <span>Passes AA (Normal/Large), Passes AAA (Large only)</span></div>
              </div>
            </div>

            {/* Example 3 */}
            <div className="border rounded-lg p-4 flex flex-col gap-3">
              <div className="h-16 rounded flex items-center justify-center font-bold text-sm bg-white text-[#94a3b8]">
                Light Grey on White
              </div>
              <div className="text-xs">
                <div className="flex justify-between font-semibold"><span>Ratio:</span> <span className="text-destructive">2.44:1</span></div>
                <div className="flex justify-between text-muted-foreground mt-1"><span>Status:</span> <span>Fails AA & AAA</span></div>
              </div>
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

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Eye className="text-primary" size={20} />
            Test your color palettes now
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Check WCAG contrast ratios dynamically, adjust foreground/background hues, and test AA/AAA compliance.
          </p>
        </div>
        <Link 
          to="/contrast-checker/" 
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Check your colors instantly with our free Contrast Checker
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
