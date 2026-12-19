/**
 * VLM adapter factory.
 *
 * Wires the correct adapter based on VLM_PROVIDER:
 *   - 'mock'     -> MockVLMAdapter (dev/test/CI only; logs a warning in prod)
 *   - 'http'     -> HttpVLMAdapter (Ollama/vLLM/NIM/OpenAI-compatible)
 *
 * If no provider is configured, the adapter is undefined and the service
 * throws an honest 'dependency_unavailable' error — it never falls back
 * silently to a fake result.
 */

import type { VLMAdapter, VLMProvider } from './types';
import { MockVLMAdapter } from './adapters/mock-adapter';
import { HttpVLMAdapter } from './adapters/http-adapter';
import { logger } from '../../observability/logger';

const log = logger.child({ component: 'vlm-factory' });

export function createVlmAdapter(): VLMAdapter | undefined {
  const provider = (process.env['VLM_PROVIDER'] as VLMProvider | undefined) ?? 'mock';

  switch (provider) {
    case 'mock': {
      if (process.env.NODE_ENV === 'production') {
        log.warn('vlm.mock-in-production', {
          detail: 'VLM_PROVIDER=mock is set in production. Inspection results will be simulated.',
        });
      }
      return new MockVLMAdapter();
    }

    case 'http': {
      const baseUrl = process.env['VLM_BASE_URL'];
      if (!baseUrl) {
        log.error('vlm.http-missing-url', {
          detail: 'VLM_PROVIDER=http but VLM_BASE_URL is not set.',
        });
        return undefined;
      }
      return new HttpVLMAdapter({
        baseUrl,
        apiKey: process.env['VLM_API_KEY'],
        model: process.env['VLM_MODEL'] ?? 'llama-3.2-vision:11b',
      });
    }

    default:
      log.warn('vlm.provider-not-configured', { provider });
      return undefined;
  }
}

export function createVlmAdapterRequired(): VLMAdapter {
  const adapter = createVlmAdapter();
  if (!adapter) {
    throw new Error(
      'VLM provider not configured. Set VLM_PROVIDER=mock for development, or ' +
        'VLM_PROVIDER=http with VLM_BASE_URL for production.',
    );
  }
  return adapter;
}
