/**
 * POST /api/listings/[id]/offers — create an offer (auth required)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { offerSchema } from '@/domains/listings/validators/listing.validator';
import { toAppError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'listings-api' });

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const user = await requireAuth(req);
    const { id } = await params;
    const body = await req.json();
    const data = offerSchema.parse(body ?? {});

    const service = new ListingService(new ListingRepository());
    const offer = await service.createOffer(id, user.id, user.id, {
      inquiryId: data.inquiryId,
      amount: String(data.amount),
      currency: data.currency,
      depositAmount: data.depositAmount !== undefined ? String(data.depositAmount) : undefined,
      depositPercentage:
        data.depositPercentage !== undefined ? String(data.depositPercentage) : undefined,
      message: data.message,
      terms: data.terms,
      expiresAt: new Date(data.expiresAt),
    });

    return NextResponse.json({ offer }, { status: 201 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.offer.create.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
