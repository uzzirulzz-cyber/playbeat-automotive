/**
 * Vehicle listing repository — data access for the listings domain.
 * All monetary values stored as decimal strings; callers convert at boundary.
 */

import { getDb } from '@/infrastructure/database/client';
import {
  listings,
  listingPriceHistory,
  listingFavorites,
  listingInquiries,
  listingOffers,
} from '@/infrastructure/database/schema';
import { eq, and, ilike, desc, asc, sql, count, isNull } from 'drizzle-orm';

export interface ListingsFilters {
  listingType?: string;
  status?: string;
  sellerType?: string;
  sellerId?: string;
  vehicleId?: string;
  currency?: string;
  priceMin?: number;
  priceMax?: number;
  locationCountry?: string;
  locationRegion?: string;
  locationCity?: string;
  condition?: string;
  isAvailable?: boolean;
  isVerified?: boolean;
  moderationStatus?: string;
  q?: string;
  cursor?: string;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ListingsPage {
  items: Record<string, unknown>[];
  nextCursor: string | null;
  total: number;
  hasMore: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRow = any;

export class ListingRepository {
  private db = getDb();

  async create(data: Record<string, unknown>): Promise<AnyRow> {
    const [listing] = await this.db.insert(listings).values(data as AnyRow).returning();
    return listing;
  }

  async findById(id: string): Promise<AnyRow | null> {
    const [listing] = await this.db.select().from(listings).where(eq(listings.id, id));
    return listing ?? null;
  }

  async update(id: string, data: Record<string, unknown>): Promise<AnyRow | null> {
    const [listing] = await this.db
      .update(listings)
      .set({ ...data, updatedAt: new Date() } as AnyRow)
      .where(eq(listings.id, id))
      .returning();
    return listing ?? null;
  }

  async delete(id: string): Promise<boolean> {
    await this.db.delete(listings).where(eq(listings.id, id));
    return true;
  }

  async list(filters: ListingsFilters): Promise<ListingsPage> {
    const limit = Math.min(filters.limit ?? 20, 100);
    const sortBy = filters.sortBy ?? 'createdAt';
    const sortOrder = filters.sortOrder ?? 'desc';

    const conditions = [isNull(listings.deletedAt)];

    if (filters.listingType) conditions.push(eq(listings.listingType, filters.listingType as AnyRow));
    if (filters.status) conditions.push(eq(listings.status, filters.status as AnyRow));
    if (filters.sellerType) conditions.push(eq(listings.sellerType, filters.sellerType as AnyRow));
    if (filters.sellerId) conditions.push(eq(listings.sellerId, filters.sellerId));
    if (filters.vehicleId) conditions.push(eq(listings.vehicleId, filters.vehicleId));
    if (filters.currency) conditions.push(eq(listings.currency, filters.currency));
    if (filters.priceMin !== undefined) conditions.push(sql`${listings.price} >= ${String(filters.priceMin)}`);
    if (filters.priceMax !== undefined) conditions.push(sql`${listings.price} <= ${String(filters.priceMax)}`);
    if (filters.locationCountry) conditions.push(eq(listings.locationCountry, filters.locationCountry));
    if (filters.locationRegion) conditions.push(ilike(listings.locationRegion, `%${filters.locationRegion}%`));
    if (filters.locationCity) conditions.push(ilike(listings.locationCity, `%${filters.locationCity}%`));
    if (filters.isAvailable !== undefined) conditions.push(eq(listings.isAvailable, filters.isAvailable));
    if (filters.isVerified !== undefined) conditions.push(eq(listings.isVerified, filters.isVerified));
    if (filters.moderationStatus) conditions.push(eq(listings.moderationStatus, filters.moderationStatus));
    if (filters.q) {
      conditions.push(
        sql`${listings.title} ILIKE ${'%' + filters.q + '%'} OR ${listings.description} ILIKE ${'%' + filters.q + '%'}`,
      );
    }

    if (filters.cursor) {
      conditions.push(sql`${listings.createdAt} < ${new Date(filters.cursor)}`);
    }

    const sortColumn = listings[sortBy as keyof typeof listings] ?? listings.createdAt;
    const orderExpr = sortOrder === 'asc' ? asc(sortColumn as AnyRow) : desc(sortColumn as AnyRow);

    const items = await this.db
      .select()
      .from(listings)
      .where(and(...conditions))
      .orderBy(orderExpr)
      .limit(limit + 1);

    const hasMore = items.length > limit;
    const pageItems = hasMore ? items.slice(0, limit) : items;

    const lastItem = pageItems[pageItems.length - 1] as AnyRow | undefined;
    const nextCursor = hasMore && lastItem?.createdAt ? (lastItem.createdAt as Date).toISOString() : null;

    const totalResult = await this.db
      .select({ count: count() })
      .from(listings)
      .where(and(...conditions));
    const totalCount = (totalResult[0] as { count: number } | undefined)?.count ?? 0;

    return {
      items: pageItems as unknown as Record<string, unknown>[],
      nextCursor,
      total: totalCount ?? 0,
      hasMore,
    };
  }

  async addPriceHistory(data: {
    listingId: string;
    price: string;
    currency: string;
    priceType: string;
    reason?: string;
    changedBy?: string;
    metadata?: Record<string, unknown>;
  }): Promise<AnyRow> {
    const [entry] = await this.db
      .insert(listingPriceHistory)
      .values({ ...data, priceType: data.priceType as AnyRow } as AnyRow)
      .returning();
    return entry;
  }

  async getPriceHistory(listingId: string): Promise<AnyRow[]> {
    return this.db
      .select()
      .from(listingPriceHistory)
      .where(eq(listingPriceHistory.listingId, listingId))
      .orderBy(desc(listingPriceHistory.createdAt));
  }

  async addFavorite(userId: string, listingId: string): Promise<void> {
    await this.db.insert(listingFavorites).values({ userId, listingId });
  }

  async removeFavorite(userId: string, listingId: string): Promise<void> {
    await this.db
      .delete(listingFavorites)
      .where(and(eq(listingFavorites.userId, userId), eq(listingFavorites.listingId, listingId)));
  }

  async isFavorited(userId: string, listingId: string): Promise<boolean> {
    const [fav] = await this.db
      .select()
      .from(listingFavorites)
      .where(and(eq(listingFavorites.userId, userId), eq(listingFavorites.listingId, listingId)));
    return !!fav;
  }

  async getFavorites(userId: string): Promise<AnyRow[]> {
    const rows = await this.db
      .select({ listing: listings })
      .from(listingFavorites)
      .innerJoin(listings, eq(listingFavorites.listingId, listings.id))
      .where(eq(listingFavorites.userId, userId));
    return rows.map((r) => r.listing);
  }

  async createInquiry(data: {
    listingId: string;
    buyerId: string;
    sellerId: string;
    subject?: string;
    message: string;
    preferredContactMethod?: string;
    preferredContactTime?: string;
  }): Promise<AnyRow> {
    const [inquiry] = await this.db.insert(listingInquiries).values(data as AnyRow).returning({
      id: listingInquiries.id,
      listingId: listingInquiries.listingId,
      buyerId: listingInquiries.buyerId,
      sellerId: listingInquiries.sellerId,
      status: listingInquiries.status,
      createdAt: listingInquiries.createdAt,
    });
    return inquiry;
  }

  async createOffer(data: {
    listingId: string;
    buyerId: string;
    sellerId: string;
    inquiryId?: string;
    amount: string;
    currency: string;
    depositAmount?: string;
    depositPercentage?: string;
    message?: string;
    terms?: string;
    expiresAt: Date;
  }): Promise<AnyRow> {
    const [offer] = await this.db.insert(listingOffers).values(data as AnyRow).returning({
      id: listingOffers.id,
      listingId: listingOffers.listingId,
      buyerId: listingOffers.buyerId,
      sellerId: listingOffers.sellerId,
      status: listingOffers.status,
      amount: listingOffers.amount,
      currency: listingOffers.currency,
      createdAt: listingOffers.createdAt,
    });
    return offer;
  }

  async respondToOffer(offerId: string, status: string, respondedBy: string): Promise<void> {
    await this.db
      .update(listingOffers)
      .set({ status: status as AnyRow, respondedAt: new Date(), respondedBy })
      .where(eq(listingOffers.id, offerId));
  }

  async incrementInquiryCount(listingId: string): Promise<void> {
    await this.db
      .update(listings)
      .set({ inquiryCount: sql`${listings.inquiryCount} + 1` } as AnyRow)
      .where(eq(listings.id, listingId));
  }

  async incrementOfferCount(listingId: string): Promise<void> {
    await this.db
      .update(listings)
      .set({ offerCount: sql`${listings.offerCount} + 1` } as AnyRow)
      .where(eq(listings.id, listingId));
  }

  async incrementViewCount(listingId: string): Promise<void> {
    await this.db
      .update(listings)
      .set({ viewCount: sql`${listings.viewCount} + 1` } as AnyRow)
      .where(eq(listings.id, listingId));
  }
}
