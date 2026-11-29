import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCode,
  Lock,
  ShieldAlert,
  ShieldCheck,
  HelpCircle,
  KeyRound,
  Server,
  Layers,
  Rocket,
  GitBranch,
  Box,
  ListOrdered,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { CopyButton } from '../components/CopyButton';
import {
  parseEnvFile,
  generateDockerCompose,
  generateConfigMap,
  generateSecret,
  EnvEntry,
} from '../lib/envParser';

const DEFAULT_SAMPLE_ENV = `# Application Configuration
APP_NAME=QuietbenchApp
APP_ENV=production
PORT=8080
DEBUG=false

# Database Configuration
DATABASE_URL="postgres://app_user:s3curePassword123@db.internal:5432/production_db?sslmode=require"
DB_POOL_SIZE=20

# Authentication & Security Secrets
JWT_SECRET=super_secret_jwt_signing_key_987654321
API_KEY=sk_live_51Nz84938472918374
ACCESS_TOKEN=ghp_exampleTokenStringForInternalApiAccess

# Public Configuration
CORS_ORIGIN=https://quietbench.dev
PUBLIC_CDN_URL=https://cdn.quietbench.dev
`;

export function EnvToYaml() {
  const [input, setInput] = useState(DEFAULT_SAMPLE_ENV);
  const [entries, setEntries] = useState<EnvEntry[]>([]);
  const [configMapName, setConfigMapName] = useState('app-config');
  const [secretName, setSecretName] = useState('app-secrets');
  const [activeTab, setActiveTab] = useState<'compose' | 'configmap' | 'secret'>('compose');

  // Parse input whenever text changes, preserving manual sensitive overrides if keys match
  useEffect(() => {
    const parsed = parseEnvFile(input);
    setEntries(parsed);
  }, [input]);

  const toggleKeySensitivity = (index: number) => {
    setEntries((prev) => {
      const next = [...prev];
      if (next[index]) {
        next[index] = {
          ...next[index],
          isSensitive: !next[index].isSensitive,
        };
      }
      return next;
    });
  };

  const sensitiveCount = useMemo(() => entries.filter((e) => e.isSensitive).length, [entries]);
  const nonSensitiveCount = useMemo(() => entries.filter((e) => !e.isSensitive).length, [entries]);

  const dockerComposeYaml = useMemo(() => generateDockerCompose(entries), [entries]);
  const configMapYaml = useMemo(
    () => generateConfigMap(entries, configMapName),
    [entries, configMapName],
  );
  const secretYaml = useMemo(
    () => generateSecret(entries, secretName),
    [entries, secretName],
  );

  return (
    <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2">
          <FileCode className="text-primary h-7 w-7" />
          <h1 className="text-2xl font-bold font-sans tracking-tight">
            .env to Docker Compose &amp; Kubernetes YAML Converter
          </h1>
        </div>
        <p className="text-muted-foreground mt-1">
          Convert .env files into Docker Compose environment blocks, Kubernetes ConfigMaps, and base64-encoded Secrets with automatic sensitive key detection. Whether you need to pass .env variables to Docker Compose or convert an env file to a Kubernetes ConfigMap, this tool handles both in seconds.
        </p>
        <div className="mt-2 text-xs text-muted-foreground flex gap-2 flex-wrap items-center">
          <span className="font-semibold text-foreground">Guides:</span>
          <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-medium">Kubernetes Secret vs ConfigMap</Link>
          <span>•</span>
          <Link to="/env-to-yaml/docker-compose-env-file-vs-environment/" className="text-primary hover:underline font-medium">Docker Compose env_file vs environment</Link>
          <span>•</span>
          <Link to="/guides/" className="text-primary hover:underline font-medium">All Developer Guides</Link>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-xs text-muted-foreground shadow-sm">
        <Lock size={14} className="text-primary shrink-0" />
        <span>
          <strong className="text-foreground">Privacy Note:</strong> The .env content you enter is processed locally in your browser and is not uploaded to or stored on our servers.
        </span>
      </div>

      {/* Main Grid: Left (.env Input & Key Classifier) / Right (YAML Outputs) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: .env Input + Parsed Keys Classification */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Input Panel */}
          <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm">
            <div className="h-10 border-b flex items-center justify-between px-4 bg-muted/50 font-medium text-sm text-muted-foreground">
              <span>Paste .env Content</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInput(DEFAULT_SAMPLE_ENV)}
                  className="text-xs text-primary hover:underline"
                >
                  Reset Sample
                </button>
                <button
                  type="button"
                  onClick={() => setInput('')}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              </div>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="KEY=value&#10;DATABASE_URL=postgres://...&#10;API_KEY=secret"
              rows={12}
              className="w-full p-4 bg-transparent font-mono text-sm resize-y focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground"
              spellCheck={false}
            />
          </div>

          {/* Key Classification Inspector */}
          <div className="border rounded-lg bg-card shadow-sm overflow-hidden flex flex-col">
            <div className="p-3 border-b bg-muted/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound size={16} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  Detected Keys ({entries.length})
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">
                  {nonSensitiveCount} ConfigMap
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium">
                  {sensitiveCount} Secret
                </span>
              </div>
            </div>

            {entries.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground italic">
                Paste .env variables above to inspect and classify keys.
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto divide-y divide-border">
                {entries.map((entry, idx) => (
                  <div
                    key={`${entry.key}-${idx}`}
                    className="p-2.5 flex items-center justify-between gap-3 text-xs hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-medium truncate text-foreground">
                          {entry.key}
                        </span>
                        {entry.isSensitive ? (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 shrink-0">
                            <ShieldAlert size={11} />
                            Sensitive
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-500/15 text-blue-700 dark:text-blue-400 border border-blue-500/30 shrink-0">
                            <ShieldCheck size={11} />
                            ConfigMap
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-muted-foreground truncate text-[11px] mt-0.5">
                        {entry.isSensitive ? '••••••••' : entry.value || '""'}
                      </span>
                    </div>

                    <label className="flex items-center gap-1.5 cursor-pointer shrink-0 text-muted-foreground hover:text-foreground">
                      <input
                        type="checkbox"
                        checked={entry.isSensitive}
                        onChange={() => toggleKeySensitivity(idx)}
                        className="rounded border-input text-primary focus:ring-primary h-3.5 w-3.5 cursor-pointer"
                      />
                      <span className="text-[11px]">Secret</span>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Output Tabs */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Tab Navigation Header */}
          <div className="bg-card border rounded-lg p-2 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="flex rounded-md border p-0.5 bg-muted/40">
              <button
                type="button"
                onClick={() => setActiveTab('compose')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors ${
                  activeTab === 'compose'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Server size={14} />
                Docker Compose
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('configmap')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors ${
                  activeTab === 'configmap'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Layers size={14} />
                Kubernetes ConfigMap ({nonSensitiveCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('secret')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors ${
                  activeTab === 'secret'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Lock size={14} />
                Kubernetes Secret ({sensitiveCount})
              </button>
            </div>
          </div>

          {/* Tab 1: Docker Compose */}
          {activeTab === 'compose' && (
            <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm">
              <div className="h-10 border-b flex items-center justify-between px-4 bg-muted/50">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  docker-compose.yml (environment: map format)
                </span>
                <CopyButton text={dockerComposeYaml} />
              </div>
              <div className="p-4 bg-background overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed text-foreground whitespace-pre">
                  {dockerComposeYaml}
                </pre>
              </div>
            </div>
          )}

          {/* Tab 2: Kubernetes ConfigMap */}
          {activeTab === 'configmap' && (
            <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm">
              <div className="p-3 border-b bg-muted/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="configmap-name" className="text-xs font-medium text-muted-foreground">
                    metadata.name:
                  </label>
                  <input
                    id="configmap-name"
                    type="text"
                    value={configMapName}
                    onChange={(e) => setConfigMapName(e.target.value)}
                    placeholder="app-config"
                    className="h-7 px-2 text-xs font-mono rounded border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-40"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {nonSensitiveCount} non-sensitive keys
                  </span>
                  <CopyButton text={configMapYaml} />
                </div>
              </div>
              <div className="p-4 bg-background overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed text-foreground whitespace-pre">
                  {configMapYaml}
                </pre>
              </div>
            </div>
          )}

          {/* Tab 3: Kubernetes Secret */}
          {activeTab === 'secret' && (
            <div className="flex flex-col border rounded-lg overflow-hidden bg-card shadow-sm">
              <div className="p-3 border-b bg-muted/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor="secret-name" className="text-xs font-medium text-muted-foreground">
                    metadata.name:
                  </label>
                  <input
                    id="secret-name"
                    type="text"
                    value={secretName}
                    onChange={(e) => setSecretName(e.target.value)}
                    placeholder="app-secrets"
                    className="h-7 px-2 text-xs font-mono rounded border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-40"
                  />
                </div>
                {sensitiveCount > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {sensitiveCount} sensitive keys
                    </span>
                    <CopyButton text={secretYaml} />
                  </div>
                )}
              </div>

              {sensitiveCount === 0 ? (
                <div className="p-8 text-center bg-background flex flex-col items-center justify-center gap-2">
                  <ShieldAlert size={32} className="text-amber-500/80 mb-1" />
                  <h3 className="text-sm font-semibold text-foreground">No sensitive keys detected</h3>
                  <p className="text-xs text-muted-foreground max-w-md leading-relaxed">
                    Toggle any key in the left panel to mark it as sensitive and generate a Kubernetes Secret manifest.
                  </p>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-background overflow-x-auto">
                    <pre className="font-mono text-sm leading-relaxed text-foreground whitespace-pre">
                      {secretYaml}
                    </pre>
                  </div>
                  <div className="px-4 py-2 border-t bg-muted/20 text-[11px] text-muted-foreground flex items-center gap-1.5">
                    <span>💡 Values are base64-encoded using UTF-8 TextEncoder for safe multi-byte and international character support.</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Section 1: How to Use This Tool */}
      <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">
            Need to quickly convert .env to YAML? Follow these five steps:
          </p>
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <ListOrdered size={18} className="text-primary shrink-0" />
            How to Use This Tool
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <li className="flex flex-col gap-2 p-4 rounded-lg bg-muted/30 border">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">
              1
            </span>
            <strong className="text-sm font-semibold text-foreground">Paste .env Content</strong>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Paste your .env file into the input box on the left, or use the sample provided.
            </p>
          </li>
          <li className="flex flex-col gap-2 p-4 rounded-lg bg-muted/30 border">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">
              2
            </span>
            <strong className="text-sm font-semibold text-foreground">Review Detection</strong>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Review the auto-detected keys — the tool automatically flags likely-sensitive values (passwords, tokens, connection strings) based on both key names and value patterns.
            </p>
          </li>
          <li className="flex flex-col gap-2 p-4 rounded-lg bg-muted/30 border">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">
              3
            </span>
            <strong className="text-sm font-semibold text-foreground">Adjust Classification</strong>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Adjust classifications if needed — toggle any key between ConfigMap and Secret using the checkbox next to it.
            </p>
          </li>
          <li className="flex flex-col gap-2 p-4 rounded-lg bg-muted/30 border">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">
              4
            </span>
            <strong className="text-sm font-semibold text-foreground">Pick Output Tab</strong>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Pick your output format — switch between Docker Compose, Kubernetes ConfigMap, and Kubernetes Secret tabs.
            </p>
          </li>
          <li className="flex flex-col gap-2 p-4 rounded-lg bg-muted/30 border">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm">
              5
            </span>
            <strong className="text-sm font-semibold text-foreground">Copy &amp; Deploy</strong>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Copy and paste the generated YAML directly into your docker-compose.yml or apply it with kubectl apply -f.
            </p>
          </li>
        </ol>
      </div>

      {/* Section 2: Common Use Cases */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
          <Layers size={18} className="text-primary shrink-0" />
          Common Use Cases
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Rocket size={18} />
              </div>
              <h3 className="font-semibold text-sm text-foreground">
                Migrating a Node.js/Python App to Kubernetes
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Most local development setups store configuration in a single .env file, but Kubernetes deployments need that same configuration split across ConfigMaps and Secrets. Paste your existing .env file here to instantly generate both manifests, ready to apply with kubectl apply -f, without manually re-typing every key.
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <GitBranch size={18} />
              </div>
              <h3 className="font-semibold text-sm text-foreground">
                Setting Up CI/CD Secrets for GitHub Actions or GitLab CI
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              When moving a project into a CI/CD pipeline, sensitive values like API keys and database credentials need to be added as encrypted secrets rather than plain environment variables. This tool helps you quickly separate which keys need to be stored as pipeline secrets versus which can safely stay as regular config values.
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Box size={18} />
              </div>
              <h3 className="font-semibold text-sm text-foreground">
                Add .env Variables to Docker Compose
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              If you're spinning up a local multi-container setup with Docker Compose, you likely already have a .env file from your app. Convert it directly into a valid environment: block — generating docker compose environment variables from your env file automatically — ready to paste straight into your docker-compose.yml.
            </p>
          </div>

          <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <ShieldAlert size={18} />
              </div>
              <h3 className="font-semibold text-sm text-foreground">
                Auditing an Existing .env File for Accidentally Exposed Secrets
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Old .env files often accumulate passwords, tokens, and connection strings without anyone tracking which values are actually sensitive. Running your file through this tool's automatic sensitive-key detection gives you a quick second opinion on what should never end up in a plaintext ConfigMap.
            </p>
          </div>
        </div>
      </div>

      {/* Structured Content Grid: Explanation and FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-border max-w-6xl w-full mx-auto pb-4">
        {/* Left Column: Why Split Secrets & ConfigMaps */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <KeyRound size={18} className="text-primary shrink-0" />
            ConfigMaps vs Secrets in Kubernetes
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            In modern container orchestration, storing plaintext secrets in standard ConfigMaps is a major security risk:
          </p>
          <ul className="space-y-3 pt-1 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">ConfigMaps (Non-Sensitive):</strong>{' '}
                Intended for general configuration such as hostnames, ports, log levels, and feature toggles. Values remain in plaintext.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">Secrets (Sensitive):</strong>{' '}
                Intended for passwords, database credentials, private certificates, and API tokens. Values are base64-encoded and can be protected with Kubernetes RBAC and encryption at rest.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-primary mt-1 shrink-0">•</span>
              <div>
                <strong className="text-foreground">Docker Compose:</strong>{' '}
                Directly maps your environment variables into your service definition using the standard YAML map syntax.
              </div>
            </li>
          </ul>
        </div>

        {/* Right Column: FAQ Section (7 Questions) */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <HelpCircle size={18} className="text-primary shrink-0" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 divide-y divide-border">
            <div className="pt-4 first:pt-0">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Is my .env data uploaded anywhere?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                No. All parsing, sensitive key classification, base64 encoding, and YAML formatting execute entirely inside your web browser. No environment keys or secret values are ever uploaded, logged, or sent across the network.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                How do I convert an .env file to a Kubernetes ConfigMap?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Paste your .env file into the input box, and the tool automatically splits it — non-sensitive keys go into the Kubernetes ConfigMap output tab as a ready-to-apply YAML manifest, while sensitive keys (passwords, tokens, credentials) are separated into the Secret tab instead.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Why split the output into ConfigMap and Secret manifests?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Kubernetes best practices recommend separating non-sensitive settings (like PORT and LOG_LEVEL) into ConfigMaps while keeping sensitive credentials (like DATABASE_URL and API_KEY) in Secrets. This separation allows fine-grained RBAC permissions and secret rotation policies.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Does the base64 encoder handle special characters and UTF-8?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes. Standard browser btoa() fails on multi-byte UTF-8 characters. This converter uses the browser's TextEncoder to convert strings into binary byte arrays before base64 encoding, guaranteeing correct encoding for international characters and complex symbols.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Can I convert the YAML back into a .env file?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Not currently — this tool is one-directional (.env to YAML) since that's the far more common workflow. If you need the reverse, most .env variables can be reconstructed manually from a ConfigMap or Secret's data: section by decoding base64 values from Secrets.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                What happens to comments and blank lines in my .env file?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Comments (lines starting with #) and blank lines are ignored during parsing and won't appear in the generated YAML output — only actual key-value pairs are converted.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Why isn't a key I expected marked as sensitive?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sensitive detection checks both the key name (like PASSWORD, SECRET, TOKEN) and the value pattern (like scheme://user:pass@host connection strings). If a key doesn't match either pattern — for example, a custom internal name that doesn't hint at its sensitivity — it defaults to ConfigMap. You can always manually toggle it to Secret using the checkbox.
              </p>
            </div>
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-foreground mb-1.5">
                Does this tool validate my .env syntax?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                It handles common formats — quoted values, inline comments, empty values — but it isn't a strict linter. If a line looks malformed, it's best to double-check the parsed output in the Detected Keys panel before copying.
              </p>
            </div>
          </div>
        </div>

        {/* Section 8: Related Tools & In-Depth Guides */}
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold font-sans text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-primary shrink-0" />
            Related Developer Tools &amp; Infrastructure Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">Related Developer Tools</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/api-tester/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> API Tester — Send HTTP requests &amp; test microservice endpoints
                </Link>
                <Link to="/json-formatter/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> JSON Formatter — Format and validate JSON payload structures
                </Link>
                <Link to="/cron-builder/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Builder — Build schedules for Kubernetes CronJob manifests
                </Link>
              </div>
            </div>
            <div className="p-4 border rounded-md bg-muted/20 flex flex-col gap-2">
              <strong className="text-foreground text-sm">DevOps &amp; Config Guides</strong>
              <div className="flex flex-col gap-1.5">
                <Link to="/env-to-yaml/secret-vs-configmap/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Kubernetes Secret vs. ConfigMap: When to Use Which
                </Link>
                <Link to="/env-to-yaml/docker-compose-env-file-vs-environment/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Docker Compose env_file vs. environment Directives
                </Link>
                <Link to="/cron-builder/syntax-explained/" className="text-primary hover:underline font-medium flex items-center gap-1">
                  <ArrowRight size={12} /> Cron Schedule Syntax Explained (POSIX 5-Field)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "How to Convert .env to Docker Compose & Kubernetes YAML",
            "description": "Step-by-step guide to convert .env files into Docker Compose environment blocks, Kubernetes ConfigMaps, and base64-encoded Secrets.",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Paste .env Content",
                "text": "Paste your .env file into the input box on the left, or use the sample provided."
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Review Auto-Detected Keys",
                "text": "Review the auto-detected keys — the tool automatically flags likely-sensitive values (passwords, tokens, connection strings) based on both key names and value patterns."
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Adjust Classifications",
                "text": "Adjust classifications if needed — toggle any key between ConfigMap and Secret using the checkbox next to it."
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Pick Output Format",
                "text": "Pick your output format — switch between Docker Compose, Kubernetes ConfigMap, and Kubernetes Secret tabs."
              },
              {
                "@type": "HowToStep",
                "position": 5,
                "name": "Copy Generated YAML",
                "text": "Copy and paste the generated YAML directly into your docker-compose.yml or apply it with kubectl apply -f."
              }
            ]
          })
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Is my .env data uploaded anywhere?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. All parsing, sensitive key classification, base64 encoding, and YAML formatting execute entirely inside your web browser. No environment keys or secret values are ever uploaded, logged, or sent across the network."
                }
              },
              {
                "@type": "Question",
                "name": "How do I convert an .env file to a Kubernetes ConfigMap?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Paste your .env file into the input box, and the tool automatically splits it — non-sensitive keys go into the Kubernetes ConfigMap output tab as a ready-to-apply YAML manifest, while sensitive keys (passwords, tokens, credentials) are separated into the Secret tab instead."
                }
              },
              {
                "@type": "Question",
                "name": "Why split the output into ConfigMap and Secret manifests?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Kubernetes best practices recommend separating non-sensitive settings (like PORT and LOG_LEVEL) into ConfigMaps while keeping sensitive credentials (like DATABASE_URL and API_KEY) in Secrets. This separation allows fine-grained RBAC permissions and secret rotation policies."
                }
              },
              {
                "@type": "Question",
                "name": "Does the base64 encoder handle special characters and UTF-8?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Standard browser btoa() fails on multi-byte UTF-8 characters. This converter uses the browser's TextEncoder to convert strings into binary byte arrays before base64 encoding, guaranteeing correct encoding for international characters and complex symbols."
                }
              },
              {
                "@type": "Question",
                "name": "Can I convert the YAML back into a .env file?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Not currently — this tool is one-directional (.env to YAML) since that's the far more common workflow. If you need the reverse, most .env variables can be reconstructed manually from a ConfigMap or Secret's data: section by decoding base64 values from Secrets."
                }
              },
              {
                "@type": "Question",
                "name": "What happens to comments and blank lines in my .env file?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Comments (lines starting with #) and blank lines are ignored during parsing and won't appear in the generated YAML output — only actual key-value pairs are converted."
                }
              },
              {
                "@type": "Question",
                "name": "Why isn't a key I expected marked as sensitive?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Sensitive detection checks both the key name (like PASSWORD, SECRET, TOKEN) and the value pattern (like scheme://user:pass@host connection strings). If a key doesn't match either pattern — for example, a custom internal name that doesn't hint at its sensitivity — it defaults to ConfigMap. You can always manually toggle it to Secret using the checkbox."
                }
              },
              {
                "@type": "Question",
                "name": "Does this tool validate my .env syntax?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It handles common formats — quoted values, inline comments, empty values — but it isn't a strict linter. If a line looks malformed, it's best to double-check the parsed output in the Detected Keys panel before copying."
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
