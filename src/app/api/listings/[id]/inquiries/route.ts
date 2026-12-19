/**
 * GET /api/listings/[id]/inquiries — get inquiries for a listing
 * POST /api/listings/[id]/inquiries — create an inquiry (auth required)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';
import { inquirySchema } from '@/domains/listings/validators/listing.validator';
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
    const data = inquirySchema.parse(body ?? {});

    const service = new ListingService(new ListingRepository());
    const inquiry = await service.createInquiry(id, user.id, user.id, data);

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('listings.inquiry.create.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
