/**
 * GET /api/listings — list vehicle listings with filters and cursor pagination
 * POST /api/listings — create a vehicle listing (auth required)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { createListingSchema, listListingsSchema } from '@/domains/listings/validators/listing.validator';
import { toAppError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'listings-api' });
const service = new ListingService(new ListingRepository());

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const filters = listListingsSchema.parse({
      listingType: searchParams.get('listingType') || undefined,
      status: searchParams.get('status') || undefined,
      sellerType: searchParams.get('sellerType') || undefined,
      sellerId: searchParams.get('sellerId') || undefined,
      vehicleId: searchParams.get('vehicleId') || undefined,
      currency: searchParams.get('currency') || undefined,
      priceMin: searchParams.get('priceMin') || undefined,
      priceMax: searchParams.get('priceMax') || undefined,
      locationCountry: searchParams.get('locationCountry') || undefined,
      locationRegion: searchParams.get('locationRegion') || undefined,
      locationCity: searchParams.get('locationCity') || undefined,
      condition: searchParams.get('condition') || undefined,
      isAvailable:
        searchParams.get('isAvailable') === 'true'
          ? true
          : searchParams.get('isAvailable') === 'false'
            ? false
            : undefined,
      isVerified:
        searchParams.get('isVerified') === 'true'
          ? true
          : searchParams.get('isVerified') === 'false'
            ? false
            : undefined,
      moderationStatus: searchParams.get('moderationStatus') || undefined,
      q: searchParams.get('q') || undefined,
      cursor: searchParams.get('cursor') || undefined,
      limit: searchParams.get('limit') || '20',
      sortBy: searchParams.get('sortBy') || 'createdAt',
      sortOrder: searchParams.get('sortOrder') || 'desc',
    });

    const page = await service.listListings(filters);
    return NextResponse.json(page);
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.list.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const data = createListingSchema.parse(body ?? {});

    const listingData = {
      ...data,
      sellerId: user.id,
      sellerType: 'private' as const,
      price: String(data.price),
      originalPrice: data.originalPrice !== undefined ? String(data.originalPrice) : undefined,
      minimumOffer: data.minimumOffer !== undefined ? String(data.minimumOffer) : undefined,
      depositAmount: data.depositAmount !== undefined ? String(data.depositAmount) : undefined,
      depositPercentage: data.depositPercentage !== undefined ? String(data.depositPercentage) : undefined,
      deliveryCost: data.deliveryCost !== undefined ? String(data.deliveryCost) : undefined,
      expiresAt: data.expiresAt ? new Date(data.expiresAt) : undefined,
      availableFrom: data.availableFrom ? new Date(data.availableFrom) : undefined,
      availableUntil: data.availableUntil ? new Date(data.availableUntil) : undefined,
      latitude: data.latitude !== undefined ? String(data.latitude) : undefined,
      longitude: data.longitude !== undefined ? String(data.longitude) : undefined,
    };

    const listing = await service.createListing(listingData, user.id);

    return NextResponse.json({ listing }, { status: 201 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.create.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
