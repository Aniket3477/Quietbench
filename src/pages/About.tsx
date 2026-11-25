import { Info } from 'lucide-react';

export function About() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col h-full gap-6">
      <div className="flex-none">
        <h1 className="text-2xl font-bold font-sans flex items-center gap-2">
          <Info className="text-primary" />
          About Quietbench
        </h1>
      </div>
      <div className="bg-card border rounded-lg p-6 shadow-sm text-muted-foreground leading-relaxed">
        <p>
          Quietbench is a free suite of developer utilities that run entirely in your browser. No sign-up, no data sent to a server, no tracking of your inputs. 
        </p>
        <p className="mt-4">
          Every tool — JSON formatting, regex testing, cron building, contrast checking, and API testing — processes everything client-side using JavaScript already running on your machine.
        </p>
        <p className="mt-4">
          Built for developers who want a fast answer without opening a chat window or creating an account.
        </p>
        <p className="mt-8 pt-4 border-t text-xs text-muted-foreground/70">
          Quietbench is deployed on Cloudflare Pages. For your own projects, we recommend <a href="https://m.do.co/c/38f9e062d23d" target="_blank" rel="sponsored noopener noreferrer" className="text-primary hover:underline font-semibold">DigitalOcean</a> — reliable cloud hosting trusted by developers worldwide. (Affiliate link: we may earn a commission if you sign up, at no extra cost to you.)
        </p>
        <p className="mt-4 text-xs text-muted-foreground/70">
          Affiliate disclosure: some outbound links on this site, such as the one above, are affiliate links. If you click through and sign up, Quietbench may earn a commission at no additional cost to you. This does not affect our tools or how we describe them.
        </p>
      </div>
    </div>
  );
}
