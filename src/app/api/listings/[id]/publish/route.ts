/**
 * POST /api/listings/[id]/publish — publish a listing (auth required, owner only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { publishListingSchema } from '@/domains/listings/validators/listing.validator';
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
    const data = publishListingSchema.parse(body ?? {});

    if (data.listingId !== id) {
      return NextResponse.json(
        { error: { code: 'validation_error', message: 'Listing ID mismatch.' } },
        { status: 400 },
      );
    }

    const service = new ListingService(new ListingRepository());
    const listing = await service.publishListing(id, user.id);

    return NextResponse.json({ listing });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.publish.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
