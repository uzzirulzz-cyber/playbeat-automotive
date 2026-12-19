import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createLogger, Logger } from './logger';

type Emitted = Record<string, unknown>;

function firstEmitted(
  errorSpy: ReturnType<typeof vi.spyOn>,
  logSpy: ReturnType<typeof vi.spyOn>,
): Emitted {
  const errorArg = errorSpy.mock.calls[0]?.[0];
  const logArg = logSpy.mock.calls[0]?.[0];
  return JSON.parse((errorArg ?? logArg) as string) as Emitted;
}

describe('createLogger', () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;
  let logSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    errorSpy.mockRestore();
    logSpy.mockRestore();
  });

  it('emits structured JSON with level, time, msg', () => {
    const log: Logger = createLogger({ service: 'test' });
    log.info('hello world', { userId: 'abc-123' });

    const emitted = firstEmitted(errorSpy, logSpy);
    expect(emitted['level']).toBe('info');
    expect(emitted['msg']).toBe('hello world');
    expect(emitted['time']).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(emitted['service']).toBe('test');
    expect(emitted['userId']).toBe('abc-123');
  });

  it('errors go to console.error', () => {
    const log: Logger = createLogger({});
    log.error('boom');

    expect(errorSpy.mock.calls.length).toBeGreaterThan(0);
    const emitted = firstEmitted(errorSpy, logSpy);
    expect(emitted['level']).toBe('error');
    expect(emitted['msg']).toBe('boom');
  });

  it('logs at default level', () => {
    const log: Logger = createLogger({});
    log.info('default level works');

    const emitted = firstEmitted(errorSpy, logSpy);
    expect(emitted['level']).toBe('info');
    expect(emitted['msg']).toBe('default level works');
  });

  it('child logger merges bindings', () => {
    const parent = createLogger({ service: 'payments' });
    const child = parent.child({ requestId: 'req-1' });
    child.info('child log');
    const emitted = firstEmitted(errorSpy, logSpy);
    expect(emitted['service']).toBe('payments');
    expect(emitted['requestId']).toBe('req-1');
  });

  it('redacts sensitive keys recursively', () => {
    const log: Logger = createLogger({
      apiKey: 'sk-secret',
      nested: { Authorization: 'Bearer x' },
    });
    log.info('with secrets');
    const emitted = firstEmitted(errorSpy, logSpy);
    expect(emitted['apiKey']).toBe('[REDACTED]');
    expect((emitted['nested'] as Emitted)['Authorization']).toBe(
      '[REDACTED]',
    );
  });
});
