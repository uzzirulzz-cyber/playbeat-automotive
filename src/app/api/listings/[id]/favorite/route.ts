/**
 * POST /api/listings/[id]/favorite — favorite a listing (auth required)
 * DELETE /api/listings/[id]/favorite — unfavorite a listing (auth required)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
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

    const service = new ListingService(new ListingRepository());
    const result = await service.addFavorite(user.id, id);

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.favorite.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const user = await requireAuth(req);
    const { id } = await params;

    const service = new ListingService(new ListingRepository());
    const result = await service.removeFavorite(user.id, id);

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.unfavorite.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
