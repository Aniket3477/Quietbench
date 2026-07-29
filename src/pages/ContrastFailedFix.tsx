import { Link } from 'react-router-dom';
import { Contrast, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';

export function ContrastFailedFix() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Contrast size={16} />
          <span>Contrast Reference Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Failed a Contrast Check? Here's How to Fix It
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
          <p>
            A "fail" result means your color pair falls below the WCAG ratio required for its use — 4.5:1 for
            normal text, 3:1 for large text, at the AA level most sites target. Below are the four fixes that
            resolve the vast majority of failed pairs, roughly in order of how often each one applies.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: Darken or lighten */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            Darken the text, or lighten the background
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The most common failure is a mid-tone gray on white — a popular choice for "secondary" or "muted"
            text because it looks subtle, but it often lands well under 4.5:1. The fix is usually a small nudge:
            you rarely need to go all the way to black.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-destructive/20 rounded-lg overflow-hidden bg-destructive/5 dark:bg-destructive/10">
              <div className="bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive flex items-center gap-1.5 border-b border-destructive/15">
                <XCircle size={14} />
                <span>Fails — 2.44:1</span>
              </div>
              <div className="p-4 h-20 flex items-center justify-center font-medium text-sm bg-white text-[#94a3b8]">
                Muted secondary text
              </div>
            </div>
            <div className="border border-green-500/20 rounded-lg overflow-hidden bg-green-500/5 dark:bg-green-500/10">
              <div className="bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1.5 border-b border-green-500/15">
                <CheckCircle2 size={14} />
                <span>Passes AA — 4.6:1</span>
              </div>
              <div className="p-4 h-20 flex items-center justify-center font-medium text-sm bg-white text-[#64748b]">
                Same intent, one shade darker
              </div>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: Increase weight/size */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Qualify for the "large text" threshold instead
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            WCAG defines "large text" as 18pt (24px) regular weight or 14pt (~18.5px) bold — and large text only
            needs 3:1, not 4.5:1. If a heading or button label is close to passing and you have room to size it
            up, bumping it past the large-text threshold can turn a fail into a pass without touching the color
            at all. This doesn't help body copy, but it's a quick fix for headings, labels, and stat callouts.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 3: Add a background/border */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Give text its own solid background
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            This applies when text sits on a photo, gradient, or busy image where you can't control the
            underlying color. Rather than fighting for contrast against unpredictable pixels, place the text on a
            solid or semi-transparent panel (a dark overlay strip, a solid badge/chip background) so the contrast
            calculation only has to account for one fixed, known background color.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 4: Don't rely on color alone */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            For status indicators, add a second signal
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Saturated red/green pairs (common for error/success states) frequently fail contrast against each
            other or against white — and even when they technically pass, they're still unreadable for
            colorblind users. Rather than only chasing a passing ratio, pair the color with an icon, label, or
            underline so the meaning doesn't depend on color perception at all. This satisfies WCAG's separate
            "use of color" success criterion in addition to the ratio requirement.
          </p>
        </section>

        <hr className="border-border" />

        {/* Section 5: Verify */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Verify the fix
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            After adjusting a color, run the new pair back through our{' '}
            <Link to="/contrast-checker/" className="text-primary hover:underline font-semibold">Contrast Checker</Link>{' '}
            to confirm it clears 4.5:1 (or 3:1 for large text) before shipping it — small hex changes can move
            the ratio less than you'd expect, so it's worth double-checking rather than eyeballing the result.
          </p>
        </section>

      </div>

      {/* Cross-link */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4">
          <span className="text-sm text-muted-foreground">
            Want to understand the math behind the ratio?{' '}
            <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-semibold">
              WCAG Contrast Ratio Formula Explained
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <Contrast className="text-primary" size={20} />
            Test your fix before you ship it.
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Check any two colors against WCAG AA and AAA thresholds instantly, right in your browser.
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
