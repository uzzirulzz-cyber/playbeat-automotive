/**
 * POST /api/listings/[id]/offers/[offerId]/respond — accept/reject/counter an offer (auth required, seller only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { respondToOfferSchema } from '@/domains/listings/validators/listing.validator';
import { toAppError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'listings-api' });

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; offerId: string }> },
): Promise<NextResponse> {
  try {
    const user = await requireAuth(req);
    const { offerId } = await params;
    const body = await req.json();
    const data = respondToOfferSchema.parse(body ?? {});

    const service = new ListingService(new ListingRepository());
    await service.respondToOffer(offerId, data.status, user.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.offer.respond.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
