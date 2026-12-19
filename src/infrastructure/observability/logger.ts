/**
 * Minimal structured logger.
 *
 * Emits single-line JSON so Vercel/CloudWatch/Loki can parse without config.
 * Sensitive fields are redacted by callers passing explicit field names.
 */

type Level = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

const MIN_LEVEL: Level =
  (process.env['LOG_LEVEL'] as Level | undefined) ??
  (process.env['NODE_ENV'] === 'production' ? 'info' : 'debug');

const REDACTED = '[REDACTED]';

export interface Logger {
  debug(message: string, fields?: Record<string, unknown>): void;
  info(message: string, fields?: Record<string, unknown>): void;
  warn(message: string, fields?: Record<string, unknown>): void;
  error(message: string, fields?: Record<string, unknown>): void;
  child(bindings: Record<string, unknown>): Logger;
}

function redact(fields: Record<string, unknown>, sensitiveKeys: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (sensitiveKeys.some((k) => key.toLowerCase().includes(k))) {
      out[key] = REDACTED;
    } else if (value instanceof Error) {
      out[key] = { name: value.name, message: value.message };
    } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      out[key] = redact(value as Record<string, unknown>, sensitiveKeys);
    } else {
      out[key] = value;
    }
  }
  return out;
}

function emit(level: Level, bindings: Record<string, unknown>, message: string, fields?: Record<string, unknown>): void {
  if (LEVEL_ORDER[level] < LEVEL_ORDER[MIN_LEVEL]) return;

  const sensitive = ['apikey', 'api_key', 'authorization', 'password', 'secret', 'token', 'cookie'];
  const entry = {
    time: new Date().toISOString(),
    level,
    msg: message,
    ...redact({ ...bindings, ...(fields ?? {}) }, sensitive),
  };
  const line = JSON.stringify(entry);
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}

export function createLogger(bindings: Record<string, unknown> = {}): Logger {
  return {
    debug: (message, fields) => emit('debug', bindings, message, fields),
    info: (message, fields) => emit('info', bindings, message, fields),
    warn: (message, fields) => emit('warn', bindings, message, fields),
    error: (message, fields) => emit('error', bindings, message, fields),
    child: (extra) => createLogger({ ...bindings, ...extra }),
  };
}

export const logger = createLogger({ service: 'automotive-marketplace' });
