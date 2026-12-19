/**
 * GET /api/vlm/health
 *
 * Reports the real status of the configured VLM inspection adapter.
 * Never pretends an unavailable external service is operational.
 */

import { NextResponse } from 'next/server';
import { createVlmAdapter } from '@/infrastructure/realtime/vlm/factory';

export async function GET(): Promise<NextResponse> {
  const adapter = createVlmAdapter();

  if (!adapter) {
    return NextResponse.json(
      {
        configured: false,
        reachable: false,
        detail:
          'VLM inspection is not configured. Set VLM_PROVIDER=mock for development, or ' +
          'VLM_PROVIDER=http with VLM_BASE_URL for production.',
      },
      { status: 200 },
    );
  }

  const status = await adapter.healthCheck();
  return NextResponse.json(status, { status: 200 });
}
