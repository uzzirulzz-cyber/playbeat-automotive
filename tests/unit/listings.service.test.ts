import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ListingService } from '@/domains/listings/services/listing.service';
import { ListingRepository } from '@/domains/listings/repositories/listing.repository';

const {
  mockCreate,
  mockFindById,
  mockUpdate,
  mockDelete,
  mockList,
  mockIsFavorited,
  mockAddFavorite,
  mockRemoveFavorite,
  mockGetFavorites,
  mockIncrementInquiryCount,
  mockIncrementOfferCount,
  mockCreateInquiry,
  mockCreateOffer,
  mockRespondToOffer,
} = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockFindById: vi.fn(),
  mockUpdate: vi.fn(),
  mockDelete: vi.fn(),
  mockList: vi.fn(),
  mockIsFavorited: vi.fn(),
  mockAddFavorite: vi.fn(),
  mockRemoveFavorite: vi.fn(),
  mockGetFavorites: vi.fn(),
  mockIncrementInquiryCount: vi.fn(),
  mockIncrementOfferCount: vi.fn(),
  mockCreateInquiry: vi.fn(),
  mockCreateOffer: vi.fn(),
  mockRespondToOffer: vi.fn(),
}));

vi.mock('@/domains/listings/repositories/listing.repository', () => ({
  ListingRepository: vi.fn().mockImplementation(function () {
    return {
      create: mockCreate,
      findById: mockFindById,
      update: mockUpdate,
      delete: mockDelete,
      list: mockList,
      isFavorited: mockIsFavorited,
      addFavorite: mockAddFavorite,
      removeFavorite: mockRemoveFavorite,
      getFavorites: mockGetFavorites,
      incrementInquiryCount: mockIncrementInquiryCount,
      incrementOfferCount: mockIncrementOfferCount,
      createInquiry: mockCreateInquiry,
      createOffer: mockCreateOffer,
      respondToOffer: mockRespondToOffer,
    };
  }),
}));

const sellerId = 'seller-123';
const buyerId = 'buyer-456';
const listingId = 'listing-789';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('ListingService', () => {
  describe('createListing', () => {
    it('should create a listing when seller ID matches', async () => {
      mockCreate.mockResolvedValue({
        id: listingId,
        title: '2024 Porsche 911',
        status: 'draft',
        slug: '2024-porsche-911',
        createdAt: new Date(),
        sellerId,
      } as any);

      const service = new ListingService();
      const result = await service.createListing(
        { title: '2024 Porsche 911', description: 'A great car', sellerId } as any,
        sellerId,
      );

      expect(mockCreate).toHaveBeenCalledTimes(1);
      expect(result['id']).toBe(listingId);
    });

    it('should throw when seller ID mismatch', async () => {
      const service = new ListingService();
      await expect(
        service.createListing({ title: 'Test' } as any, 'different-seller'),
      ).rejects.toThrow('Unauthorized');
    });
  });

  describe('getListing', () => {
    it('should return a listing when found', async () => {
      mockFindById.mockResolvedValue({ id: listingId, title: 'Test Car' } as any);

      const service = new ListingService();
      const result = await service.getListing(listingId);

      expect(mockFindById).toHaveBeenCalledWith(listingId);
      expect(result?.['id']).toBe(listingId);
    });

    it('should return null when not found', async () => {
      mockFindById.mockResolvedValue(null);

      const service = new ListingService();
      const result = await service.getListing('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('updateListing', () => {
    it('should update when seller owns the listing', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId, status: 'draft' } as any);
      mockUpdate.mockResolvedValue({ id: listingId, title: 'Updated' } as any);

      const service = new ListingService();
      const result = await service.updateListing(listingId, sellerId, { title: 'Updated' });

      expect(mockUpdate).toHaveBeenCalledWith(listingId, expect.objectContaining({ title: 'Updated' }));
      expect(result?.['id']).toBe(listingId);
    });

    it('should throw when not the owner', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId: 'other-seller' });

      const service = new ListingService();
      await expect(
        service.updateListing(listingId, sellerId, { title: 'Updated' }),
      ).rejects.toThrow('Unauthorized');
    });
  });

  describe('deleteListing', () => {
    it('should delete when seller owns the listing', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId, status: 'draft' });
      mockDelete.mockResolvedValue(true);

      const service = new ListingService();
      const result = await service.deleteListing(listingId, sellerId);

      expect(mockDelete).toHaveBeenCalledWith(listingId);
      expect(result).toBe(true);
    });

    it('should throw when not the owner', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId: 'other-seller' });

      const service = new ListingService();
      await expect(service.deleteListing(listingId, sellerId)).rejects.toThrow('Unauthorized');
    });
  });

  describe('publishListing', () => {
    it('should publish a draft listing', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId, status: 'draft' } as any);
      mockUpdate.mockResolvedValue({ id: listingId, status: 'published', publishedAt: new Date() } as any);

      const service = new ListingService();
      const result = await service.publishListing(listingId, sellerId);

      expect(mockUpdate).toHaveBeenCalledWith(listingId, {
        status: 'published',
        publishedAt: expect.any(Date),
      });
      expect(result?.['status']).toBe('published');
    });

    it('should publish a pending_review listing', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId, status: 'pending_review' } as any);
      mockUpdate.mockResolvedValue({ id: listingId, status: 'published', publishedAt: new Date() } as any);

      const service = new ListingService();
      const result = await service.publishListing(listingId, sellerId);

      expect(result?.['status']).toBe('published');
    });

    it('should throw when listing is not draft or pending_review', async () => {
      mockFindById.mockResolvedValue({ id: listingId, sellerId, status: 'completed' } as any);

      const service = new ListingService();
      await expect(service.publishListing(listingId, sellerId)).rejects.toThrow(
        'cannot be published',
      );
    });

    it('should throw when listing not found', async () => {
      mockFindById.mockResolvedValue(null);

      const service = new ListingService();
      await expect(service.publishListing(listingId, sellerId)).rejects.toThrow('Listing not found');
    });
  });

  describe('addFavorite / removeFavorite', () => {
    it('should add favorite when not already favorited', async () => {
      mockIsFavorited.mockResolvedValue(false);
      mockAddFavorite.mockResolvedValue(undefined);

      const service = new ListingService();
      const result = await service.addFavorite(buyerId, listingId);

      expect(result.favorited).toBe(true);
      expect(mockAddFavorite).toHaveBeenCalledWith(buyerId, listingId);
    });

    it('should not add duplicate favorite', async () => {
      mockIsFavorited.mockResolvedValue(true);

      const service = new ListingService();
      const result = await service.addFavorite(buyerId, listingId);

      expect(result.favorited).toBe(false);
      expect(mockAddFavorite).not.toHaveBeenCalled();
    });

    it('should remove favorite when favorited', async () => {
      mockIsFavorited.mockResolvedValue(true);
      mockRemoveFavorite.mockResolvedValue(undefined);

      const service = new ListingService();
      const result = await service.removeFavorite(buyerId, listingId);

      expect(result.removed).toBe(true);
      expect(mockRemoveFavorite).toHaveBeenCalledWith(buyerId, listingId);
    });

    it('should not remove if not favorited', async () => {
      mockIsFavorited.mockResolvedValue(false);

      const service = new ListingService();
      const result = await service.removeFavorite(buyerId, listingId);

      expect(result.removed).toBe(false);
      expect(mockRemoveFavorite).not.toHaveBeenCalled();
    });
  });

  describe('getFavorites', () => {
    it('should return favorites for user', async () => {
      mockGetFavorites.mockResolvedValue([
        { id: listingId, title: 'Favorite Car' } as any,
        { id: 'listing-2', title: 'Another Favorite' } as any,
      ]);

      const service = new ListingService();
      const result = await service.getFavorites(buyerId);

      expect(result).toHaveLength(2);
      expect(result[0]?.['id']).toBe(listingId);
    });
  });

  describe('createInquiry', () => {
    it('should create an inquiry and increment count', async () => {
      mockIncrementInquiryCount.mockResolvedValue(undefined);
      mockCreateInquiry.mockResolvedValue({
        id: 'inquiry-1',
        listingId,
        buyerId,
        sellerId,
        status: 'new',
        createdAt: new Date(),
      } as any);

      const service = new ListingService();
      const result = await service.createInquiry(listingId, buyerId, sellerId, {
        message: 'Is this car available?',
      });

      expect(mockIncrementInquiryCount).toHaveBeenCalledWith(listingId);
      expect(mockCreateInquiry).toHaveBeenCalled();
      expect(result['id']).toBe('inquiry-1');
    });
  });

  describe('createOffer', () => {
    it('should create an offer and increment count', async () => {
      mockIncrementOfferCount.mockResolvedValue(undefined);
      mockCreateOffer.mockResolvedValue({
        id: 'offer-1',
        listingId,
        buyerId,
        sellerId: 'seller-123',
        status: 'pending',
        amount: '25000.00',
        currency: 'USD',
        createdAt: new Date(),
      } as any);

      const service = new ListingService();
      const result = await service.createOffer(listingId, buyerId, 'seller-123', {
        amount: '25000.00',
        currency: 'USD',
        expiresAt: new Date('2026-12-31T00:00:00Z'),
      });

      expect(mockIncrementOfferCount).toHaveBeenCalledWith(listingId);
      expect(mockCreateOffer).toHaveBeenCalled();
      expect(result['amount']).toBe('25000.00');
    });
  });

  describe('respondToOffer', () => {
    it('should respond to offer', async () => {
      mockRespondToOffer.mockResolvedValue(undefined);

      const service = new ListingService();
      await service.respondToOffer('offer-1', 'accepted', sellerId);

      expect(mockRespondToOffer).toHaveBeenCalledWith('offer-1', 'accepted', sellerId);
    });
  });

  describe('listListings', () => {
    it('should delegate to repository', async () => {
      const pageResult = {
        items: [{ id: listingId, title: 'Test Car' }],
        nextCursor: null,
        total: 1,
        hasMore: false,
      };
      mockList.mockResolvedValue(pageResult);

      const service = new ListingService();
      const result = await service.listListings({ listingType: 'sale', limit: 10 });

      expect(mockList).toHaveBeenCalledWith({ listingType: 'sale', limit: 10 });
      expect(result).toEqual(pageResult);
    });
  });
});