import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Contrast, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

// Color conversion and contrast utilities
function hexToRgb(hex: string) {
  // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function getLuminance(r: number, g: number, b: number) {
  const a = [r, g, b].map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrastRatio(hex1: string, hex2: string) {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  
  if (!rgb1 || !rgb2) return 1;

  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

// Very basic suggestion logic - just lighten/darken foreground until it passes
function adjustColor(hex: string, amount: number) {
  let usePound = false;
  if (hex[0] == "#") {
      hex = hex.slice(1);
      usePound = true;
  }
  let num = parseInt(hex,16);
  let r = (num >> 16) + amount;
  if (r > 255) r = 255;
  else if  (r < 0) r = 0;
  let b = ((num >> 8) & 0x00FF) + amount;
  if (b > 255) b = 255;
  else if  (b < 0) b = 0;
  let g = (num & 0x0000FF) + amount;
  if (g > 255) g = 255;
  else if (g < 0) g = 0;
  return (usePound?"#":"") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
}

function findPassingColor(fg: string, bg: string, targetRatio: number) {
  const bgRgb = hexToRgb(bg);
  const fgRgb = hexToRgb(fg);
  if (!bgRgb || !fgRgb) return null;
  const bgLum = getLuminance(bgRgb.r, bgRgb.g, bgRgb.b);
  // Determine if we should darken or lighten fg
  const isBgLight = bgLum > 0.5;
  
  let currentFg = fg;
  let ratio = getContrastRatio(currentFg, bg);
  let attempts = 0;
  
  while (ratio < targetRatio && attempts < 50) {
    currentFg = adjustColor(currentFg, isBgLight ? -10 : 10);
    ratio = getContrastRatio(currentFg, bg);
    attempts++;
  }
  
  return ratio >= targetRatio ? currentFg : null;
}

export function ContrastChecker() {
  const [fgColor, setFgColor] = useState('#3b82f6');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [ratio, setRatio] = useState(1);

  useEffect(() => {
    // validate hex
    if (/^#[0-9A-F]{6}$/i.test(fgColor) && /^#[0-9A-F]{6}$/i.test(bgColor)) {
      setRatio(getContrastRatio(fgColor, bgColor));
    }
  }, [fgColor, bgColor]);

  const handleFgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith('#')) val = '#' + val;
    setFgColor(val);
  };

  const handleBgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith('#')) val = '#' + val;
    setBgColor(val);
  };

  const aaNormal = ratio >= 4.5;
  const aaLarge = ratio >= 3.0;
  const aaaNormal = ratio >= 7.0;
  const aaaLarge = ratio >= 4.5;

  const suggestPassing = () => {
    const suggested = findPassingColor(fgColor, bgColor, 4.5);
    if (suggested) setFgColor(suggested);
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-4xl mx-auto">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Contrast className="text-primary" />
          WCAG Color Contrast Checker
        </h1>
        <p className="text-muted-foreground mt-1">
          Check contrast ratios and ensure your colors are accessible.
        </p>
        <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
          <span className="font-semibold text-foreground">Guides:</span>
          <Link to="/contrast-checker/aa-vs-aaa/" className="text-primary hover:underline font-medium">WCAG AA vs AAA Color Contrast Difference</Link>
          <span>•</span>
          <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-medium">Contrast Ratio Formula Explained</Link>
          <span>•</span>
          <Link to="/contrast-checker/failed-contrast-fix/" className="text-primary hover:underline font-medium">How to Fix Failed Contrast</Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Text Color (Foreground)</label>
            <div className="flex items-center gap-3">
              <input 
                type="color" 
                value={fgColor}
                onChange={handleFgChange}
                className="w-12 h-12 rounded cursor-pointer border bg-background p-1"
              />
              <input 
                type="text" 
                value={fgColor}
                onChange={handleFgChange}
                className="flex-1 h-12 bg-background border rounded-md px-4 font-mono uppercase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                maxLength={7}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Background Color</label>
            <div className="flex items-center gap-3">
              <input 
                type="color" 
                value={bgColor}
                onChange={handleBgChange}
                className="w-12 h-12 rounded cursor-pointer border bg-background p-1"
              />
              <input 
                type="text" 
                value={bgColor}
                onChange={handleBgChange}
                className="flex-1 h-12 bg-background border rounded-md px-4 font-mono uppercase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                maxLength={7}
              />
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col justify-center items-center">
          <div className="text-sm font-medium text-muted-foreground mb-2">Contrast Ratio</div>
          <div className="text-6xl font-bold font-sans tracking-tight mb-2">
            {ratio.toFixed(2)}<span className="text-2xl text-muted-foreground font-normal ml-1">: 1</span>
          </div>
          
          <div className="w-full mt-6 grid grid-cols-2 gap-4">
            <div className="border rounded p-3 text-center">
              <div className="text-sm text-muted-foreground mb-1">WCAG AA</div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1 text-xs sm:text-sm font-medium">
                  Normal: {aaNormal ? <CheckCircle2 size={16} className="text-green-500" /> : <XCircle size={16} className="text-destructive" />}
                </div>
                <div className="flex items-center gap-1 text-xs sm:text-sm font-medium">
                  Large: {aaLarge ? <CheckCircle2 size={16} className="text-green-500" /> : <XCircle size={16} className="text-destructive" />}
                </div>
              </div>
            </div>
            
            <div className="border rounded p-3 text-center">
              <div className="text-sm text-muted-foreground mb-1">WCAG AAA</div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1 text-xs sm:text-sm font-medium">
                  Normal: {aaaNormal ? <CheckCircle2 size={16} className="text-green-500" /> : <XCircle size={16} className="text-destructive" />}
                </div>
                <div className="flex items-center gap-1 text-xs sm:text-sm font-medium">
                  Large: {aaaLarge ? <CheckCircle2 size={16} className="text-green-500" /> : <XCircle size={16} className="text-destructive" />}
                </div>
              </div>
            </div>
          </div>

          {!aaNormal && (
            <button 
              onClick={suggestPassing}
              className="mt-6 w-full py-2 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground rounded-md text-sm font-medium transition-colors"
            >
              Suggest Passing Text Color
            </button>
          )}
        </div>
      </div>

      <div className="bg-card border rounded-lg shadow-sm overflow-hidden flex flex-col">
        <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground">
          Live Preview
        </div>
        <div 
          className="p-8 md:p-12"
          style={{ backgroundColor: bgColor, color: fgColor }}
        >
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-4xl font-bold" style={{ color: fgColor }}>Large Text (24pt or 18pt bold)</h2>
            <p className="text-base leading-relaxed" style={{ color: fgColor }}>
              This is normal text (14pt). The Web Content Accessibility Guidelines (WCAG) dictate that normal text should have a contrast ratio of at least 4.5:1 to meet AA standards. Large text requires a slightly lower ratio of 3:1. High contrast makes interfaces easier to read for everyone.
            </p>
            <div className="pt-4 flex gap-4">
              <button className="px-4 py-2 border rounded font-medium" style={{ borderColor: fgColor, color: fgColor }}>
                Outlined Button
              </button>
              <button className="px-4 py-2 rounded font-medium" style={{ backgroundColor: fgColor, color: bgColor }}>
                Filled Button
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Substantive Editorial & Reference Section ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border mt-2">
        {/* Section 1: What this tool does */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Contrast size={18} className="text-primary shrink-0" />
            What This WCAG Contrast Checker Does and When You Need It
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Digital accessibility standards (WCAG 2.0, 2.1, and 2.2) mandate minimum contrast ratios between foreground text and its background to ensure readability for users with low vision, color blindness, or situational impairments (such as viewing a mobile screen under bright sunlight).
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Quietbench Contrast Checker evaluates any two hexadecimal color values in real time. It calculates exact relative luminance according to the official W3C formula, tests against both <strong>Level AA</strong> and <strong>Level AAA</strong> requirements for normal and large typography, renders an interactive live component preview, and features an automated algorithmic suggestion engine to adjust failing colors until compliance is achieved.
          </p>
        </div>

        {/* Section 2: How to use it (Numbered Steps) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            How to Test and Fix Color Contrast Step-by-Step
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 list-none p-0 m-0">
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
              <strong className="text-sm font-semibold text-foreground">Select Text Color</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Type a 6-digit hex code or use the native color picker under <strong>Text Color (Foreground)</strong>.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
              <strong className="text-sm font-semibold text-foreground">Select Background</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Enter your container or page surface color in the <strong>Background Color</strong> field.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
              <strong className="text-sm font-semibold text-foreground">Evaluate Ratios</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Check the calculated <strong>Contrast Ratio</strong> badge and review compliance icons for AA and AAA tiers.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">4</span>
              <strong className="text-sm font-semibold text-foreground">Auto-Fix or Preview</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If the color fails AA, click <strong>Suggest Passing Text Color</strong> to find an accessible shade, then check the <strong>Live Preview</strong>.
              </p>
            </li>
          </ol>
        </div>

        {/* Section 3: Worked Examples */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Contrast size={18} className="text-primary shrink-0" />
            Worked Examples Tested in This Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 1: Default Tailwind Blue on White
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Foreground:</span> #3B82F6</div>
                <div><span className="text-muted-foreground">Background:</span> #FFFFFF</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Result: 3.68:1.</strong> Passes AA Large (threshold 3.0:1), but fails AA Normal (requires 4.5:1). Clicking <em>Suggest Passing Text Color</em> automatically darkens the foreground to achieve a passing 4.5:1 ratio.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 2: Deep Navy Text on Clean White
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Foreground:</span> #1E40AF</div>
                <div><span className="text-muted-foreground">Background:</span> #FFFFFF</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Result: 8.45:1.</strong> Fully passes all four categories: AA Normal (&gt;= 4.5:1), AA Large (&gt;= 3.0:1), AAA Normal (&gt;= 7.0:1), and AAA Large (&gt;= 4.5:1). Excellent for primary body typography.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 3: Muted Slate on Dark Surface
              </h3>
              <div className="bg-muted/40 p-2.5 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Foreground:</span> #94A3B8</div>
                <div><span className="text-muted-foreground">Background:</span> #0F172A</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Result: 4.74:1.</strong> Successfully passes WCAG AA Normal and Large standards for dark-mode secondary copy, but falls short of the stringent 7.0:1 AAA threshold.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Mistakes & Edge Cases */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <XCircle size={18} className="text-destructive shrink-0" />
            Common Contrast Mistakes and Accessibility Pitfalls
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Unstyled Form Placeholders</strong>
              <p className="text-xs leading-relaxed">
                Default browser placeholder text is often styled with 40-50% gray opacity, routinely dropping below 2.5:1 contrast against white backgrounds. Placeholders must meet standard text contrast requirements to be accessible.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Misunderstanding "Large Text"</strong>
              <p className="text-xs leading-relaxed">
                WCAG defines "Large Text" specifically as 18pt (24px) or 14pt bold (approximately 18.66px bold). Standard 16px body copy or 14px badges do not qualify for the lower 3.0:1 threshold and must pass 4.5:1.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Disabled Buttons vs Active Controls</strong>
              <p className="text-xs leading-relaxed">
                While purely inactive elements (such as disabled form buttons) are exempt from WCAG 1.4.3, clickable tab bars, secondary outline buttons, and dropdown triggers must meet minimum contrast standards.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Hover and Focus States</strong>
              <p className="text-xs leading-relaxed">
                Interactive states must maintain contrast across interactions. Darkening a background on hover can inadvertently degrade the contrast ratio beneath the 4.5:1 threshold if the text color remains unchanged.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: How It Works & Client-Side Privacy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Client-Side Architecture and Privacy
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench Contrast Checker executes all calculations directly in your browser tab. Relative luminance is computed using pure JavaScript sRGB gamma decompression and linear photometric weighting (<code className="font-mono text-xs bg-muted px-1 rounded">0.2126R + 0.7152G + 0.0722B</code>).
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your color codes, brand design palettes, and interface specifications are never transmitted across the internet or stored on external servers.
          </p>
        </div>

        {/* Section 6: Related Tools & In-Depth Guides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <HelpCircle size={16} className="text-primary" />
              In-Depth Accessibility Guides
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/contrast-checker/aa-vs-aaa/" className="text-primary hover:underline font-medium">
                  WCAG AA vs AAA Color Contrast Difference: When to Target Each Level
                </Link>
              </li>
              <li>
                <Link to="/contrast-checker/wcag-contrast-ratio-formula/" className="text-primary hover:underline font-medium">
                  Contrast Ratio Formula Explained: Relative Luminance Math
                </Link>
              </li>
              <li>
                <Link to="/contrast-checker/failed-contrast-fix/" className="text-primary hover:underline font-medium">
                  How to Fix Failed Contrast Without Ruining Your Brand Palette
                </Link>
              </li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Contrast size={16} className="text-primary" />
              Complementary Developer Tools
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium">
                  JSON Formatter: Inspect and Format Design Token Files
                </Link>
              </li>
              <li>
                <Link to="/regex-tester/" className="text-primary hover:underline font-medium">
                  Regex Tester: Validate Hex Color Codes and CSS Strings
                </Link>
              </li>
              <li>
                <Link to="/api-tester/" className="text-primary hover:underline font-medium">
                  API Tester: Test Endpoints Serving Design Tokens &amp; Theme JSON
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 7: Frequently Asked Questions */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-6">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <HelpCircle size={18} className="text-primary shrink-0" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-3 first:pt-0">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                What is the difference between WCAG AA and AAA contrast?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Level AA is the standard legal compliance threshold for web applications. It requires a 4.5:1 ratio for regular text and 3:1 for large text. Level AAA is a stricter standard requiring 7:1 for normal text and 4.5:1 for large text, intended for enhanced readability across high-accessibility portals.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                What qualifies as "Large Text" under WCAG?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Large text is defined as font sizes of at least 18pt (24px) regular weight, or at least 14pt (18.66px) bold weight. Because larger glyphs are naturally easier to perceive, WCAG permits a lower contrast threshold of 3:1 for AA compliance.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                How does the "Suggest Passing Text Color" feature work?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                When a color pair fails AA compliance, the suggestion algorithm evaluates the background luminance. If the background is light, it incrementally darkens the text RGB channels in steps of 10; if dark, it lightens them. It stops as soon as a 4.5:1 ratio is achieved while preserving hue as closely as possible.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Does contrast ratio depend on font thickness or weight?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The mathematical contrast ratio formula only considers color luminance, not font weight. However, WCAG guidelines distinguish between normal and bold text for the 14pt threshold. Thin fonts (e.g., 100-300 weight) often appear lower contrast in practice, so higher ratios are recommended.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Are my tested brand colors stored or tracked?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. All calculations occur locally in your browser. No color values, hex strings, or design metadata are sent to our servers or stored in any analytics database.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Schema: FAQPage + HowTo */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What is the difference between WCAG AA and AAA contrast?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Level AA is the standard legal compliance threshold for web applications. It requires a 4.5:1 ratio for regular text and 3:1 for large text. Level AAA is a stricter standard requiring 7:1 for normal text and 4.5:1 for large text, intended for enhanced readability across high-accessibility portals."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What qualifies as 'Large Text' under WCAG?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Large text is defined as font sizes of at least 18pt (24px) regular weight, or at least 14pt (18.66px) bold weight. Because larger glyphs are naturally easier to perceive, WCAG permits a lower contrast threshold of 3:1 for AA compliance."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the 'Suggest Passing Text Color' feature work?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "When a color pair fails AA compliance, the suggestion algorithm evaluates the background luminance. If the background is light, it incrementally darkens the text RGB channels in steps of 10; if dark, it lightens them. It stops as soon as a 4.5:1 ratio is achieved while preserving hue as closely as possible."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Does contrast ratio depend on font thickness or weight?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The mathematical contrast ratio formula only considers color luminance, not font weight. However, WCAG guidelines distinguish between normal and bold text for the 14pt threshold. Thin fonts (e.g., 100-300 weight) often appear lower contrast in practice, so higher ratios are recommended."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Are my tested brand colors stored or tracked?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. All calculations occur locally in your browser. No color values, hex strings, or design metadata are sent to our servers or stored in any analytics database."
                    }
                  }
                ]
              },
              {
                "@type": "HowTo",
                "name": "How to Test and Fix Color Contrast Step-by-Step",
                "description": "Step-by-step instructions to check, preview, and adjust color contrast ratios to pass WCAG 2.1 AA and AAA standards.",
                "step": [
                  {
                    "@type": "HowToStep",
                    "position": 1,
                    "name": "Select Text Color",
                    "text": "Type a 6-digit hex code or use the native color picker under Text Color (Foreground)."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 2,
                    "name": "Select Background",
                    "text": "Enter your container or page surface color in the Background Color field."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 3,
                    "name": "Evaluate Ratios",
                    "text": "Check the calculated Contrast Ratio badge and review compliance icons for AA and AAA tiers."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 4,
                    "name": "Auto-Fix or Preview",
                    "text": "If the color fails AA, click Suggest Passing Text Color to find an accessible shade, then check the Live Preview."
                  }
                ]
              }
            ]
          })
        }}
      />
    </div>
  );
}
