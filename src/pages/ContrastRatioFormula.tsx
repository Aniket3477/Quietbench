import { Link } from 'react-router-dom';
import { Contrast, ArrowRight, Calculator } from 'lucide-react';

export function ContrastRatioFormula() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Calculator size={16} />
          <span>Contrast Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          The WCAG Contrast Ratio Formula, Explained Step by Step
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          <p>
            WCAG contrast ratios aren't a percentage or a simple color difference — they come from a specific
            formula involving each color's <em>relative luminance</em>. Here's exactly how the number your
            checker shows you gets calculated, so you understand what's happening behind the ratio.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: The core formula */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            The contrast ratio formula
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The WCAG 2.x contrast ratio formula, defined in the spec, is:
          </p>
          <div className="bg-muted/50 border rounded-lg p-5 text-center">
            <span className="font-mono text-xl font-bold text-foreground">
              (L1 + 0.05) / (L2 + 0.05)
            </span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <code className="bg-muted px-1 rounded text-xs font-mono">L1</code> is the relative luminance of the
            lighter color, <code className="bg-muted px-1 rounded text-xs font-mono">L2</code> is the relative
            luminance of the darker color, and <code className="bg-muted px-1 rounded text-xs font-mono">0.05</code>{' '}
            is a fixed offset the spec adds to both to avoid dividing by numbers close to zero. The result ranges
            from <strong className="text-foreground">1:1</strong> (identical colors, no contrast) to{' '}
            <strong className="text-foreground">21:1</strong> (pure black on pure white, maximum contrast).
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 2: What is relative luminance */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            What "relative luminance" actually means
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Relative luminance is a measure of how bright a color appears to the human eye — and critically, it's{' '}
            <em>not</em> a simple average of the RGB values. The eye is far more sensitive to green than to red,
            and more sensitive to red than to blue, so the formula weights each channel differently:
          </p>
          <div className="bg-muted/50 border rounded-lg p-5 text-center">
            <span className="font-mono text-sm font-bold text-foreground">
              L = 0.2126 × R + 0.7152 × G + 0.0722 × B
            </span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Before that weighting is applied, each channel (R, G, B) is first converted from its 0–255 value into
            a "linearized" 0–1 value, correcting for how monitors display gamma-encoded color. That linearization
            step is why you can't just eyeball luminance from a hex code — two colors that look similarly bright
            can have meaningfully different relative luminance once gamma-corrected.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: Worked example */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            A worked example
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Take white text (<code className="bg-muted px-1 rounded text-xs font-mono">#FFFFFF</code>) on a blue
            button (<code className="bg-muted px-1 rounded text-xs font-mono">#3B82F6</code>):
          </p>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">1. Linearize each channel</td>
                  <td className="px-4 py-2.5 font-mono text-xs">White → R,G,B = 1.0, 1.0, 1.0 · Blue → R,G,B ≈ 0.02, 0.20, 0.90</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">2. Apply luminance weights</td>
                  <td className="px-4 py-2.5 font-mono text-xs">L(white) = 1.0 · L(blue) ≈ 0.21</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-muted-foreground font-medium whitespace-nowrap">3. Plug into the ratio formula</td>
                  <td className="px-4 py-2.5 font-mono text-xs">(1.0 + 0.05) / (0.21 + 0.05) ≈ 4.03:1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="border rounded-lg p-4 flex items-center justify-between gap-4 bg-card">
            <div className="h-14 flex-1 rounded flex items-center justify-center font-bold text-sm bg-[#3b82f6] text-white">
              White on Blue — 4.03:1
            </div>
            <div className="text-xs text-muted-foreground shrink-0">
              Passes AA for normal text (needs 4.5:1)?{' '}
              <span className="text-destructive font-semibold">No — just under.</span> Passes AA for large text
              (needs 3:1)? <span className="text-green-600 dark:text-green-400 font-semibold">Yes.</span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            This is a good example of why the formula matters in practice: the ratio lands right at the edge
            between "fine for a large heading" and "fails for body text" — a difference you can't reliably judge
            by eye.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 4: Threshold reference */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            The thresholds this ratio gets compared against
          </h2>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Level</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Normal text</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Large text (18pt+/14pt+ bold)</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-foreground">AA</td>
                  <td className="px-4 py-2.5 text-muted-foreground">4.5:1</td>
                  <td className="px-4 py-2.5 text-muted-foreground">3:1</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-foreground">AAA</td>
                  <td className="px-4 py-2.5 text-muted-foreground">7:1</td>
                  <td className="px-4 py-2.5 text-muted-foreground">4.5:1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            You don't need to run this formula by hand — paste any two colors into our{' '}
            <Link to="/contrast-checker/" className="text-primary hover:underline font-semibold">Contrast Checker</Link>{' '}
            and it calculates the ratio and pass/fail status against both levels instantly.
          </p>
        </section>

      </div>

      {/* Cross-link */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Not sure which level you need?{' '}
            <Link to="/contrast-checker/aa-vs-aaa/" className="text-primary hover:underline font-semibold">
              AA vs AAA compliance explained
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Contrast className="text-primary" size={20} />
            Skip the math — calculate any ratio instantly.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Enter two colors and get the exact ratio plus AA/AAA pass status, right in your browser.
          </p>
        </div>
        <Link
          to="/contrast-checker/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open the free Contrast Checker
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
