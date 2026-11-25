import { Link } from 'react-router-dom';
import {
  FileCode,
  ArrowRight,
  Server,
  Layers,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Terminal,
  ShieldAlert,
} from 'lucide-react';

export function DockerComposeEnvFileVsEnvironment() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Visible Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link to="/env-to-yaml/" className="hover:text-foreground transition-colors">.env to YAML</Link>
        <span>/</span>
        <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">Docker Compose: env_file vs environment</span>
      </nav>

      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <FileCode size={16} />
          <span>Docker Architecture &amp; Configuration</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Docker Compose: env_file vs environment Explained
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            Configuring environment variables in Docker Compose is one of the most frequent sources of configuration bugs for containerized development and deployment workflows. Docker Compose provides two distinct attributes inside <code className="bg-muted px-1 rounded font-mono">docker-compose.yml</code> to pass variables into containers: <code className="bg-muted px-1 rounded font-mono">environment</code> and <code className="bg-muted px-1 rounded font-mono">env_file</code>.
          </p>
          <p>
            In addition to these two attributes, Docker Compose automatically reads a default root <code className="bg-muted px-1 rounded font-mono">.env</code> file for variable interpolation across your compose manifest. Understanding how these mechanisms interact, their strict evaluation precedence, and quoting rules prevents accidental value overrides, leaked secrets, and broken container startups.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: The Two Mechanisms */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            How environment and env_file Work
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Both attributes inject environment variables into the running container process, but they differ in how and where variables are defined:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-border rounded-lg p-4 bg-muted/20 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                <Server size={18} className="text-primary" />
                <span>The environment Attribute</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Defines key-value pairs directly inside the <code className="bg-muted px-1 rounded font-mono">docker-compose.yml</code> manifest using either map or array syntax.
              </p>
              <pre className="text-xs font-mono bg-background p-3 rounded border text-foreground overflow-x-auto mt-1">
{`services:
  web:
    image: node:20-alpine
    environment:
      NODE_ENV: production
      PORT: "8080"`}
              </pre>
            </div>

            <div className="border border-border rounded-lg p-4 bg-muted/20 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                <Layers size={18} className="text-primary" />
                <span>The env_file Attribute</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Points to one or more external text files. Compose parses each line and passes the resulting variables into the container environment.
              </p>
              <pre className="text-xs font-mono bg-background p-3 rounded border text-foreground overflow-x-auto mt-1">
{`services:
  web:
    image: node:20-alpine
    env_file:
      - .env.common
      - .env.production`}
              </pre>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: Variable Precedence Order */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Evaluation Precedence (Highest to Lowest)
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            When the same variable name is defined in multiple places, Docker Compose resolves the final value according to a strict precedence hierarchy:
          </p>

          <div className="space-y-2 border rounded-lg overflow-hidden">
            <div className="flex items-center gap-3 p-3 bg-primary/10 border-b">
              <span className="font-bold text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded shrink-0">1. Highest</span>
              <div className="text-xs">
                <strong className="text-foreground">Host Shell Environment:</strong> Variables set in your terminal when executing <code className="bg-background px-1 rounded font-mono">TAG=v2.0 docker compose up</code> override everything else.
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/40 border-b">
              <span className="font-bold text-xs bg-muted text-foreground px-2 py-0.5 rounded shrink-0">2. High</span>
              <div className="text-xs">
                <strong className="text-foreground">environment Attribute:</strong> Key-value definitions written inside the service's <code className="bg-background px-1 rounded font-mono">environment:</code> block override values from external env files.
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/30 border-b">
              <span className="font-bold text-xs bg-muted text-foreground px-2 py-0.5 rounded shrink-0">3. Medium</span>
              <div className="text-xs">
                <strong className="text-foreground">env_file Attribute:</strong> Variables loaded from files declared under <code className="bg-background px-1 rounded font-mono">env_file:</code>. If multiple files are listed, files lower in the list override earlier ones.
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/20">
              <span className="font-bold text-xs bg-muted text-foreground px-2 py-0.5 rounded shrink-0">4. Lowest</span>
              <div className="text-xs">
                <strong className="text-foreground">Dockerfile ENV Directives:</strong> Default variables specified in the container image's <code className="bg-background px-1 rounded font-mono">ENV</code> instruction act as fallbacks if not overridden above.
              </div>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Root .env vs env_file */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Root .env Interpolation vs Container Runtime Injection
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The single most common misunderstanding in Docker Compose is assuming that placing a <code className="bg-muted px-1 rounded font-mono">.env</code> file in your project directory automatically makes those variables available inside your containers.
          </p>
          <div className="border border-amber-500/20 rounded-lg p-4 bg-amber-500/5 text-sm text-muted-foreground flex gap-2.5 leading-relaxed">
            <AlertTriangle className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" size={18} />
            <div>
              <strong>Docker Compose uses the root .env file for YAML interpolation:</strong> When Compose starts, it parses the default <code className="bg-muted px-1 rounded font-mono">.env</code> file in the current working directory strictly to substitute variables into <code className="bg-muted px-1 rounded font-mono">docker-compose.yml</code> (such as <code className="bg-muted px-1 rounded font-mono">image: "redis:$&#123;REDIS_VERSION&#125;"</code>).
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed text-sm">
            Unless a variable in the root <code className="bg-muted px-1 rounded font-mono">.env</code> is explicitly referenced inside an <code className="bg-muted px-1 rounded font-mono">environment:</code> block or the file is declared under <code className="bg-muted px-1 rounded font-mono">env_file: [.env]</code>, it will <strong>not</strong> be passed into the container process.
          </p>

          <div className="bg-background border rounded-lg p-4 font-mono text-xs text-foreground overflow-x-auto leading-relaxed">
            <span className="text-muted-foreground"># docker-compose.yml</span><br />
            services:<br />
            &nbsp;&nbsp;app:<br />
            &nbsp;&nbsp;&nbsp;&nbsp;image: myapp:$&#123;APP_TAG&#125; <span className="text-muted-foreground"># Interpolated from root .env</span><br />
            &nbsp;&nbsp;&nbsp;&nbsp;env_file:<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- .env <span className="text-muted-foreground"># Explicitly injects all variables from .env into container</span>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 4: Quoting and Formatting Pitfalls */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            Quoting &amp; Formatting Gotchas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Formatting differences between YAML files and flat environment files can corrupt injected values:
          </p>

          <div className="space-y-3 text-xs text-muted-foreground">
            <div className="border rounded-lg p-3 bg-muted/20">
              <strong className="text-foreground text-sm block mb-1">Inline Comments:</strong>
              In an external <code className="bg-muted px-1 rounded font-mono">env_file</code>, unquoted lines like <code className="bg-muted px-1 rounded font-mono">PASSWORD=secret # db pass</code> may include the trailing comment as part of the password string depending on the Compose version. Always use quotes or isolate comments on preceding lines.
            </div>
            <div className="border rounded-lg p-3 bg-muted/20">
              <strong className="text-foreground text-sm block mb-1">Quotes in env_file:</strong>
              In standard <code className="bg-muted px-1 rounded font-mono">env_file</code> files, surrounding double quotes (<code className="bg-muted px-1 rounded font-mono">KEY="value"</code>) are often preserved literally as quotes in the environment value. By contrast, in YAML <code className="bg-muted px-1 rounded font-mono">environment:</code> blocks, the YAML parser strips the outer quotes and injects the clean string.
            </div>
            <div className="border rounded-lg p-3 bg-muted/20">
              <strong className="text-foreground text-sm block mb-1">Special YAML Characters:</strong>
              Values in <code className="bg-muted px-1 rounded font-mono">environment:</code> containing colons, curly braces, or boolean words (<code className="bg-muted px-1 rounded font-mono">true</code>, <code className="bg-muted px-1 rounded font-mono">false</code>, <code className="bg-muted px-1 rounded font-mono">yes</code>, <code className="bg-muted px-1 rounded font-mono">no</code>) must be double-quoted to prevent YAML type coercion.
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Inspecting Resolved Variables */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Inspecting Resolved Configurations
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm">
            To verify exactly what variables and values Docker Compose will inject after all files, precedence rules, and shell interpolations are resolved, execute the <code className="bg-muted px-1 rounded font-mono">config</code> command:
          </p>
          <div className="bg-background border rounded p-3 font-mono text-xs text-foreground">
            docker compose config
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            This prints the complete, normalized YAML representation of your services with all interpolations evaluated and merged, allowing you to catch overwritten keys or missing defaults before launching containers.
          </p>
        </section>

      </div>

      {/* Cross-links to related guides */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Migrating to Kubernetes?{' '}
            <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-semibold">
              Kubernetes Secret vs ConfigMap Guide
            </Link>
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Browse all topics:{' '}
            <Link to="/guides/" className="text-primary hover:underline font-semibold">
              Developer Knowledge Base
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <FileCode className="text-primary" size={20} />
            Generate valid Docker Compose environment blocks instantly
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Convert .env files into properly quoted Docker Compose YAML and Kubernetes ConfigMaps in your browser.
          </p>
        </div>
        <Link
          to="/env-to-yaml/"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-5 py-3 rounded-lg shadow transition-all duration-200 shrink-0 text-sm"
        >
          Open .env to YAML Converter
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
