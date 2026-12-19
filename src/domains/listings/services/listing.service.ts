/**
 * Vehicle listing service — business logic for the listings domain.
 * Ownership checks, state transitions, favorites, inquiries, offers.
 */

import { ListingRepository } from '@/domains/listings/repositories/listing.repository';

type AnyListing = Record<string, unknown>;

export class ListingService {
  private repo: ListingRepository;

  constructor(repo?: ListingRepository) {
    this.repo = repo ?? new ListingRepository();
  }

  async createListing(data: AnyListing, sellerId: string): Promise<AnyListing> {
    if (data['sellerId'] !== sellerId) {
      throw new Error('Unauthorized: seller ID mismatch');
    }

    const listing = await this.repo.create(data);

    return {
      id: listing.id,
      title: listing.title,
      status: listing.status,
      slug: listing.slug,
      createdAt: listing.createdAt,
    };
  }

  async getListing(id: string): Promise<AnyListing | null> {
    return this.repo.findById(id);
  }

  async updateListing(id: string, sellerId: string, data: AnyListing): Promise<AnyListing | null> {
    const listing = await this.repo.findById(id);

    if (!listing) {
      throw new Error('Listing not found');
    }

    if (listing.sellerId !== sellerId) {
      throw new Error('Unauthorized: not the listing owner');
    }

    return this.repo.update(id, data);
  }

  async deleteListing(id: string, sellerId: string): Promise<boolean> {
    const listing = await this.repo.findById(id);

    if (!listing) {
      throw new Error('Listing not found');
    }

    if (listing.sellerId !== sellerId) {
      throw new Error('Unauthorized: not the listing owner');
    }

    return this.repo.delete(id);
  }

  async listListings(filters: Parameters<ListingRepository['list']>[0]) {
    return this.repo.list(filters);
  }

  async publishListing(id: string, sellerId: string): Promise<AnyListing | null> {
    const listing = await this.repo.findById(id);

    if (!listing) {
      throw new Error('Listing not found');
    }

    if (listing.sellerId !== sellerId) {
      throw new Error('Unauthorized: not the listing owner');
    }

    if (listing.status !== 'draft' && listing.status !== 'pending_review') {
      throw new Error('Listing cannot be published from current status');
    }

    return this.repo.update(id, { status: 'published', publishedAt: new Date() });
  }

  async recordView(listingId: string): Promise<void> {
    return this.repo.incrementViewCount(listingId);
  }

  async addFavorite(userId: string, listingId: string): Promise<{ favorited: boolean }> {
    const already = await this.repo.isFavorited(userId, listingId);
    if (already) {
      return { favorited: false };
    }
    await this.repo.addFavorite(userId, listingId);
    return { favorited: true };
  }

  async removeFavorite(userId: string, listingId: string): Promise<{ removed: boolean }> {
    const already = await this.repo.isFavorited(userId, listingId);
    if (!already) {
      return { removed: false };
    }
    await this.repo.removeFavorite(userId, listingId);
    return { removed: true };
  }

  async getFavorites(userId: string): Promise<AnyListing[]> {
    return this.repo.getFavorites(userId);
  }

  async createInquiry(
    listingId: string,
    buyerId: string,
    sellerId: string,
    data: {
      subject?: string;
      message: string;
      preferredContactMethod?: string;
      preferredContactTime?: string;
    },
  ): Promise<AnyListing> {
    await this.repo.incrementInquiryCount(listingId);
    return this.repo.createInquiry({
      listingId,
      buyerId,
      sellerId,
      ...data,
    });
  }

  async createOffer(
    listingId: string,
    buyerId: string,
    sellerId: string,
    data: {
      inquiryId?: string;
      amount: string;
      currency: string;
      depositAmount?: string;
      depositPercentage?: string;
      message?: string;
      terms?: string;
      expiresAt: Date;
    },
  ): Promise<AnyListing> {
    await this.repo.incrementOfferCount(listingId);
    return this.repo.createOffer({
      listingId,
      buyerId,
      sellerId,
      ...data,
    });
  }

  async respondToOffer(offerId: string, status: string, respondedBy: string): Promise<void> {
    return this.repo.respondToOffer(offerId, status, respondedBy);
  }
}
