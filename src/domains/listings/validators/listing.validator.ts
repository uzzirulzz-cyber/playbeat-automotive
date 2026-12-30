import { z } from 'zod';

export const createListingSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(20).max(10000),
  shortDescription: z.string().max(500).optional(),
  vehicleId: z.string().uuid(),
  listingType: z.enum(['sale', 'rental', 'auction', 'lease', 'trade_in', 'exchange']),
  priceType: z.enum(['fixed', 'negotiable', 'make_offer', 'auction', 'rental_daily', 'rental_weekly', 'rental_monthly', 'lease_monthly']),
  price: z.number().positive(),
  currency: z.string().length(3).default('USD'),
  originalPrice: z.number().positive().optional(),
  minimumOffer: z.number().positive().optional(),
  depositType: z.enum(['none', 'fixed', 'percentage', 'refundable', 'non_refundable']).default('none'),
  depositAmount: z.number().nonnegative().optional(),
  depositPercentage: z.number().min(0).max(100).optional(),
  deliveryType: z.enum(['pickup', 'delivery', 'shipping', 'transport', 'any']).default('pickup'),
  deliveryCountries: z.array(z.string().length(2)).default([]),
  deliveryCost: z.number().nonnegative().optional(),
  deliveryTimeframe: z.string().max(100).optional(),
  locationCountry: z.string().length(2),
  locationRegion: z.string().max(100).optional(),
  locationCity: z.string().max(100).optional(),
  locationAddress: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  availableFrom: z.string().datetime().optional(),
  availableUntil: z.string().datetime().optional(),
  isAvailable: z.boolean().default(true),
  expiresAt: z.string().datetime().optional(),
  metadata: z.record(z.string(), z.unknown()).default({}),
});

export const listListingsSchema = z.object({
  listingType: z.enum(['sale', 'rental', 'auction', 'lease', 'trade_in', 'exchange']).optional(),
  status: z.string().optional(),
  sellerType: z.string().optional(),
  sellerId: z.string().uuid().optional(),
  vehicleId: z.string().uuid().optional(),
  currency: z.string().length(3).optional(),
  priceMin: z.preprocess((val) => (typeof val === 'string' ? Number(val) : val), z.number().nonnegative()).optional(),
  priceMax: z.preprocess((val) => (typeof val === 'string' ? Number(val) : val), z.number().nonnegative()).optional(),
  locationCountry: z.string().length(2).optional(),
  locationRegion: z.string().max(100).optional(),
  locationCity: z.string().max(100).optional(),
  condition: z.string().optional(),
  isAvailable: z.boolean().optional(),
  isVerified: z.boolean().optional(),
  moderationStatus: z.string().optional(),
  q: z.string().max(200).optional(),
  cursor: z.string().optional(),
  limit: z
    .string()
    .regex(/^\d+$/)
    .optional()
    .default('20')
    .transform(Number),
  sortBy: z.string().optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

const updateListingShape = Object.fromEntries(
  Object.entries(createListingSchema.shape).map(([key, field]) => {
    const schema = field instanceof z.ZodDefault ? field.removeDefault() : field;
    return [key, schema.optional()];
  }),
) as z.ZodRawShape;

export const updateListingSchema = z.object(updateListingShape);

export const publishListingSchema = z.object({
  listingId: z.string().uuid(),
});

export const inquirySchema = z.object({
  subject: z.string().max(255).optional(),
  message: z.string().min(5).max(5000),
  preferredContactMethod: z.enum(['email', 'phone', 'whatsapp', 'in_app']).optional(),
  preferredContactTime: z.string().max(50).optional(),
});

export const offerSchema = z.object({
  inquiryId: z.string().uuid().optional(),
  amount: z.number().positive(),
  currency: z.string().length(3).default('USD'),
  depositAmount: z.number().nonnegative().optional(),
  depositPercentage: z.number().min(0).max(100).optional(),
  message: z.string().max(5000).optional(),
  terms: z.string().max(5000).optional(),
  expiresAt: z.string().datetime(),
});

export const respondToOfferSchema = z.object({
  status: z.enum(['accepted', 'rejected', 'countered', 'withdrawn']),
});