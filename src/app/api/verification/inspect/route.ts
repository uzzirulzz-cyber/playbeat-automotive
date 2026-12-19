/**
 * POST /api/verification/inspect
 *
 * Run a VLM-based vehicle inspection on an uploaded image.
 *
 * Body:
 *   vehicleId: string (required)
 *   imageUrl: string (required) — signed upload URL from /api/uploads/sign
 *   inspectionType: 'damage' | 'condition' | 'vin' | 'odometer' | 'general'
 *   context?: { make, model, year, reportedDamage }
 *
 * Returns:
 *   { requestId, recordId, result: VLMInspectResult, isEstimate: true }
 *
 * Auth: requires authenticated user (Better Auth session). Actor = current user.
 * Rate limit: 10 req/min per user (configurable).
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { createVlmAdapterRequired } from '@/infrastructure/realtime/vlm/factory';
import { VlmInspectionService } from '@/domains/verification/services/vlm-inspection.service';
import { AppError, ValidationError, toAppError, RateLimitError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'verification-inspect-api' });

// In-memory rate limiter (single process). For multi-instance, swap to Redis/Upstash.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const userRequestTimestamps = new Map<string, number[]>();

function checkRateLimit(userId: string): void {
  const now = Date.now();
  const timestamps = userRequestTimestamps.get(userId) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0];
    if (oldest !== undefined) {
      throw new RateLimitError(Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    }
    throw new RateLimitError(60);
  }
  recent.push(now);
  userRequestTimestamps.set(userId, recent);
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    // Auth
    const user = await requireAuth(req).catch((err) => {
      if (err.message === 'UNAUTHENTICATED') {
        throw new AppError('unauthorized', 'Authentication required.', 401);
      }
      throw err;
    });
    const actorId = user.id;

    // Rate limit
    checkRateLimit(actorId);

    // Parse + validate
    let body: any;
    try {
      body = await req.json();
    } catch {
      throw new ValidationError('Request body must be valid JSON.');
    }

    const { vehicleId, imageUrl, inspectionType, context } = body ?? {};

    if (!vehicleId || typeof vehicleId !== 'string') {
      throw new ValidationError('vehicleId is required (string).');
    }
    if (!imageUrl || typeof imageUrl !== 'string') {
      throw new ValidationError('imageUrl is required (string).');
    }
    const validTypes = ['damage', 'condition', 'vin', 'odometer', 'general'] as const;
    if (!validTypes.includes(inspectionType)) {
      throw new ValidationError(
        `inspectionType must be one of: ${validTypes.join(', ')}.`,
      );
    }

    // Run inspection
    const adapter = createVlmAdapterRequired();
    const service = new VlmInspectionService(adapter);

    const outcome = await service.inspectVehicle(
      vehicleId,
      imageUrl,
      inspectionType,
      actorId,
      context,
    );

    log.info('inspect.success', {
      requestId: outcome.requestId,
      recordId: outcome.recordId,
      vehicleId,
      actorId,
      inspectionType,
    });

    return NextResponse.json(
      {
        requestId: outcome.requestId,
        recordId: outcome.recordId,
        result: outcome.result,
        isEstimate: outcome.isEstimate,
      },
      { status: 200 },
    );
  } catch (err) {
    const appError = toAppError(err);
    log.error('inspect.error', { code: appError.code, message: appError.message, details: appError.details });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
