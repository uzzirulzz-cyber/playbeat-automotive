/**
 * GET /api/catalog/manufacturers — list manufacturers
 * POST /api/catalog/manufacturers — create a manufacturer (auth required)
 */

import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { ManufacturerService } from '@/domains/automotive-catalog/services/manufacturer.service';
import { ManufacturerRepository } from '@/domains/automotive-catalog/repositories/manufacturer.repository';
import { toAppError } from '@/shared/errors';
import { createLogger } from '@/infrastructure/observability/logger';

const log = createLogger({ component: 'manufacturers-api' });
const service = new ManufacturerService(new ManufacturerRepository());

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const filters = {
      country: searchParams.get('country') || undefined,
      isActive:
        searchParams.get('isActive') === 'true'
          ? true
          : searchParams.get('isActive') === 'false'
            ? false
            : undefined,
      isVerified:
        searchParams.get('isVerified') === 'true'
          ? true
          : searchParams.get('isVerified') === 'false'
            ? false
            : undefined,
      search: searchParams.get('search') || undefined,
      limit: Number(searchParams.get('limit') || 50),
      offset: Number(searchParams.get('offset') || 0),
    };

    const manufacturers = await service.list(filters);
    return NextResponse.json({ manufacturers, count: manufacturers.length });
  } catch (err) {
    const appError = toAppError(err);
    log.error('manufacturers.list.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    await requireAuth(req);

    const body = await req.json();
    const { name, country, displayName, shortName, foundedYear, headquarters, website, description } =
      body ?? {};

    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: { code: 'validation_error', message: 'name is required.' } },
        { status: 400 },
      );
    }
    if (!country || typeof country !== 'string') {
      return NextResponse.json(
        { error: { code: 'validation_error', message: 'country is required.' } },
        { status: 400 },
      );
    }

    const manufacturer = await service.create({
      name,
      country,
      displayName,
      shortName,
      foundedYear: foundedYear ? Number(foundedYear) : undefined,
      headquarters,
      website,
      description,
    });

    return NextResponse.json({ manufacturer }, { status: 201 });
  } catch (err) {
    const appError = toAppError(err);
    log.error('manufacturers.create.error', { code: appError.code, message: appError.message });
    return NextResponse.json(appError.toJSON(), { status: appError.status });
  }
}
