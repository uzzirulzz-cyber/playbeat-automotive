/**
 * GET /api/listings/[id] — get a single vehicle listing
 * PUT /api/listings/[id] — update a vehicle listing (auth required, owner only)
 * DELETE /api/listings/[id] — delete a vehicle listing (auth required, owner only)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { updateListingSchema } from '@/domains/listings/validators/listing.validator';
import { toAppError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'listings-api' });

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;
    const service = new ListingService(new ListingRepository());
    const listing = await service.getListing(id);

    if (!listing) {
      return NextResponse.json(
        { error: { code: 'not_found', message: 'Listing not found.' } },
        { status: 404 },
      );
    }

    await service.recordView(id);
    return NextResponse.json({ listing });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.get.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const user = await requireAuth(req);
    const { id } = await params;
    const body = await req.json();
    const data = updateListingSchema.parse(body ?? {});

    const updateData: Record<string, unknown> = { ...data };
    if (data.price !== undefined) updateData['price'] = String(data.price);
    if (data.originalPrice !== undefined) updateData['originalPrice'] = String(data.originalPrice);
    if (data.minimumOffer !== undefined) updateData['minimumOffer'] = String(data.minimumOffer);
    if (data.depositAmount !== undefined) updateData['depositAmount'] = String(data.depositAmount);
    if (data.depositPercentage !== undefined) updateData['depositPercentage'] = String(data.depositPercentage);
    if (data.deliveryCost !== undefined) updateData['deliveryCost'] = String(data.deliveryCost);
    if (data.expiresAt !== undefined) updateData['expiresAt'] = new Date(data.expiresAt);
    if (data.availableFrom !== undefined) updateData['availableFrom'] = new Date(data.availableFrom);
    if (data.availableUntil !== undefined) updateData['availableUntil'] = new Date(data.availableUntil);
    if (data.latitude !== undefined) updateData['latitude'] = String(data.latitude);
    if (data.longitude !== undefined) updateData['longitude'] = String(data.longitude);

    const service = new ListingService(new ListingRepository());
    const listing = await service.updateListing(id, user.id, updateData);

    return NextResponse.json({ listing });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.update.error', { code: appError.code, message: appError.message });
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
    await service.deleteListing(id, user.id);

    return NextResponse.json({ success: true });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.delete.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
