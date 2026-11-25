import { Mail } from 'lucide-react';

// Replace this placeholder with the real contact address before deploying.
// It is used both as the displayed text and in the mailto: link below.
const CONTACT_EMAIL = 'aniketsaini9675@gmail.com';

export function Contact() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col h-full gap-6">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Mail className="text-primary" />
          Contact Us
        </h1>
        <p className="text-muted-foreground mt-1">
          Found a bug or have a suggestion? Reach out.
        </p>
      </div>

      <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-1">Email us</h2>
          <p className="text-muted-foreground text-sm">
            The fastest way to reach us is by email:
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-primary hover:underline font-semibold text-sm break-all"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-1">What to include</h2>
          <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
            <li>Bug reports: the page URL and the steps to reproduce the issue.</li>
            <li>Tool suggestions: what you'd like Quietbench to do.</li>
            <li>Privacy questions: see our <a href="/privacy-policy/" className="text-primary hover:underline">Privacy Policy</a> first — all tools run entirely in your browser.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

