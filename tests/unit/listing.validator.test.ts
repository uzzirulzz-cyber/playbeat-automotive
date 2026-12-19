import { describe, it, expect } from 'vitest';
import {
  createListingSchema,
  listListingsSchema,
  updateListingSchema,
  inquirySchema,
  offerSchema,
  respondToOfferSchema,
} from '@/domains/listings/validators/listing.validator';

describe('listing validators', () => {
  describe('createListingSchema', () => {
    it('should accept a valid sale listing', () => {
      const result = createListingSchema.parse({
        title: '2024 Porsche 911 Carrera',
        description: 'A beautiful sports car in excellent condition.',
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        listingType: 'sale',
        priceType: 'fixed',
        price: 85000,
        currency: 'USD',
        locationCountry: 'US',
        locationCity: 'Miami',
      });

      expect(result.title).toBe('2024 Porsche 911 Carrera');
      expect(result.price).toBe(85000);
      expect(result.currency).toBe('USD');
    });

    it('should reject missing title', () => {
      expect(() =>
        createListingSchema.parse({
          title: '',
          description: 'A car.',
          vehicleId: '123e4567-e89b-12d3-a456-426614174000',
          listingType: 'sale',
          priceType: 'fixed',
          price: 10000,
          currency: 'USD',
          locationCountry: 'US',
        }),
      ).toThrow();
    });

    it('should reject negative price', () => {
      expect(() =>
        createListingSchema.parse({
          title: 'Test Car',
          description: 'A car for sale in good condition.',
          vehicleId: '123e4567-e89b-12d3-a456-426614174000',
          listingType: 'sale',
          priceType: 'fixed',
          price: -100,
          currency: 'USD',
          locationCountry: 'US',
        }),
      ).toThrow();
    });

    it('should require currency to be 3 characters', () => {
      expect(() =>
        createListingSchema.parse({
          title: 'Test Car',
          description: 'A car for sale.',
          vehicleId: 'veh-123',
          listingType: 'sale',
          priceType: 'fixed',
          price: 10000,
          currency: 'USDD',
          locationCountry: 'US',
        }),
      ).toThrow();
    });

    it('should require locationCountry to be 2 characters', () => {
      expect(() =>
        createListingSchema.parse({
          title: 'Test Car',
          description: 'A car for sale in good condition.',
          vehicleId: '123e4567-e89b-12d3-a456-426614174000',
          listingType: 'sale',
          priceType: 'fixed',
          price: 10000,
          currency: 'USD',
          locationCountry: 'USA',
        }),
      ).toThrow();
    });

    it('should default depositType to none', () => {
      const result = createListingSchema.parse({
        title: 'Test Car',
        description: 'A car for sale in good condition.',
        vehicleId: '123e4567-e89b-12d3-a456-426614174000',
        listingType: 'sale',
        priceType: 'fixed',
        price: 10000,
        currency: 'USD',
        locationCountry: 'US',
      });

      expect(result.depositType).toBe('none');
    });
  });

  describe('listListingsSchema', () => {
    it('should accept valid filter parameters', () => {
      const result = listListingsSchema.parse({
        listingType: 'sale',
        status: 'published',
        priceMin: '10000',
        priceMax: '100000',
        locationCountry: 'US',
        isAvailable: true,
        isVerified: true,
        limit: '20',
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });

      expect(result.listingType).toBe('sale');
      expect(result.limit).toBe(20);
      expect(result.sortOrder).toBe('desc');
    });

    it('should default limit to 20', () => {
      const result = listListingsSchema.parse({});
      expect(result.limit).toBe(20);
    });

    it('should default sortOrder to desc', () => {
      const result = listListingsSchema.parse({});
      expect(result.sortOrder).toBe('desc');
    });

    it('should reject non-numeric limit', () => {
      expect(() =>
        listListingsSchema.parse({ limit: 'not-a-number' }),
      ).toThrow();
    });
  });

  describe('updateListingSchema', () => {
    it('should accept partial updates', () => {
      const result = updateListingSchema.parse({ title: 'Updated Title' });
      expect(result.title).toBe('Updated Title');
    });

    it('should accept empty object', () => {
      const result = updateListingSchema.parse({});
      expect(result).toEqual({});
    });
  });

  describe('inquirySchema', () => {
    it('should accept a valid inquiry', () => {
      const result = inquirySchema.parse({
        subject: 'Question about vehicle',
        message: 'Is this vehicle still available?',
        preferredContactMethod: 'email',
      });

      expect(result.message).toBe('Is this vehicle still available?');
      expect(result.preferredContactMethod).toBe('email');
    });

    it('should reject short message', () => {
      expect(() => inquirySchema.parse({ message: 'Hi' })).toThrow();
    });
  });

  describe('offerSchema', () => {
    it('should accept a valid offer', () => {
      const result = offerSchema.parse({
        amount: 25000,
        currency: 'USD',
        expiresAt: '2026-12-31T23:59:59Z',
      });

      expect(result.amount).toBe(25000);
      expect(result.currency).toBe('USD');
    });

    it('should reject non-positive amount', () => {
      expect(() =>
        offerSchema.parse({ amount: 0, expiresAt: '2026-12-31T23:59:59Z' }),
      ).toThrow();
    });
  });

  describe('respondToOfferSchema', () => {
    it('should accept valid statuses', () => {
      expect(respondToOfferSchema.parse({ status: 'accepted' }).status).toBe('accepted');
      expect(respondToOfferSchema.parse({ status: 'rejected' }).status).toBe('rejected');
      expect(respondToOfferSchema.parse({ status: 'countered' }).status).toBe('countered');
      expect(respondToOfferSchema.parse({ status: 'withdrawn' }).status).toBe('withdrawn');
    });

    it('should reject invalid status', () => {
      expect(() =>
        respondToOfferSchema.parse({ status: 'invalid' }),
      ).toThrow();
    });
  });
});
