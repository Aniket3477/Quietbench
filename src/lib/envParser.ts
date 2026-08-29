/**
 * .env file parser and YAML generator utilities.
 *
 * Parses standard .env files (KEY=value pairs) and generates:
 * - Docker Compose environment blocks
 * - Kubernetes ConfigMap manifests (non-sensitive keys)
 * - Kubernetes Secret manifests (sensitive keys, base64-encoded)
 */

export interface EnvEntry {
  key: string;
  value: string;
  isSensitive: boolean;
}

export const SENSITIVE_KEYWORDS = [
  'KEY',
  'SECRET',
  'PASSWORD',
  'PASS',
  'TOKEN',
  'PWD',
  'CREDENTIAL',
  'PRIVATE',
  'AUTH',
  'API_KEY',
  'ACCESS_KEY',
  'CERT',
  'URI',
  'DSN',
  'CONNECTION_STRING',
  'CONNSTR',
  'DATABASE_URL',
];

/**
 * Regex pattern to detect connection strings with embedded credentials,
 * e.g. postgres://user:password@host/db, mysql://user:pass@host, mongodb://..., redis://...
 */
export const CONNECTION_STRING_PATTERN =
  /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^:/\s]+:[^@/\s]+@/;

/**
 * Check if a key name matches common sensitive patterns (case-insensitive keyword match).
 */
export function isSensitiveKey(key: string): boolean {
  const upper = key.toUpperCase();
  return SENSITIVE_KEYWORDS.some((kw) => upper.includes(kw));
}

/**
 * Check if a value contains sensitive patterns such as embedded user:password credentials in a connection string.
 */
export function isSensitiveValue(value: string): boolean {
  return CONNECTION_STRING_PATTERN.test(value.trim());
}

/**
 * Parses a .env file string into an array of EnvEntry objects.
 *
 * Handles:
 * - Blank lines and comment-only lines (# ...)
 * - Inline comments (KEY=value # comment) — when # is preceded by whitespace
 * - Double-quoted values ("...") with embedded = and special chars
 * - Single-quoted values ('...')
 * - Unquoted values (trimmed)
 * - Empty values (KEY=)
 * - Values containing = signs
 */
export function parseEnvFile(text: string): EnvEntry[] {
  const entries: EnvEntry[] = [];
  const lines = text.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();

    // Skip blank lines and full-line comments
    if (line === '' || line.startsWith('#')) continue;

    // Must contain an = sign to be a valid assignment
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;

    const key = line.substring(0, eqIndex).trim();
    if (key === '') continue;

    const rawValue = line.substring(eqIndex + 1);
    let value: string;

    // Check for quoted values
    const trimmedValue = rawValue.trimStart();

    if (
      (trimmedValue.startsWith('"') && trimmedValue.includes('"', 1)) ||
      (trimmedValue.startsWith("'") && trimmedValue.includes("'", 1))
    ) {
      const quoteChar = trimmedValue[0];
      const closingIndex = trimmedValue.indexOf(quoteChar, 1);
      value = trimmedValue.substring(1, closingIndex);
    } else {
      // Unquoted value — strip inline comments (# preceded by whitespace)
      value = rawValue.replace(/\s+#.*$/, '').trim();
    }

    entries.push({
      key,
      value,
      isSensitive: isSensitiveKey(key) || isSensitiveValue(value),
    });
  }

  return entries;
}

/**
 * Encodes a string to base64, correctly handling multi-byte UTF-8 characters.
 * Uses TextEncoder to properly convert strings to UTF-8 bytes first.
 */
export function utf8Base64Encode(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Double-quotes a value for safe YAML output.
 * Escapes internal double quotes and backslashes.
 */
export function yamlQuote(value: string): string {
  const escaped = value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return `"${escaped}"`;
}

/**
 * Generates a Docker Compose `environment:` block (map format).
 * Includes ALL entries regardless of sensitivity.
 * All values are double-quoted for safety.
 */
export function generateDockerCompose(entries: EnvEntry[]): string {
  if (entries.length === 0) return 'environment: {}';

  const lines = ['environment:'];
  for (const { key, value } of entries) {
    lines.push(`  ${key}: ${yamlQuote(value)}`);
  }
  return lines.join('\n');
}

/**
 * Generates a complete Kubernetes ConfigMap manifest.
 * Includes ONLY non-sensitive entries.
 * All values are double-quoted for valid YAML.
 */
export function generateConfigMap(
  entries: EnvEntry[],
  name: string = 'app-config',
): string {
  const nonSensitive = entries.filter((e) => !e.isSensitive);
  const cleanName = name.trim() || 'app-config';

  const lines = [
    'apiVersion: v1',
    'kind: ConfigMap',
    'metadata:',
    `  name: ${cleanName}`,
    'data:',
  ];

  if (nonSensitive.length === 0) {
    lines[lines.length - 1] = 'data: {}';
  } else {
    for (const { key, value } of nonSensitive) {
      lines.push(`  ${key}: ${yamlQuote(value)}`);
    }
  }

  return lines.join('\n');
}

/**
 * Generates a complete Kubernetes Secret manifest.
 * Includes ONLY sensitive entries, with values base64-encoded.
 * Base64 values are double-quoted for consistency.
 */
export function generateSecret(
  entries: EnvEntry[],
  name: string = 'app-secrets',
): string {
  const sensitive = entries.filter((e) => e.isSensitive);
  const cleanName = name.trim() || 'app-secrets';

  const lines = [
    'apiVersion: v1',
    'kind: Secret',
    'metadata:',
    `  name: ${cleanName}`,
    'type: Opaque',
    'data:',
  ];

  if (sensitive.length === 0) {
    lines[lines.length - 1] = 'data: {}';
  } else {
    for (const { key, value } of sensitive) {
      lines.push(`  ${key}: ${yamlQuote(utf8Base64Encode(value))}`);
    }
  }

  return lines.join('\n');
}
