import { Link } from 'react-router-dom';
import {
  FileCode,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Layers,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';

export function KubernetesSecretVsConfigmap() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 py-4">
      {/* Visible Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link to="/env-to-yaml/" className="hover:text-foreground transition-colors">.env to YAML</Link>
        <span>/</span>
        <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">Kubernetes Secret vs ConfigMap</span>
      </nav>

      {/* Header */}
      <div className="flex-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-2">
          <FileCode size={16} />
          <span>Kubernetes Configuration Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground font-sans">
          Kubernetes Secret vs ConfigMap: What Goes Where
        </h1>
        <div className="text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed flex flex-col gap-4">
          <p>
            When containerizing applications and migrating from local development environments to Kubernetes clusters, configuration data stored in flat <code className="bg-muted px-1 rounded">.env</code> files must be decoupled from application container images. Kubernetes provides two primary resource primitives for injecting configuration into Pods at runtime: <strong>ConfigMaps</strong> and <strong>Secrets</strong>.
          </p>
          <p>
            While both objects inject key-value pairs as environment variables or mounted volume files, choosing the wrong primitive introduces severe security vulnerabilities or unnecessary operational overhead. This guide explains the technical distinctions between ConfigMaps and Secrets, why base64 encoding does not equal encryption, how automated key classification functions, and how to structure your Kubernetes manifests safely.
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-8">

        {/* Section 1: Core Definitions and Architecture */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">1</span>
            What Are ConfigMaps and Secrets?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            In Kubernetes, <strong>ConfigMaps</strong> (<code className="bg-muted px-1 rounded text-xs font-mono">apiVersion: v1, kind: ConfigMap</code>) store non-confidential configuration data as plaintext UTF-8 strings. They are designed for settings that define application runtime behavior without granting access to protected services or private infrastructure.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong>Secrets</strong> (<code className="bg-muted px-1 rounded text-xs font-mono">apiVersion: v1, kind: Secret</code>) store sensitive information intended only for authorized workloads. Unlike ConfigMaps, Secrets are held in <code className="bg-muted px-1 rounded text-xs font-mono">tmpfs</code> memory volumes on worker nodes rather than being written to disk storage, can be restricted with dedicated Role-Based Access Control (RBAC) policies, and can be encrypted at rest within the cluster etcd datastore.
          </p>

          {/* Comparison Table */}
          <div className="border rounded-lg overflow-hidden mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Property</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">ConfigMap</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-foreground">Secret (Opaque)</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-4 py-2.5 font-medium text-foreground">Intended Data</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Hostnames, ports, log levels, feature flags</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Passwords, API keys, tokens, TLS private keys</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-foreground">Data Storage in Manifest</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Plaintext (<code className="bg-muted px-1 rounded text-xs font-mono">data:</code>)</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Base64 encoded (<code className="bg-muted px-1 rounded text-xs font-mono">data:</code>) or plaintext (<code className="bg-muted px-1 rounded text-xs font-mono">stringData:</code>)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-foreground">Node Storage</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Standard node filesystem</td>
                  <td className="px-4 py-2.5 text-muted-foreground">In-memory <code className="bg-muted px-1 rounded text-xs font-mono">tmpfs</code> (never persisted to node disk)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-foreground">etcd Encryption</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Stored unencrypted in etcd</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Can be encrypted at rest via KMS / EncryptionConfiguration</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-foreground">RBAC Granularity</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Typically readable by broad developer roles</td>
                  <td className="px-4 py-2.5 text-muted-foreground">Strictly isolated; auditable via API access logs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 2: What Belongs in Which */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">2</span>
            Categorizing Your Environment Variables
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            When translating a monolithic <code className="bg-muted px-1 rounded">.env</code> file into Kubernetes resources, every variable must be categorized strictly by sensitivity:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-blue-500/20 rounded-lg p-4 bg-blue-500/5 dark:bg-blue-500/10 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm">
                <ShieldCheck size={18} />
                <span>Belongs in ConfigMap</span>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                <li><code className="text-foreground font-mono">PORT=8080</code> — Network bind ports</li>
                <li><code className="text-foreground font-mono">NODE_ENV=production</code> — Runtime environment flags</li>
                <li><code className="text-foreground font-mono">LOG_LEVEL=info</code> — Logging verbosity targets</li>
                <li><code className="text-foreground font-mono">PUBLIC_CDN_URL=https://cdn.example.com</code> — Public URLs</li>
                <li><code className="text-foreground font-mono">FEATURE_ANALYTICS_ENABLED=true</code> — Feature toggles</li>
                <li><code className="text-foreground font-mono">DB_POOL_SIZE=20</code> — Connection pool limits</li>
              </ul>
            </div>

            <div className="border border-amber-500/20 rounded-lg p-4 bg-amber-500/5 dark:bg-amber-500/10 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold text-sm">
                <ShieldAlert size={18} />
                <span>Belongs in Secret</span>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                <li><code className="text-foreground font-mono">DATABASE_URL=postgres://user:pass@host/db</code> — DB strings with passwords</li>
                <li><code className="text-foreground font-mono">JWT_SECRET=super_secret_signing_key</code> — Cryptographic keys</li>
                <li><code className="text-foreground font-mono">STRIPE_API_KEY=sk_live_...</code> — Payment gateway credentials</li>
                <li><code className="text-foreground font-mono">GITHUB_TOKEN=ghp_...</code> — API access tokens</li>
                <li><code className="text-foreground font-mono">TLS_PRIVATE_KEY=-----BEGIN RSA...</code> — SSL/TLS certificates</li>
                <li><code className="text-foreground font-mono">AWS_SECRET_ACCESS_KEY=...</code> — Cloud provider IAM keys</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 3: Critical Security Fact: Base64 Is Not Encryption */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">3</span>
            Critical Rule: Base64 Is Not Encryption
          </h2>
          <div className="border border-destructive/30 bg-destructive/5 dark:bg-destructive/10 rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-destructive font-semibold text-sm">
              <AlertTriangle size={18} />
              <span>Base64 encoding provides zero cryptographic confidentiality</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A ubiquitous point of confusion for teams adopting Kubernetes is the assumption that because values in a <code className="bg-muted px-1 rounded font-mono">kind: Secret</code> manifest appear obfuscated in base64, they are encrypted. Base64 is merely a binary-to-text encoding format created to transmit arbitrary binary data over text-based protocols.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Anyone with access to your Git repository or read permissions on your Kubernetes Secret manifests can decode the values instantly in a single command:
            </p>
            <div className="bg-background border rounded p-2.5 font-mono text-xs text-foreground">
              echo "c3VwZXJfc2VjcmV0X2tleQ==" | base64 --decode
              <span className="block text-muted-foreground mt-1"># Output: super_secret_key</span>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed text-sm">
            To achieve real security in production Kubernetes environments:
          </p>
          <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside leading-relaxed">
            <li><strong>Enable etcd Encryption at Rest:</strong> Configure your control plane with an <code className="bg-muted px-1 rounded text-xs font-mono">EncryptionConfiguration</code> provider backed by an external KMS (e.g., AWS KMS, HashiCorp Vault, Azure Key Vault, Google Cloud KMS).</li>
            <li><strong>Never commit raw Secret YAMLs to Git:</strong> Use GitOps secret management tools such as Sealed Secrets, SOPS (Secrets OPerationS), or external secret synchronizers like the External Secrets Operator (ESO).</li>
            <li><strong>Enforce RBAC:</strong> Prevent unauthorized developer roles or automated CI service accounts from running <code className="bg-muted px-1 rounded text-xs font-mono">kubectl get secrets -o yaml</code>.</li>
          </ul>
        </section>

        <hr className="border-border" />

        {/* Section 4: How Automated Key Detection Works in Quietbench */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">4</span>
            How Automated Sensitivity Detection Works
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Quietbench's <Link to="/env-to-yaml/" className="text-primary hover:underline font-semibold">.env to YAML converter</Link> employs a dual-stage heuristic engine to automatically classify parsed environment variables:
          </p>

          <div className="flex flex-col gap-3 text-sm text-muted-foreground leading-relaxed">
            <div className="border rounded-lg p-3.5 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs font-semibold uppercase tracking-wider">
                Stage 1: Keyword Matching on Variable Names
              </strong>
              <p className="text-xs">
                The key name is converted to uppercase and evaluated against known sensitive terms:
              </p>
              <div className="font-mono text-xs bg-background p-2 rounded border text-foreground overflow-x-auto">
                KEY, SECRET, PASSWORD, PASS, TOKEN, PWD, CREDENTIAL, PRIVATE, AUTH, API_KEY, ACCESS_KEY, CERT, URI, DSN, CONNECTION_STRING, CONNSTR, DATABASE_URL
              </div>
            </div>

            <div className="border rounded-lg p-3.5 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs font-semibold uppercase tracking-wider">
                Stage 2: Value Pattern Regex for Connection Strings
              </strong>
              <p className="text-xs">
                Even if a variable has a generic name like <code className="bg-muted px-1 rounded font-mono">APP_BACKEND</code>, the engine scans the value against the regex:
              </p>
              <div className="font-mono text-xs bg-background p-2 rounded border text-foreground overflow-x-auto">
                /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^:/\s]+:[^@/\s]+@/
              </div>
              <p className="text-xs">
                This captures any standard URI containing embedded <code className="bg-muted px-1 rounded font-mono">user:password@host</code> authentication credentials (e.g., PostgreSQL, MongoDB, Redis, MySQL).
              </p>
            </div>

            <div className="border rounded-lg p-3.5 bg-muted/20 flex flex-col gap-1.5">
              <strong className="text-foreground text-xs font-semibold uppercase tracking-wider">
                Stage 3: Manual Override
              </strong>
              <p className="text-xs">
                Heuristics cannot detect everything (e.g., proprietary token naming conventions like <code className="bg-muted px-1 rounded font-mono">INTERNAL_BLOB_V2</code>). The UI includes interactive checkboxes for every key so you can toggle classification before copying your manifests.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Section 5: Worked Example */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-foreground font-sans">
            <span className="flex items-center justify-center bg-primary/10 text-primary w-7 h-7 rounded-full text-sm">5</span>
            Worked Example: .env to ConfigMap &amp; Secret Manifests
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm">
            Consider the following production <code className="bg-muted px-1 rounded">.env</code> configuration containing both general parameters and sensitive credentials:
          </p>

          {/* Input .env */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-muted/60 px-3 py-1.5 text-xs font-semibold text-foreground flex items-center gap-2 border-b">
              <span>Input: .env File</span>
            </div>
            <pre className="p-4 text-xs font-mono bg-background overflow-x-auto text-foreground leading-relaxed">
{`# General Application Settings
APP_PORT=3000
LOG_LEVEL=info

# Database & Authentication
DATABASE_URL="postgres://app_user:s3curePassword123@db.internal:5432/production_db"
JWT_SECRET=super_secret_jwt_signing_key_987654321`}
            </pre>
          </div>

          <p className="text-muted-foreground leading-relaxed text-sm">
            When converted, the tool splits the entries cleanly into separate Kubernetes resources. Values in the Secret manifest are automatically encoded into valid base64 using a multi-byte UTF-8 <code className="bg-muted px-1 rounded text-xs font-mono">TextEncoder</code>:
          </p>

          {/* Generated Manifests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-blue-500/20 rounded-lg overflow-hidden bg-blue-500/5">
              <div className="bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 border-b border-blue-500/20 flex items-center justify-between">
                <span>Output: ConfigMap (app-config)</span>
                <span className="text-[10px]">Plaintext UTF-8</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-foreground leading-relaxed">
{`apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  APP_PORT: "3000"
  LOG_LEVEL: "info"`}
              </pre>
            </div>

            <div className="border border-amber-500/20 rounded-lg overflow-hidden bg-amber-500/5">
              <div className="bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 border-b border-amber-500/20 flex items-center justify-between">
                <span>Output: Secret (app-secrets)</span>
                <span className="text-[10px]">Base64 Encoded</span>
              </div>
              <pre className="p-3 text-xs font-mono overflow-x-auto text-foreground leading-relaxed">
{`apiVersion: v1
kind: Secret
metadata:
  name: app-secrets
type: Opaque
data:
  DATABASE_URL: "cG9zdGdyZXM6Ly9hcHBfdXNlcjpzM2N1cmVQYXNzd29yZDEyM0BkYi5pbnRlcm5hbDo1NDMyL3Byb2R1Y3Rpb25fZGI="
  JWT_SECRET: "c3VwZXJfc2VjcmV0X2p3dF9zaWduaW5nX2tleV85ODc2NTQzMjE="`}
              </pre>
            </div>
          </div>
        </section>

      </div>

      {/* Cross-links to related guides */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Using Docker Compose?{' '}
            <Link to="/env-to-yaml/docker-compose-env-file-vs-environment/" className="text-primary hover:underline font-semibold">
              Docker Compose: env_file vs environment
            </Link>
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2 bg-muted/30 border border-dashed rounded-lg py-3 px-4 text-center">
          <span className="text-sm text-muted-foreground">
            Need to browse all topics?{' '}
            <Link to="/guides/" className="text-primary hover:underline font-semibold">
              View All Technical Guides
            </Link>
          </span>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-left">
          <h3 className="text-lg font-bold font-sans flex items-center gap-2 text-foreground">
            <FileCode className="text-primary" size={20} />
            Convert your .env into Kubernetes YAML manifests in seconds
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Automatic secret detection, base64 encoding, and Docker Compose generation. Tool input is processed in your browser and is not uploaded to or stored on our servers.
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
