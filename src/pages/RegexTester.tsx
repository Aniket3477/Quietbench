import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Regex, Code, HelpCircle, CheckCircle2, AlertTriangle, BookOpen, ShieldCheck, ArrowRight, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

const PRESETS = [
  { name: 'Email Address', pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$', flags: 'g' },
  { name: 'URL', pattern: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)', flags: 'g' },
  { name: 'Phone Number (US)', pattern: '^\\+?1?\\s*\\(?-*\\.*(\\d{3})\\)?\\.*-*\\s*(\\d{3})\\.*-*\\s*(\\d{4})$', flags: 'g' },
  { name: 'IPv4 Address', pattern: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$', flags: 'g' },
  { name: 'Hex Color', pattern: '^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$', flags: 'g' },
];

const FLAGS = [
  { id: 'g', label: 'Global', desc: 'Match all' },
  { id: 'i', label: 'Case Insensitive', desc: 'Ignore case' },
  { id: 'm', label: 'Multiline', desc: '^ and $ match lines' },
  { id: 's', label: 'Dotall', desc: '. matches newlines' },
  { id: 'u', label: 'Unicode', desc: 'Treat pattern as unicode' },
  { id: 'y', label: 'Sticky', desc: 'Match from lastIndex' },
];

// Simple regex explainer
function explainRegex(pattern: string) {
  if (!pattern) return "Enter a regular expression to see its explanation.";
  const explanations = [];
  if (pattern.includes('^')) explanations.push(<li key="start"><code>^</code> Matches the start of the string.</li>);
  if (pattern.includes('$')) explanations.push(<li key="end"><code>$</code> Matches the end of the string.</li>);
  if (pattern.includes('\\d')) explanations.push(<li key="d"><code>\d</code> Matches any digit (0-9).</li>);
  if (pattern.includes('\\w')) explanations.push(<li key="w"><code>\w</code> Matches any word character (a-z, A-Z, 0-9, _).</li>);
  if (pattern.includes('\\s')) explanations.push(<li key="s"><code>\s</code> Matches any whitespace character.</li>);
  if (pattern.includes('+')) explanations.push(<li key="plus"><code>+</code> Matches 1 or more of the preceding token.</li>);
  if (pattern.includes('*')) explanations.push(<li key="star"><code>*</code> Matches 0 or more of the preceding token.</li>);
  if (pattern.includes('?')) explanations.push(<li key="question"><code>?</code> Matches 0 or 1 of the preceding token (optional).</li>);
  if (pattern.match(/\[.*?\]/)) explanations.push(<li key="charset"><code>[...]</code> Character set: matches any character inside the brackets.</li>);
  if (pattern.match(/\(.*?\)/)) explanations.push(<li key="group"><code>(...)</code> Capture group: isolates part of the match.</li>);
  
  if (explanations.length === 0) {
    return "Simple character matching.";
  }
  return <ul className="list-disc pl-4 space-y-1">{explanations}</ul>;
}

export function RegexTester() {
  const [pattern, setPattern] = useState('[A-Z]\\w+');
  const [flags, setFlags] = useState(['g']);
  const [testString, setTestString] = useState('Hello World! This is a Test String with some Capitalized words.');
  
  const [matches, setMatches] = useState<RegExpMatchArray[]>([]);
  const [regexError, setRegexError] = useState<string | null>(null);

  const handleFlagToggle = (flag: string) => {
    setFlags(prev => prev.includes(flag) ? prev.filter(f => f !== flag) : [...prev, flag]);
  };

  useEffect(() => {
    if (!pattern) {
      setMatches([]);
      setRegexError(null);
      return;
    }

    try {
      const regex = new RegExp(pattern, flags.join(''));
      setRegexError(null);
      
      if (!testString) {
        setMatches([]);
        return;
      }

      const results = [];
      if (flags.includes('g')) {
        let match;
        // reset lastIndex to prevent infinite loops if something goes wrong
        let preventLoop = 0;
        while ((match = regex.exec(testString)) !== null && preventLoop < 1000) {
          results.push(match);
          if (match[0].length === 0) {
            regex.lastIndex++;
          }
          preventLoop++;
        }
      } else {
        const match = regex.exec(testString);
        if (match) results.push(match);
      }
      setMatches(results);
    } catch (e: any) {
      setRegexError(e.message);
      setMatches([]);
    }
  }, [pattern, flags, testString]);

  // Generate highlighted text elements
  const renderHighlightedText = () => {
    if (regexError || !pattern || matches.length === 0) {
      return testString;
    }

    const elements = [];
    let lastIndex = 0;

    matches.forEach((match, i) => {
      const start = match.index!;
      const end = start + match[0].length;

      if (start > lastIndex) {
        elements.push(<span key={`text-${i}`}>{testString.substring(lastIndex, start)}</span>);
      }

      elements.push(
        <mark key={`mark-${i}`} className="bg-primary/30 text-primary-foreground rounded-sm px-0.5">
          {match[0]}
        </mark>
      );
      lastIndex = end;
    });

    if (lastIndex < testString.length) {
      elements.push(<span key="text-end">{testString.substring(lastIndex)}</span>);
    }

    return elements;
  };

  // Sync scroll between textarea and highlight overlay
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  
  const handleScroll = () => {
    if (highlightRef.current && textareaRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-6xl mx-auto">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Regex className="text-primary" />
          Regex Tester
        </h1>
        <p className="text-muted-foreground mt-1">
          Test regular expressions with live highlighting and plain-English explanations.
        </p>
        <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
          <span className="font-semibold text-foreground">Guides:</span>
          <Link to="/regex-tester/cheat-sheet/" className="text-primary hover:underline font-medium">Regex Cheat Sheet</Link>
          <span>•</span>
          <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-medium">Fix "Invalid Regular Expression"</Link>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-6">
          {/* Pattern Input */}
          <div className="bg-card border rounded-lg p-4 shadow-sm">
            <label className="block text-sm font-medium mb-2">Regular Expression</label>
            <div className="flex items-center gap-2 bg-background border rounded-md px-3 py-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
              <span className="text-muted-foreground font-mono">/</span>
              <input 
                type="text" 
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none font-mono text-foreground"
                placeholder="pattern"
              />
              <span className="text-muted-foreground font-mono">/</span>
              <span className="text-primary font-mono ml-1">{flags.join('')}</span>
            </div>
            
            {regexError && (
              <div className="text-destructive text-sm mt-2 font-mono">
                Error: {regexError}
              </div>
            )}

            <div className="flex flex-wrap gap-4 mt-4">
              {FLAGS.map(f => (
                <label key={f.id} className="flex items-center gap-2 text-sm cursor-pointer group">
                  <input 
                    type="checkbox"
                    checked={flags.includes(f.id)}
                    onChange={() => handleFlagToggle(f.id)}
                    className="rounded border-input text-primary focus:ring-primary h-4 w-4"
                  />
                  <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors">{f.id}</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline">({f.label})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Test String area with overlay */}
          <div className="flex-1 flex flex-col bg-card border rounded-lg shadow-sm overflow-hidden min-h-[250px]">
            <div className="h-10 border-b flex items-center px-4 bg-muted/50 font-medium text-sm text-muted-foreground justify-between">
              Test String
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {matches.length} match{matches.length !== 1 && 'es'}
              </span>
            </div>
            <div className="relative flex-1 bg-background">
              {/* Highlight layer */}
              <div 
                ref={highlightRef}
                className="absolute inset-0 p-4 font-mono text-sm whitespace-pre-wrap break-words overflow-auto pointer-events-none text-transparent"
                aria-hidden="true"
              >
                {renderHighlightedText()}
              </div>
              {/* Actual textarea */}
              <textarea
                ref={textareaRef}
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                onScroll={handleScroll}
                className="absolute inset-0 w-full h-full p-4 font-mono text-sm bg-transparent text-foreground whitespace-pre-wrap break-words resize-none focus:outline-none"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          {/* Explanation */}
          <div className="bg-card border rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-sm flex items-center gap-2 mb-3">
              <Code size={16} className="text-primary" />
              Pattern Explanation
            </h3>
            <div className="text-sm text-muted-foreground">
              {explainRegex(pattern)}
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-card border rounded-lg p-4 shadow-sm flex-1 overflow-auto max-h-[400px]">
            <h3 className="font-semibold text-sm mb-3">Match Results</h3>
            {matches.length === 0 ? (
              <p className="text-sm text-muted-foreground italic">No matches found.</p>
            ) : (
              <div className="space-y-3">
                {matches.slice(0, 50).map((match, i) => (
                  <div key={i} className="border rounded-md overflow-hidden text-sm">
                    <div className="bg-muted/50 px-3 py-1 border-b flex justify-between font-mono text-xs text-muted-foreground">
                      <span>Match {i + 1}</span>
                      <span>Index: {match.index}</span>
                    </div>
                    <div className="p-2 font-mono break-all bg-background">
                      {match[0]}
                    </div>
                    {match.length > 1 && (
                      <div className="px-2 pb-2 bg-background space-y-1">
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1 mb-1 font-sans font-semibold">Capture Groups</div>
                        {match.slice(1).map((group, j) => (
                          <div key={j} className="flex gap-2 font-mono text-xs">
                            <span className="text-blue-500">Group {j + 1}:</span>
                            <span className="text-foreground">{group || <span className="italic text-muted-foreground">undefined</span>}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {matches.length > 50 && (
                  <div className="text-xs text-center text-muted-foreground py-2">
                    Showing first 50 matches.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Presets */}
          <div className="bg-card border rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-sm mb-3">Cheatsheet / Presets</h3>
            <div className="space-y-2">
              {PRESETS.map((p, i) => (
                <button 
                  key={i}
                  onClick={() => {
                    setPattern(p.pattern);
                    setFlags(p.flags.split(''));
                  }}
                  className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors group flex justify-between items-center"
                >
                  <span>{p.name}</span>
                  <span className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity text-primary">Load</span>
                </button>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t">
              <Link 
                to="/regex-tester/cheat-sheet/" 
                className="text-xs text-primary hover:underline font-semibold flex items-center gap-1.5"
              >
                <HelpCircle size={14} />
                Detailed Pattern Explanations
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Substantive Editorial & Reference Section ── */}
      <div className="flex flex-col gap-8 pt-8 border-t border-border mt-4">
        {/* Section 1: What this tool does */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            What This Regex Tester Does and When You Need It
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Regular expressions are foundational for validating user input, parsing log formats, tokenizing text, and writing automated extraction pipelines. However, differences between regex dialects and small syntax errors frequently introduce production bugs.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The Quietbench Regex Tester provides a zero-latency, client-side debugging environment powered directly by your browser's native JavaScript <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">RegExp</code> engine. As you type, the engine evaluates your expression against the test string in real time, overlays synchronized visual highlights, identifies full matches and individual capture groups, and catches syntax errors with exact engine error messages.
          </p>
        </div>

        {/* Section 2: How to use it (Numbered Steps) */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <Layers size={18} className="text-primary shrink-0" />
            How to Test Regular Expressions Step-by-Step
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 list-none p-0 m-0">
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">1</span>
              <strong className="text-sm font-semibold text-foreground">Enter Pattern</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Type or paste your pattern into the <strong>Regular Expression</strong> field between the delimiting slashes.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">2</span>
              <strong className="text-sm font-semibold text-foreground">Configure Flags</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Toggle flags like <strong>Global (g)</strong> to find all occurrences, <strong>Case Insensitive (i)</strong>, or <strong>Multiline (m)</strong>.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">3</span>
              <strong className="text-sm font-semibold text-foreground">Supply Test String</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Paste your sample text into the <strong>Test String</strong> area. Matches highlight immediately with synchronized scrolling.
              </p>
            </li>
            <li className="flex flex-col gap-2 p-4 rounded-lg bg-card border shadow-sm">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">4</span>
              <strong className="text-sm font-semibold text-foreground">Inspect Results</strong>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Review match indices, full matched text, and separated capture groups in the <strong>Match Results</strong> panel.
              </p>
            </li>
          </ol>
        </div>

        {/* Section 3: Worked Examples */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <CheckCircle2 size={18} className="text-primary shrink-0" />
            Worked Examples Tested in This Tool
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 1: Parsing Key-Value Assignment Strings
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Useful for extracting environment flags or config statements from raw text files:
              </p>
              <div className="bg-muted/40 p-3 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Pattern:</span> <code>([a-zA-Z_]\w*)\s*=\s*"([^"]*)"</code></div>
                <div><span className="text-muted-foreground">Flags:</span> <code>g</code></div>
                <div><span className="text-muted-foreground">Input:</span> <code>host="db.internal" port="5432"</code></div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Match Results output:</strong> Match 1 extracts full string <code className="text-xs bg-muted px-1 rounded font-mono">host="db.internal"</code> with Group 1 = <code className="text-xs bg-muted px-1 rounded font-mono">host</code> and Group 2 = <code className="text-xs bg-muted px-1 rounded font-mono">db.internal</code>. Match 2 extracts <code className="text-xs bg-muted px-1 rounded font-mono">port="5432"</code> with Group 1 = <code className="text-xs bg-muted px-1 rounded font-mono">port</code> and Group 2 = <code className="text-xs bg-muted px-1 rounded font-mono">5432</code>.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-5 shadow-sm flex flex-col gap-3">
              <h3 className="font-semibold text-sm text-foreground">
                Example 2: Validating Strict ISO 8601 Date Strings
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Validating formatted calendar dates (<code className="text-xs bg-muted px-1 rounded font-mono">YYYY-MM-DD</code>) without false positives:
              </p>
              <div className="bg-muted/40 p-3 rounded font-mono text-xs text-foreground space-y-1">
                <div><span className="text-muted-foreground">Pattern:</span> <code>^\d&#123;4&#125;-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$</code></div>
                <div><span className="text-muted-foreground">Flags:</span> <code>(none)</code></div>
                <div><span className="text-muted-foreground">Input:</span> <code>2026-10-01</code></div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Match Results output:</strong> Yields 1 match covering the full input string. Testing against an invalid date like <code className="text-xs bg-muted px-1 rounded font-mono">2026-19-01</code> correctly produces 0 matches because the non-capturing month group rejects values above 12.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Mistakes & Edge Cases */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <AlertTriangle size={18} className="text-primary shrink-0" />
            Common Regex Mistakes and Edge Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Missing the Global Flag</strong>
              <p className="text-xs leading-relaxed">
                Without the <code className="font-mono text-xs bg-muted px-1 rounded">g</code> flag, <code className="font-mono text-xs bg-muted px-1 rounded">RegExp.exec()</code> terminates immediately after the first match. If your text contains multiple occurrences, enable <code className="font-mono text-xs bg-muted px-1 rounded">g</code> to highlight all instances.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Unescaped Metacharacters</strong>
              <p className="text-xs leading-relaxed">
                Symbols like <code className="font-mono text-xs bg-muted px-1 rounded">. * + ? [ ] ( ) &#123; &#125; ^ $ | \</code> have built-in syntactical behavior. To match a literal period or bracket, you must prefix it with a backslash (<code className="font-mono text-xs bg-muted px-1 rounded">\.</code> or <code className="font-mono text-xs bg-muted px-1 rounded">\[</code>).
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Catastrophic Backtracking</strong>
              <p className="text-xs leading-relaxed">
                Nested repetitions such as <code className="font-mono text-xs bg-muted px-1 rounded">(a+)+$</code> can trigger exponential evaluation times when given non-matching strings, freezing the JavaScript execution thread. Avoid nested quantifiers over overlapping token classes.
              </p>
            </div>
            <div className="border rounded-md p-4 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs uppercase tracking-wider">Multiline Anchor Behavior</strong>
              <p className="text-xs leading-relaxed">
                By default, <code className="font-mono text-xs bg-muted px-1 rounded">^</code> and <code className="font-mono text-xs bg-muted px-1 rounded">$</code> match only the absolute beginning and end of the full input. When testing multiline logs or documents, enable the <code className="font-mono text-xs bg-muted px-1 rounded">m</code> flag so anchors match each individual newline boundary.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: How It Works & Client-Side Privacy */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary shrink-0" />
            Client-Side Architecture and Privacy
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Quietbench Regex Tester executes entirely in your browser using standard JavaScript ECMAScript regular expressions. Neither your regular expression pattern nor the text in your test string area is transmitted over the internet or recorded to any database.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This local execution model ensures complete privacy for sensitive application configurations, proprietary server logs, and private tokens. You can safely paste production snippets without third-party exposure.
          </p>
        </div>

        {/* Section 6: Related Tools & In-Depth Guides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <BookOpen size={16} className="text-primary" />
              Related Regex Guides
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/regex-tester/cheat-sheet/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Regex Cheat Sheet: Character Classes &amp; Quantifiers <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Debugging "Invalid Regular Expression" Errors in JavaScript <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Layers size={16} className="text-primary" />
              Complementary Developer Tools
            </h3>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  JSON Formatter: Validate and Format JSON Payloads <ArrowRight size={12} />
                </Link>
              </li>
              <li>
                <Link to="/cron-builder/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Cron Builder: Build and Validate Cron Schedules <ArrowRight size={12} />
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
                Which regular expression engine does this tester use?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This tool uses your browser's native JavaScript RegExp engine (ECMAScript specification). It supports all standard modern features including Unicode property escapes, named and numbered capture groups, lookaheads, and lookbehinds. Patterns are evaluated identically to how RegExp runs in Node.js and modern web browsers.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Why is only the first match highlighted in my test string?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If only the first match is highlighted, the Global (g) flag is disabled. When g is unchecked, the regular expression engine stops immediately after finding the first match in your test string. Enable the g checkbox directly below the pattern input to find and highlight all matches throughout the text.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Are my regex patterns and test strings sent to an external server?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. All regular expression compilation and string matching execute entirely client-side in your browser. Neither your regular expression pattern nor the text in the test string area is transmitted over the internet or saved to any external server.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                How does the tool handle infinite loops on zero-length matches?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                When testing patterns that can match zero characters (such as \b or a*), the tester automatically advances the engine's lastIndex pointer by one character whenever a zero-length match is detected. In addition, execution is capped at 1,000 matches to prevent runaway loops from freezing your browser tab.
              </p>
            </div>
            <div className="pt-3">
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                What is the difference between the Multiline (m) and Dotall (s) flags?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Multiline (m) flag causes the ^ and $ boundary anchors to match the start and end of each individual line within a multiline string, rather than just the beginning and end of the entire input. The Dotall (s) flag causes the wildcard dot (.) character to match newline characters (\n and \r), which it normally skips.
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: Related Tools & In-Depth Guides */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            Related Developer Tools &amp; Regex Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Related Developer Tools</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/cron-builder/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Builder — Schedule visualizer &amp; POSIX parser
                </Link>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> JSON Formatter — Format and validate structured JSON
                </Link>
                <Link to="/contrast-checker/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Contrast Checker — Test WCAG color contrast ratios
                </Link>
              </div>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Regex &amp; Parsing Guides</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/regex-tester/cheat-sheet/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Regex Syntax Cheat Sheet &amp; Common Patterns
                </Link>
                <Link to="/regex-tester/invalid-regular-expression/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Fixing &quot;Invalid Regular Expression&quot; Errors
                </Link>
                <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Schedule Syntax Explained
                </Link>
              </div>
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
                    "name": "Which regular expression engine does this tester use?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "This tool uses your browser's native JavaScript RegExp engine (ECMAScript specification). It supports all standard modern features including Unicode property escapes, named and numbered capture groups, lookaheads, and lookbehinds. Patterns are evaluated identically to how RegExp runs in Node.js and modern web browsers."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Why is only the first match highlighted in my test string?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "If only the first match is highlighted, the Global (g) flag is disabled. When g is unchecked, the regular expression engine stops immediately after finding the first match in your test string. Enable the g checkbox directly below the pattern input to find and highlight all matches throughout the text."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Are my regex patterns and test strings sent to an external server?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "No. All regular expression compilation and string matching execute entirely client-side in your browser. Neither your regular expression pattern nor the text in the test string area is transmitted over the internet or saved to any external server."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "How does the tool handle infinite loops on zero-length matches?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "When testing patterns that can match zero characters (such as \\b or a*), the tester automatically advances the engine's lastIndex pointer by one character whenever a zero-length match is detected. In addition, execution is capped at 1,000 matches to prevent runaway loops from freezing your browser tab."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What is the difference between the Multiline (m) and Dotall (s) flags?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "The Multiline (m) flag causes the ^ and $ boundary anchors to match the start and end of each individual line within a multiline string, rather than just the beginning and end of the entire input. The Dotall (s) flag causes the wildcard dot (.) character to match newline characters (\\n and \\r), which it normally skips."
                    }
                  }
                ]
              },
              {
                "@type": "HowTo",
                "name": "How to Test Regular Expressions with Live Highlighting",
                "description": "Step-by-step instructions to test, validate, and inspect JavaScript regular expressions and capture groups.",
                "step": [
                  {
                    "@type": "HowToStep",
                    "position": 1,
                    "name": "Enter Pattern",
                    "text": "Type or paste your pattern into the Regular Expression field between the delimiting slashes."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 2,
                    "name": "Configure Flags",
                    "text": "Toggle flags like Global (g) to find all occurrences, Case Insensitive (i), or Multiline (m)."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 3,
                    "name": "Supply Test String",
                    "text": "Paste your sample text into the Test String area. Matches highlight immediately with synchronized scrolling."
                  },
                  {
                    "@type": "HowToStep",
                    "position": 4,
                    "name": "Inspect Results",
                    "text": "Review match indices, full matched text, and separated capture groups in the Match Results panel."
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
