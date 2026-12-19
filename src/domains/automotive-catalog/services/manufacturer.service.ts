/**
 * Manufacturer service — business logic for the manufacturer catalog.
 */

import { createLogger } from '../../../infrastructure/observability/logger';
import { ManufacturerRepository } from '../repositories/manufacturer.repository';
import { NotFoundError, ConflictError } from '../../../shared/errors';

const log = createLogger({ component: 'manufacturer-service' });

export class ManufacturerService {
  constructor(private readonly repo: ManufacturerRepository) {}

  async create(data: {
    name: string;
    country: string;
    displayName?: string;
    shortName?: string;
    foundedYear?: number;
    headquarters?: string;
    website?: string;
    description?: string;
  }) {
    // Check for duplicate name
    const existing = await this.repo.list({ search: data.name, limit: 1 });
    if (existing.some((m) => m.name.toLowerCase() === data.name.toLowerCase())) {
      throw new ConflictError(`Manufacturer '${data.name}' already exists.`);
    }

    const manufacturer = await this.repo.create({
      name: data.name,
      country: data.country,
      displayName: data.displayName ?? data.name,
      shortName: data.shortName,
      foundedYear: data.foundedYear,
      headquarters: data.headquarters,
      website: data.website,
      description: data.description,
      isActive: true,
      isVerified: false,
      marketRegions: ['global'],
      parentManufacturerId: undefined,
      metadata: {},
    });

    log.info('manufacturer.created', { id: manufacturer.id, name: manufacturer.name });
    return manufacturer;
  }

  async get(id: string) {
    const manufacturer = await this.repo.findById(id);
    if (!manufacturer) throw new NotFoundError('Manufacturer', id);
    return manufacturer;
  }

  async list(filters: {
    country?: string;
    isActive?: boolean;
    isVerified?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }) {
    return this.repo.list(filters);
  }

  async update(id: string, data: Partial<{
    name: string;
    country: string;
    isActive: boolean;
    isVerified: boolean;
  }>) {
    const manufacturer = await this.repo.update(id, data);
    if (!manufacturer) throw new NotFoundError('Manufacturer', id);
    log.info('manufacturer.updated', { id });
    return manufacturer;
  }

  async remove(id: string) {
    const deleted = await this.repo.softDelete(id);
    if (!deleted) throw new NotFoundError('Manufacturer', id);
    log.info('manufacturer.deleted', { id });
    return { ok: true };
  }
}
