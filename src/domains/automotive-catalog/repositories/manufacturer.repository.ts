/**
 * Manufacturer repository — data access for the manufacturer catalog.
 *
 * Thin wrapper around Drizzle so the service layer stays DB-agnostic and
 * testable.
 */

import { eq, desc, asc, ilike } from 'drizzle-orm';
import { getDb } from '../../../infrastructure/database/client';
import {
  manufacturers,
  type Manufacturer,
  type NewManufacturer,
  insertManufacturerSchema,
} from '../../../infrastructure/database/schema/02-automotive-catalog';

export interface ManufacturerFilters {
  country?: string;
  isActive?: boolean;
  isVerified?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
}

export class ManufacturerRepository {
  async create(data: NewManufacturer): Promise<Manufacturer> {
    const validated = insertManufacturerSchema.parse(data);
    const inserted = await getDb()
      .insert(manufacturers)
      .values(validated)
      .returning()
      .execute();
    if (!inserted[0]) throw new Error('Failed to create manufacturer.');
    return inserted[0];
  }

  async findById(id: string): Promise<Manufacturer | null> {
    const rows = await getDb()
      .select()
      .from(manufacturers)
      .where(eq(manufacturers.id, id))
      .execute();
    return rows[0] ?? null;
  }

  async findBySlug(slug: string): Promise<Manufacturer | null> {
    // slug is derived from name; search by name ILIKE for now
    const rows = await getDb()
      .select()
      .from(manufacturers)
      .where(ilike(manufacturers.name, slug))
      .execute();
    return rows[0] ?? null;
  }

  async list(filters: ManufacturerFilters = {}): Promise<Manufacturer[]> {
    const { country, isActive, isVerified, search, limit = 50, offset = 0 } = filters;

    const conditions: Array<any> = [];
    if (country) conditions.push(eq(manufacturers.country, country));
    if (isActive !== undefined) conditions.push(eq(manufacturers.isActive, isActive));
    if (isVerified !== undefined) conditions.push(eq(manufacturers.isVerified, isVerified));
    if (search) {
      conditions.push(ilike(manufacturers.name, `%${search}%`));
    }

    return getDb()
      .select()
      .from(manufacturers)
      .where(conditions.length ? conditions[0] : undefined)
      .limit(limit)
      .offset(offset)
      .orderBy(desc(manufacturers.createdAt))
      .execute();
  }

  async update(id: string, data: Partial<NewManufacturer>): Promise<Manufacturer | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const validated = insertManufacturerSchema.partial().parse(data);
    const updated = await getDb()
      .update(manufacturers)
      .set(validated)
      .where(eq(manufacturers.id, id))
      .returning()
      .execute();
    return updated[0] ?? null;
  }

  async softDelete(id: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    await getDb()
      .update(manufacturers)
      .set({ deletedAt: new Date(), isActive: false })
      .where(eq(manufacturers.id, id))
      .execute();
    return true;
  }
}
