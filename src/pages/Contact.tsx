import { Mail, Clock, ShieldCheck, Bug, Lightbulb, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'aniketsaini9675@gmail.com';

export function Contact() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col h-full gap-8 py-4">
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <Mail size={16} />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Contact Quietbench Support &amp; Feedback
        </h1>
        <p className="text-lg text-muted-foreground mt-3 max-w-2xl leading-relaxed">
          Have feedback, found a parsing edge-case, or want to suggest a new client-side developer utility? We welcome direct feedback from developers.
        </p>
      </div>

      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-6">
        {/* Direct Email Card */}
        <div className="bg-muted/20 border rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Primary Contact Email</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-primary hover:underline font-bold text-lg break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-background px-3 py-2 rounded-md border shrink-0">
            <Clock size={15} className="text-primary" />
            <span>Expected response: <strong>24–48 hours</strong></span>
          </div>
        </div>

        {/* Categories of Inquiries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground pt-2">
          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm flex items-center gap-1.5">
              <Bug size={15} className="text-primary" />
              Bug Reports &amp; Parser Edge Cases
            </strong>
            <p className="leading-relaxed">
              If a tool produced an unexpected result or threw an error on valid input, please include the page URL, browser name/version, and a sanitized snippet of the input data that caused the issue.
            </p>
          </div>

          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm flex items-center gap-1.5">
              <Lightbulb size={15} className="text-primary" />
              Feature &amp; Tool Suggestions
            </strong>
            <p className="leading-relaxed">
              Looking for a specific developer utility that operates strictly client-side without registration? Share your workflow bottleneck and how a browser-based tool could solve it.
            </p>
          </div>

          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-primary" />
              Security Vulnerability Disclosure
            </strong>
            <p className="leading-relaxed">
              Quietbench runs client-side, but if you identify a security concern regarding our Content Security Policy, headers, or static bundle dependencies, report it directly for priority review within 24 hours.
            </p>
          </div>

          <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
            <strong className="text-foreground text-sm flex items-center gap-1.5">
              <MessageSquare size={15} className="text-primary" />
              Privacy Inquiries
            </strong>
            <p className="leading-relaxed">
              Have questions about how tool inputs are handled locally in your browser? Review our{' '}
              <Link to="/privacy-policy/" className="text-primary hover:underline font-semibold">
                Privacy Policy
              </Link>{' '}
              or email us anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
