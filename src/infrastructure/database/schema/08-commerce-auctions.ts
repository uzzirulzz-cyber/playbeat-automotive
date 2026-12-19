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
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { users } from './01-users';
import { vehicles } from './03-vehicles';
import { listings } from './04-listings';

// =============================================================================
// ENUMS
// =============================================================================

export const auctionTypeEnum = pgEnum('auction_type', [
  'ascending',
  'reserve',
  'no_reserve',
  'sealed_bid',
  'dealer_only',
  'collector',
  'fleet_liquidation',
  'salvage',
  'government',
]);

export const auctionStatusEnum = pgEnum('auction_status', [
  'draft',
  'scheduled',
  'registration_open',
  'registration_closed',
  'live',
  'paused',
  'ended',
  'settled',
  'cancelled',
  'disputed',
]);

export const bidStatusEnum = pgEnum('bid_status', [
  'pending',
  'active',
  'outbid',
  'winning',
  'won',
  'lost',
  'cancelled',
  'invalid',
]);

export const bidderStatusEnum = pgEnum('bidder_status', [
  'pending_verification',
  'approved',
  'rejected',
  'suspended',
  'withdrawn',
]);

// =============================================================================
// AUCTIONS TABLE
// =============================================================================

export const auctions = pgTable(
  'auctions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    auctionNumber: varchar('auction_number', { length: 50 }).notNull().unique(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    type: auctionTypeEnum('type').default('ascending').notNull(),
    status: auctionStatusEnum('status').default('draft').notNull(),
    // Organizer
    organizerId: uuid('organizer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    // Vehicle
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'set null' }),
    // Timing
    registrationOpensAt: timestamp('registration_opens_at', { withTimezone: true }),
    registrationClosesAt: timestamp('registration_closes_at', { withTimezone: true }),
    previewStartAt: timestamp('preview_start_at', { withTimezone: true }),
    previewEndAt: timestamp('preview_end_at', { withTimezone: true }),
    startAt: timestamp('start_at', { withTimezone: true }).notNull(),
    endAt: timestamp('end_at', { withTimezone: true }).notNull(),
    actualEndAt: timestamp('actual_end_at', { withTimezone: true }),
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    startingBid: decimal('starting_bid', { precision: 12, scale: 2 }).notNull(),
    reservePrice: decimal('reserve_price', { precision: 12, scale: 2 }),
    minimumBidIncrement: decimal('minimum_bid_increment', { precision: 10, scale: 2 }).notNull(),
    buyNowPrice: decimal('buy_now_price', { precision: 12, scale: 2 }),
    // Bidder Requirements
    bidderRegistrationRequired: boolean('bidder_registration_required').default(true).notNull(),
    bidDepositRequired: boolean('bid_deposit_required').default(false).notNull(),
    bidDepositAmount: decimal('bid_deposit_amount', { precision: 12, scale: 2 }),
    bidDepositPercentage: decimal('bid_deposit_percentage', { precision: 5, scale: 2 }),
    preQualificationRequired: boolean('pre_qualification_required').default(false).notNull(),
    // Anti-sniping
    antiSnipingEnabled: boolean('anti_sniping_enabled').default(true).notNull(),
    antiSnipingExtensionSeconds: integer('anti_sniping_extension_seconds').default(300).notNull(),
    maxExtensions: integer('max_extensions').default(3).notNull(),
    // Results
    winningBidId: uuid('winning_bid_id'),
    winningBidderId: uuid('winning_bidder_id').references(() => users.id),
    winningAmount: decimal('winning_amount', { precision: 12, scale: 2 }),
    totalBids: integer('total_bids').default(0).notNull(),
    uniqueBidders: integer('unique_bidders').default(0).notNull(),
    // Fees
    buyerPremiumPercentage: decimal('buyer_premium_percentage', { precision: 5, scale: 2 }).default('0'),
    sellerCommissionPercentage: decimal('seller_commission_percentage', { precision: 5, scale: 2 }).default('0'),
    buyerPremiumAmount: decimal('buyer_premium_amount', { precision: 12, scale: 2 }).default('0'),
    sellerCommissionAmount: decimal('seller_commission_amount', { precision: 12, scale: 2 }).default('0'),
    // Settlement
    settlementStatus: varchar('settlement_status', { length: 50 }).default('pending').notNull(),
    settlementCompletedAt: timestamp('settlement_completed_at', { withTimezone: true }),
    // Cancellation
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    auctionNumberIdx: uniqueIndex('auctions_auction_number_idx').on(table.auctionNumber),
    organizerIdIdx: index('auctions_organizer_id_idx').on(table.organizerId),
    vehicleIdIdx: index('auctions_vehicle_id_idx').on(table.vehicleId),
    listingIdIdx: index('auctions_listing_id_idx').on(table.listingId),
    typeIdx: index('auctions_type_idx').on(table.type),
    statusIdx: index('auctions_status_idx').on(table.status),
    startAtIdx: index('auctions_start_at_idx').on(table.startAt),
    endAtIdx: index('auctions_end_at_idx').on(table.endAt),
    winningBidderIdIdx: index('auctions_winning_bidder_id_idx').on(table.winningBidderId),
    deletedAtIdx: index('auctions_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// AUCTION REGISTRATIONS TABLE
// =============================================================================

export const auctionRegistrations = pgTable(
  'auction_registrations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    auctionId: uuid('auction_id')
      .notNull()
      .references(() => auctions.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    status: bidderStatusEnum('status').default('pending_verification').notNull(),
    // Verification
    identityVerified: boolean('identity_verified').default(false).notNull(),
    identityVerifiedAt: timestamp('identity_verified_at', { withTimezone: true }),
    paymentMethodVerified: boolean('payment_method_verified').default(false).notNull(),
    paymentMethodVerifiedAt: timestamp('payment_method_verified_at', { withTimezone: true }),
    // Deposit
    depositAmount: decimal('deposit_amount', { precision: 12, scale: 2 }).default('0'),
    depositPaid: boolean('deposit_paid').default(false).notNull(),
    depositPaidAt: timestamp('deposit_paid_at', { withTimezone: true }),
    depositRefunded: boolean('deposit_refunded').default(false).notNull(),
    depositRefundedAt: timestamp('deposit_refunded_at', { withTimezone: true }),
    depositRefundAmount: decimal('deposit_refund_amount', { precision: 12, scale: 2 }).default('0'),
    // Limits
    maxBidAmount: decimal('max_bid_amount', { precision: 12, scale: 2 }),
    biddingLimitApprovedAt: timestamp('bidding_limit_approved_at', { withTimezone: true }),
    biddingLimitApprovedBy: uuid('bidding_limit_approved_by').references(() => users.id),
    // Participation
    hasPlacedBid: boolean('has_placed_bid').default(false).notNull(),
    totalBidsPlaced: integer('total_bids_placed').default(0).notNull(),
    highestBidAmount: decimal('highest_bid_amount', { precision: 12, scale: 2 }).default('0'),
    // Approval
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    approvedBy: uuid('approved_by').references(() => users.id),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    rejectedBy: uuid('rejected_by').references(() => users.id),
    rejectionReason: text('rejection_reason'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    auctionIdIdx: index('auction_registrations_auction_id_idx').on(table.auctionId),
    userIdIdx: index('auction_registrations_user_id_idx').on(table.userId),
    statusIdx: index('auction_registrations_status_idx').on(table.status),
    auctionUserUnique: uniqueIndex('auction_registrations_auction_user_unique').on(
      table.auctionId,
      table.userId
    ),
  })
);

// =============================================================================
// BIDS TABLE
// =============================================================================

export const bids = pgTable(
  'bids',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    auctionId: uuid('auction_id')
      .notNull()
      .references(() => auctions.id, { onDelete: 'cascade' }),
    registrationId: uuid('registration_id')
      .notNull()
      .references(() => auctionRegistrations.id, { onDelete: 'cascade' }),
    bidderId: uuid('bidder_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    status: bidStatusEnum('status').default('pending').notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    // Proxy/Max bid (for proxy bidding)
    isProxyBid: boolean('is_proxy_bid').default(false).notNull(),
    maxAmount: decimal('max_amount', { precision: 12, scale: 2 }),
    // Timing
    placedAt: timestamp('placed_at', { withTimezone: true }).defaultNow().notNull(),
    acknowledgedAt: timestamp('acknowledged_at', { withTimezone: true }),
    // Sequence
    sequenceNumber: integer('sequence_number').notNull(),
    isWinning: boolean('is_winning').default(false).notNull(),
    // Validation
    isValid: boolean('is_valid').default(true).notNull(),
    invalidationReason: text('invalidation_reason'),
    // Idempotency
    idempotencyKey: varchar('idempotency_key', { length: 100 }).unique(),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    auctionIdIdx: index('bids_auction_id_idx').on(table.auctionId),
    registrationIdIdx: index('bids_registration_id_idx').on(table.registrationId),
    bidderIdIdx: index('bids_bidder_id_idx').on(table.bidderId),
    statusIdx: index('bids_status_idx').on(table.status),
    placedAtIdx: index('bids_placed_at_idx').on(table.placedAt),
    amountIdx: index('bids_amount_idx').on(table.amount),
    isWinningIdx: index('bids_is_winning_idx').on(table.isWinning),
    sequenceNumberIdx: index('bids_sequence_number_idx').on(table.sequenceNumber),
    idempotencyKeyIdx: uniqueIndex('bids_idempotency_key_idx').on(table.idempotencyKey),
    auctionSequenceUnique: uniqueIndex('bids_auction_sequence_unique').on(
      table.auctionId,
      table.sequenceNumber
    ),
  })
);

// =============================================================================
// BID EVENTS TABLE (Immutable audit log)
// =============================================================================

export const bidEventTypeEnum = pgEnum('bid_event_type', [
  'bid_placed',
  'bid_acknowledged',
  'bid_outbid',
  'bid_winning',
  'bid_lost',
  'bid_cancelled',
  'bid_invalidated',
  'proxy_bid_created',
  'proxy_bid_executed',
  'anti_sniping_triggered',
  'auction_extended',
  'auction_ended',
  'winner_determined',
  'settlement_started',
  'settlement_completed',
]);

export const bidEvents = pgTable(
  'bid_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    auctionId: uuid('auction_id')
      .notNull()
      .references(() => auctions.id, { onDelete: 'cascade' }),
    bidId: uuid('bid_id').references(() => bids.id, { onDelete: 'set null' }),
    registrationId: uuid('registration_id').references(() => auctionRegistrations.id),
    bidderId: uuid('bidder_id').references(() => users.id),
    eventType: bidEventTypeEnum('event_type').notNull(),
    description: text('description'),
    // State snapshot
    previousState: jsonb('previous_state').$type<Record<string, unknown>>(),
    newState: jsonb('new_state').$type<Record<string, unknown>>(),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    auctionIdIdx: index('bid_events_auction_id_idx').on(table.auctionId),
    bidIdIdx: index('bid_events_bid_id_idx').on(table.bidId),
    registrationIdIdx: index('bid_events_registration_id_idx').on(table.registrationId),
    bidderIdIdx: index('bid_events_bidder_id_idx').on(table.bidderId),
    eventTypeIdx: index('bid_events_event_type_idx').on(table.eventType),
    createdAtIdx: index('bid_events_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// AUCTION WATCHERS TABLE
// =============================================================================

export const auctionWatchers = pgTable(
  'auction_watchers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    auctionId: uuid('auction_id')
      .notNull()
      .references(() => auctions.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    notifyOnBid: boolean('notify_on_bid').default(true).notNull(),
    notifyOnOutbid: boolean('notify_on_outbid').default(true).notNull(),
    notifyOnEnding: boolean('notify_on_ending').default(true).notNull(),
    notifyOnEnded: boolean('notify_on_ended').default(true).notNull(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    auctionIdIdx: index('auction_watchers_auction_id_idx').on(table.auctionId),
    userIdIdx: index('auction_watchers_user_id_idx').on(table.userId),
    auctionUserUnique: uniqueIndex('auction_watchers_auction_user_unique').on(
      table.auctionId,
      table.userId
    ),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const auctionsRelations = relations(auctions, ({ one, many }) => ({
  organizer: one(users, {
    fields: [auctions.organizerId],
    references: [users.id],
  }),
  vehicle: one(vehicles, {
    fields: [auctions.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [auctions.listingId],
    references: [listings.id],
  }),
  winningBidder: one(users, {
    fields: [auctions.winningBidderId],
    references: [users.id],
  }),
  registrations: many(auctionRegistrations),
  bids: many(bids),
  events: many(bidEvents),
  watchers: many(auctionWatchers),
}));

export const auctionRegistrationsRelations = relations(auctionRegistrations, ({ one, many }) => ({
  auction: one(auctions, {
    fields: [auctionRegistrations.auctionId],
    references: [auctions.id],
  }),
  user: one(users, {
    fields: [auctionRegistrations.userId],
    references: [users.id],
  }),
  approver: one(users, {
    fields: [auctionRegistrations.approvedBy],
    references: [users.id],
  }),
  rejecter: one(users, {
    fields: [auctionRegistrations.rejectedBy],
    references: [users.id],
  }),
  biddingLimitApprover: one(users, {
    fields: [auctionRegistrations.biddingLimitApprovedBy],
    references: [users.id],
  }),
  bids: many(bids),
}));

export const bidsRelations = relations(bids, ({ one, many }) => ({
  auction: one(auctions, {
    fields: [bids.auctionId],
    references: [auctions.id],
  }),
  registration: one(auctionRegistrations, {
    fields: [bids.registrationId],
    references: [auctionRegistrations.id],
  }),
  bidder: one(users, {
    fields: [bids.bidderId],
    references: [users.id],
  }),
  events: many(bidEvents),
}));

export const bidEventsRelations = relations(bidEvents, ({ one }) => ({
  auction: one(auctions, {
    fields: [bidEvents.auctionId],
    references: [auctions.id],
  }),
  bid: one(bids, {
    fields: [bidEvents.bidId],
    references: [bids.id],
  }),
  registration: one(auctionRegistrations, {
    fields: [bidEvents.registrationId],
    references: [auctionRegistrations.id],
  }),
  bidder: one(users, {
    fields: [bidEvents.bidderId],
    references: [users.id],
  }),
}));

export const auctionWatchersRelations = relations(auctionWatchers, ({ one }) => ({
  auction: one(auctions, {
    fields: [auctionWatchers.auctionId],
    references: [auctions.id],
  }),
  user: one(users, {
    fields: [auctionWatchers.userId],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertAuctionSchema = createInsertSchema(auctions);
export const selectAuctionSchema = createSelectSchema(auctions);
export type Auction = z.infer<typeof selectAuctionSchema>;
export type NewAuction = z.infer<typeof insertAuctionSchema>;

export const insertAuctionRegistrationSchema = createInsertSchema(auctionRegistrations);
export const selectAuctionRegistrationSchema = createSelectSchema(auctionRegistrations);
export type AuctionRegistration = z.infer<typeof selectAuctionRegistrationSchema>;
export type NewAuctionRegistration = z.infer<typeof insertAuctionRegistrationSchema>;

export const insertBidSchema = createInsertSchema(bids);
export const selectBidSchema = createSelectSchema(bids);
export type Bid = z.infer<typeof selectBidSchema>;
export type NewBid = z.infer<typeof insertBidSchema>;

export const insertBidEventSchema = createInsertSchema(bidEvents);
export const selectBidEventSchema = createSelectSchema(bidEvents);
export type BidEvent = z.infer<typeof selectBidEventSchema>;
export type NewBidEvent = z.infer<typeof insertBidEventSchema>;

export const insertAuctionWatcherSchema = createInsertSchema(auctionWatchers);
export const selectAuctionWatcherSchema = createSelectSchema(auctionWatchers);
export type AuctionWatcher = z.infer<typeof selectAuctionWatcherSchema>;
export type NewAuctionWatcher = z.infer<typeof insertAuctionWatcherSchema>;