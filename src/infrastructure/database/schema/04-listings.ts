import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  decimal,
  jsonb,
  index,
  uniqueIndex,
  pgEnum,
  check,
  primaryKey,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { vehicles } from './03-vehicles';
import { users } from './01-users';

// =============================================================================
// ENUMS
// =============================================================================

export const listingTypeEnum = pgEnum('listing_type', [
  'sale',
  'rental',
  'auction',
  'lease',
  'trade_in',
  'exchange',
]);

export const listingStatusEnum = pgEnum('listing_status', [
  'draft',
  'pending_review',
  'published',
  'reserved',
  'payment_pending',
  'paid',
  'transfer_pending',
  'completed',
  'cancelled',
  'rejected',
  'expired',
  'suspended',
  'disputed',
]);

export const sellerTypeEnum = pgEnum('seller_type', [
  'private',
  'dealer',
  'manufacturer',
  'auction_house',
  'fleet_operator',
  'rental_company',
  'leasing_company',
  'exporter',
  'importer',
  'government',
  'insurance',
]);

export const priceTypeEnum = pgEnum('price_type', [
  'fixed',
  'negotiable',
  'make_offer',
  'auction',
  'rental_daily',
  'rental_weekly',
  'rental_monthly',
  'lease_monthly',
]);

export const depositTypeEnum = pgEnum('deposit_type', [
  'none',
  'fixed',
  'percentage',
  'refundable',
  'non_refundable',
]);

export const deliveryTypeEnum = pgEnum('delivery_type', [
  'pickup',
  'delivery',
  'shipping',
  'transport',
  'any',
]);

// =============================================================================
// LISTINGS TABLE
// =============================================================================

export const listings = pgTable(
  'listings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    sellerId: uuid('seller_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    sellerType: sellerTypeEnum('seller_type').notNull(),
    listingType: listingTypeEnum('listing_type').notNull(),
    status: listingStatusEnum('status').default('draft').notNull(),
    // Title & Description
    title: varchar('title', { length: 200 }).notNull(),
    description: text('description').notNull(),
    shortDescription: varchar('short_description', { length: 500 }),
    highlights: jsonb('highlights').$type<string[]>().default([]),
    // Pricing
    priceType: priceTypeEnum('price_type').notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    price: decimal('price', { precision: 12, scale: 2 }).notNull(),
    originalPrice: decimal('original_price', { precision: 12, scale: 2 }),
    minimumOffer: decimal('minimum_offer', { precision: 12, scale: 2 }),
    // Deposit
    depositType: depositTypeEnum('deposit_type').default('none').notNull(),
    depositAmount: decimal('deposit_amount', { precision: 12, scale: 2 }),
    depositPercentage: decimal('deposit_percentage', { precision: 5, scale: 2 }),
    // Auction specific
    auctionStartAt: timestamp('auction_start_at', { withTimezone: true }),
    auctionEndAt: timestamp('auction_end_at', { withTimezone: true }),
    reservePrice: decimal('reserve_price', { precision: 12, scale: 2 }),
    minimumBidIncrement: decimal('minimum_bid_increment', { precision: 10, scale: 2 }),
    bidderRegistrationRequired: boolean('bidder_registration_required').default(true).notNull(),
    bidDepositRequired: boolean('bid_deposit_required').default(false).notNull(),
    bidDepositAmount: decimal('bid_deposit_amount', { precision: 12, scale: 2 }),
    antiSnipingExtension: integer('anti_sniping_extension').default(300), // seconds
    // Rental specific
    rentalMinimumPeriod: integer('rental_minimum_period'), // hours/days
    rentalMaximumPeriod: integer('rental_maximum_period'),
    rentalPeriodUnit: varchar('rental_period_unit', { length: 20 }), // hour, day, week, month
    mileageAllowance: integer('mileage_allowance'), // per period
    mileageExcessCharge: decimal('mileage_excess_charge', { precision: 8, scale: 2 }),
    fuelPolicy: varchar('fuel_policy', { length: 50 }), // full_to_full, full_to_empty, prepaid
    driverAgeMinimum: integer('driver_age_minimum'),
    licenseYearsMinimum: integer('license_years_minimum'),
    // Lease specific
    leaseTermMonths: integer('lease_term_months'),
    leaseMileagePerYear: integer('lease_mileage_per_year'),
    leaseInitialPayment: decimal('lease_initial_payment', { precision: 12, scale: 2 }),
    leaseResidualValue: decimal('lease_residual_value', { precision: 12, scale: 2 }),
    // Delivery
    deliveryType: deliveryTypeEnum('delivery_type').default('pickup').notNull(),
    deliveryCountries: varchar('delivery_countries', { length: 2 }).array().default([]),
    deliveryCost: decimal('delivery_cost', { precision: 10, scale: 2 }),
    deliveryTimeframe: varchar('delivery_timeframe', { length: 100 }),
    // Location
    locationCountry: varchar('location_country', { length: 2 }).notNull(),
    locationRegion: varchar('location_region', { length: 100 }),
    locationCity: varchar('location_city', { length: 100 }),
    locationAddress: text('location_address'),
    latitude: decimal('latitude', { precision: 10, scale: 8 }),
    longitude: decimal('longitude', { precision: 11, scale: 8 }),
    // Availability
    availableFrom: timestamp('available_from', { withTimezone: true }),
    availableUntil: timestamp('available_until', { withTimezone: true }),
    isAvailable: boolean('is_available').default(true).notNull(),
    // Verification
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by'),
    verificationNotes: text('verification_notes'),
    // Moderation
    moderationStatus: varchar('moderation_status', { length: 50 }).default('pending').notNull(),
    moderationNotes: text('moderation_notes'),
    moderatedAt: timestamp('moderated_at', { withTimezone: true }),
    moderatedBy: uuid('moderated_by'),
    // SEO
    slug: varchar('slug', { length: 255 }).unique(),
    metaTitle: varchar('meta_title', { length: 255 }),
    metaDescription: varchar('meta_description', { length: 500 }),
    // Statistics
    viewCount: integer('view_count').default(0).notNull(),
    inquiryCount: integer('inquiry_count').default(0).notNull(),
    offerCount: integer('offer_count').default(0).notNull(),
    favoriteCount: integer('favorite_count').default(0).notNull(),
    shareCount: integer('share_count').default(0).notNull(),
    // Timestamps
    publishedAt: timestamp('published_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    vehicleIdIdx: uniqueIndex('listings_vehicle_id_idx').on(table.vehicleId),
    sellerIdIdx: index('listings_seller_id_idx').on(table.sellerId),
    sellerTypeIdx: index('listings_seller_type_idx').on(table.sellerType),
    listingTypeIdx: index('listings_listing_type_idx').on(table.listingType),
    statusIdx: index('listings_status_idx').on(table.status),
    slugIdx: uniqueIndex('listings_slug_idx').on(table.slug),
    currencyIdx: index('listings_currency_idx').on(table.currency),
    priceIdx: index('listings_price_idx').on(table.price),
    locationCountryIdx: index('listings_location_country_idx').on(table.locationCountry),
    locationRegionIdx: index('listings_location_region_idx').on(table.locationRegion),
    isAvailableIdx: index('listings_is_available_idx').on(table.isAvailable),
    publishedAtIdx: index('listings_published_at_idx').on(table.publishedAt),
    expiresAtIdx: index('listings_expires_at_idx').on(table.expiresAt),
    isVerifiedIdx: index('listings_is_verified_idx').on(table.isVerified),
    moderationStatusIdx: index('listings_moderation_status_idx').on(table.moderationStatus),
    deletedAtIdx: index('listings_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// LISTING PRICING HISTORY TABLE
// =============================================================================

export const listingPriceHistory = pgTable(
  'listing_price_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    listingId: uuid('listing_id')
      .notNull()
      .references(() => listings.id, { onDelete: 'cascade' }),
    price: decimal('price', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    priceType: priceTypeEnum('price_type').notNull(),
    reason: varchar('reason', { length: 100 }), // price_drop, price_increase, promotion, correction
    changedBy: uuid('changed_by').references(() => users.id),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    listingIdIdx: index('listing_price_history_listing_id_idx').on(table.listingId),
    createdAtIdx: index('listing_price_history_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// LISTING FAVORITES TABLE
// =============================================================================

export const listingFavorites = pgTable(
  'listing_favorites',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    listingId: uuid('listing_id')
      .notNull()
      .references(() => listings.id, { onDelete: 'cascade' }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index('listing_favorites_user_id_idx').on(table.userId),
    listingIdIdx: index('listing_favorites_listing_id_idx').on(table.listingId),
    userListingUnique: uniqueIndex('listing_favorites_user_listing_unique').on(table.userId, table.listingId),
  })
);

// =============================================================================
// LISTING INQUIRIES TABLE
// =============================================================================

export const inquiryStatusEnum = pgEnum('inquiry_status', [
  'new',
  'responded',
  'negotiating',
  'offer_made',
  'offer_accepted',
  'offer_rejected',
  'closed',
  'spam',
]);

export const listingInquiries = pgTable(
  'listing_inquiries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    listingId: uuid('listing_id')
      .notNull()
      .references(() => listings.id, { onDelete: 'cascade' }),
    buyerId: uuid('buyer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    sellerId: uuid('seller_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    status: inquiryStatusEnum('status').default('new').notNull(),
    subject: varchar('subject', { length: 255 }),
    message: text('message').notNull(),
    // Contact preferences
    preferredContactMethod: varchar('preferred_contact_method', { length: 50 }), // email, phone, whatsapp, in_app
    preferredContactTime: varchar('preferred_contact_time', { length: 50 }),
    // Response
    respondedAt: timestamp('responded_at', { withTimezone: true }),
    respondedBy: uuid('responded_by').references(() => users.id),
    responseMessage: text('response_message'),
    // Offer
    offerAmount: decimal('offer_amount', { precision: 12, scale: 2 }),
    offerCurrency: varchar('offer_currency', { length: 3 }).default('USD'),
    offerMessage: text('offer_message'),
    offerExpiresAt: timestamp('offer_expires_at', { withTimezone: true }),
    offerStatus: varchar('offer_status', { length: 50 }), // pending, accepted, rejected, countered, expired
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    listingIdIdx: index('listing_inquiries_listing_id_idx').on(table.listingId),
    buyerIdIdx: index('listing_inquiries_buyer_id_idx').on(table.buyerId),
    sellerIdIdx: index('listing_inquiries_seller_id_idx').on(table.sellerId),
    statusIdx: index('listing_inquiries_status_idx').on(table.status),
    offerStatusIdx: index('listing_inquiries_offer_status_idx').on(table.offerStatus),
    createdAtIdx: index('listing_inquiries_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// LISTING OFFERS TABLE
// =============================================================================

export const offerStatusEnum = pgEnum('offer_status', [
  'pending',
  'accepted',
  'rejected',
  'countered',
  'expired',
  'withdrawn',
  'completed',
]);

export const listingOffers = pgTable(
  'listing_offers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    listingId: uuid('listing_id')
      .notNull()
      .references(() => listings.id, { onDelete: 'cascade' }),
    buyerId: uuid('buyer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    sellerId: uuid('seller_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    inquiryId: uuid('inquiry_id').references(() => listingInquiries.id),
    status: offerStatusEnum('status').default('pending').notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    depositAmount: decimal('deposit_amount', { precision: 12, scale: 2 }),
    depositPercentage: decimal('deposit_percentage', { precision: 5, scale: 2 }),
    message: text('message'),
    terms: text('terms'),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    respondedAt: timestamp('responded_at', { withTimezone: true }),
    respondedBy: uuid('responded_by').references(() => users.id),
    counterOfferId: uuid('counter_offer_id'),
    parentOfferId: uuid('parent_offer_id'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    listingIdIdx: index('listing_offers_listing_id_idx').on(table.listingId),
    buyerIdIdx: index('listing_offers_buyer_id_idx').on(table.buyerId),
    sellerIdIdx: index('listing_offers_seller_id_idx').on(table.sellerId),
    statusIdx: index('listing_offers_status_idx').on(table.status),
    expiresAtIdx: index('listing_offers_expires_at_idx').on(table.expiresAt),
    parentOfferIdIdx: index('listing_offers_parent_offer_id_idx').on(table.parentOfferId),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const listingsRelations = relations(listings, ({ one, many }) => ({
  vehicle: one(vehicles, {
    fields: [listings.vehicleId],
    references: [vehicles.id],
  }),
  seller: one(users, {
    fields: [listings.sellerId],
    references: [users.id],
  }),
  verifier: one(users, {
    fields: [listings.verifiedBy],
    references: [users.id],
  }),
  moderator: one(users, {
    fields: [listings.moderatedBy],
    references: [users.id],
  }),
  priceHistory: many(listingPriceHistory),
  favorites: many(listingFavorites),
  inquiries: many(listingInquiries),
  offers: many(listingOffers),
}));

export const listingPriceHistoryRelations = relations(listingPriceHistory, ({ one }) => ({
  listing: one(listings, {
    fields: [listingPriceHistory.listingId],
    references: [listings.id],
  }),
  changedBy: one(users, {
    fields: [listingPriceHistory.changedBy],
    references: [users.id],
  }),
}));

export const listingFavoritesRelations = relations(listingFavorites, ({ one }) => ({
  user: one(users, {
    fields: [listingFavorites.userId],
    references: [users.id],
  }),
  listing: one(listings, {
    fields: [listingFavorites.listingId],
    references: [listings.id],
  }),
}));

export const listingInquiriesRelations = relations(listingInquiries, ({ one, many }) => ({
  listing: one(listings, {
    fields: [listingInquiries.listingId],
    references: [listings.id],
  }),
  buyer: one(users, {
    fields: [listingInquiries.buyerId],
    references: [users.id],
  }),
  seller: one(users, {
    fields: [listingInquiries.sellerId],
    references: [users.id],
  }),
  responder: one(users, {
    fields: [listingInquiries.respondedBy],
    references: [users.id],
  }),
  offers: many(listingOffers),
}));

export const listingOffersRelations = relations(listingOffers, ({ one }) => ({
  listing: one(listings, {
    fields: [listingOffers.listingId],
    references: [listings.id],
  }),
  buyer: one(users, {
    fields: [listingOffers.buyerId],
    references: [users.id],
  }),
  seller: one(users, {
    fields: [listingOffers.sellerId],
    references: [users.id],
  }),
  inquiry: one(listingInquiries, {
    fields: [listingOffers.inquiryId],
    references: [listingInquiries.id],
  }),
  responder: one(users, {
    fields: [listingOffers.respondedBy],
    references: [users.id],
  }),
  counterOffer: one(listingOffers, {
    fields: [listingOffers.counterOfferId],
    references: [listingOffers.id],
    relationName: 'counterOffers',
  }),
  parentOffer: one(listingOffers, {
    fields: [listingOffers.parentOfferId],
    references: [listingOffers.id],
    relationName: 'counterOffers',
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertListingSchema = createInsertSchema(listings);
export const selectListingSchema = createSelectSchema(listings);
export type Listing = z.infer<typeof selectListingSchema>;
export type NewListing = z.infer<typeof insertListingSchema>;

export const insertListingPriceHistorySchema = createInsertSchema(listingPriceHistory);
export const selectListingPriceHistorySchema = createSelectSchema(listingPriceHistory);
export type ListingPriceHistory = z.infer<typeof selectListingPriceHistorySchema>;
export type NewListingPriceHistory = z.infer<typeof insertListingPriceHistorySchema>;

export const insertListingFavoriteSchema = createInsertSchema(listingFavorites);
export const selectListingFavoriteSchema = createSelectSchema(listingFavorites);
export type ListingFavorite = z.infer<typeof selectListingFavoriteSchema>;
export type NewListingFavorite = z.infer<typeof insertListingFavoriteSchema>;

export const insertListingInquirySchema = createInsertSchema(listingInquiries);
export const selectListingInquirySchema = createSelectSchema(listingInquiries);
export type ListingInquiry = z.infer<typeof selectListingInquirySchema>;
export type NewListingInquiry = z.infer<typeof insertListingInquirySchema>;

export const insertListingOfferSchema = createInsertSchema(listingOffers);
export const selectListingOfferSchema = createSelectSchema(listingOffers);
export type ListingOffer = z.infer<typeof selectListingOfferSchema>;
export type NewListingOffer = z.infer<typeof insertListingOfferSchema>;