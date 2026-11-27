function isHttpOrigin(value: unknown): value is string {
  if (typeof value !== 'string') return false;

  try {
    const url = new URL(value);
    return (
      (url.protocol === 'http:' || url.protocol === 'https:') &&
      url.origin === value
    );
  } catch {
    return false;
  }
}

export function parseOrigins(raw: string | undefined): string[] {
  if (raw === undefined) return ['http://localhost:5173'];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('CORS_ORIGINS must be valid JSON.');
  }

  if (!Array.isArray(parsed) || !parsed.every(isHttpOrigin)) {
    throw new Error('CORS_ORIGINS must be a JSON array of HTTP(S) origins.');
  }

  return parsed;
}
