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
// LEASING ENUMS
// =============================================================================

export const leaseTypeEnum = pgEnum('lease_type', [
  'personal',
  'business',
  'operating',
  'finance',
  'subscription',
  'fleet',
  'commercial',
  'lease_to_own',
]);

export const leaseStatusEnum = pgEnum('lease_status', [
  'draft',
  'pending_approval',
  'approved',
  'active',
  'early_termination',
  'completed',
  'cancelled',
  'defaulted',
  'transferred',
]);

export const leaseTermUnitEnum = pgEnum('lease_term_unit', [
  'month',
  'year',
]);

export const paymentFrequencyEnum = pgEnum('payment_frequency', [
  'monthly',
  'quarterly',
  'semi_annually',
  'annually',
]);

// =============================================================================
// LEASE PRODUCTS TABLE (Dealer/Leasing company offerings)
// =============================================================================

export const leaseProducts = pgTable(
  'lease_products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dealerId: uuid('dealer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 200 }).notNull(),
    description: text('description'),
    type: leaseTypeEnum('type').notNull(),
    // Vehicle eligibility
    eligibleCategories: varchar('eligible_categories', { length: 50 }).array().default([]),
    eligibleBrands: uuid('eligible_brands').array().default([]),
    minVehicleValue: decimal('min_vehicle_value', { precision: 12, scale: 2 }),
    maxVehicleValue: decimal('max_vehicle_value', { precision: 12, scale: 2 }),
    maxVehicleAge: integer('max_vehicle_age'), // years
    // Terms
    minTermMonths: integer('min_term_months').default(12).notNull(),
    maxTermMonths: integer('max_term_months').default(60).notNull(),
    minMileagePerYear: integer('min_mileage_per_year').default(10000).notNull(),
    maxMileagePerYear: integer('max_mileage_per_year').default(30000).notNull(),
    // Rates
    baseRate: decimal('base_rate', { precision: 5, scale: 2 }).notNull(), // annual percentage
    rateType: varchar('rate_type', { length: 20 }).default('fixed').notNull(), // fixed, variable
    moneyFactor: decimal('money_factor', { precision: 10, scale: 6 }),
    // Fees
    acquisitionFee: decimal('acquisition_fee', { precision: 10, scale: 2 }).default('0'),
    dispositionFee: decimal('disposition_fee', { precision: 10, scale: 2 }).default('0'),
    earlyTerminationFee: decimal('early_termination_fee', { precision: 10, scale: 2 }),
    // Residual
    residualValueMethod: varchar('residual_value_method', { length: 50 }).default('percentage').notNull(),
    residualPercentageMin: decimal('residual_percentage_min', { precision: 5, scale: 2 }),
    residualPercentageMax: decimal('residual_percentage_max', { precision: 5, scale: 2 }),
    // Requirements
    minCreditScore: integer('min_credit_score'),
    maxDebtToIncome: decimal('max_debt_to_income', { precision: 5, scale: 2 }),
    requiresDownPayment: boolean('requires_down_payment').default(true).notNull(),
    minDownPaymentPercentage: decimal('min_down_payment_percentage', { precision: 5, scale: 2 }).default('0'),
    maxDownPaymentPercentage: decimal('max_down_payment_percentage', { precision: 5, scale: 2 }).default('30'),
    // Insurance
    requiresGapInsurance: boolean('requires_gap_insurance').default(true).notNull(),
    requiresFullCoverage: boolean('requires_full_coverage').default(true).notNull(),
    // Status
    isActive: boolean('is_active').default(true).notNull(),
    availableRegions: varchar('available_regions', { length: 2 }).array().default([]),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    dealerIdIdx: index('lease_products_dealer_id_idx').on(table.dealerId),
    typeIdx: index('lease_products_type_idx').on(table.type),
    isActiveIdx: index('lease_products_is_active_idx').on(table.isActive),
    deletedAtIdx: index('lease_products_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// LEASE CONTRACTS TABLE
// =============================================================================

export const leaseContracts = pgTable(
  'lease_contracts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    contractNumber: varchar('contract_number', { length: 50 }).notNull().unique(),
    leaseProductId: uuid('lease_product_id')
      .references(() => leaseProducts.id, { onDelete: 'set null' }),
    // Parties
    lesseeId: uuid('lessee_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    lessorId: uuid('lessor_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    dealerId: uuid('dealer_id')
      .references(() => users.id, { onDelete: 'set null' }),
    // Vehicle
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'set null' }),
    // Status
    status: leaseStatusEnum('status').default('draft').notNull(),
    type: leaseTypeEnum('type').notNull(),
    // Term
    termMonths: integer('term_months').notNull(),
    termUnit: leaseTermUnitEnum('term_unit').default('month').notNull(),
    startDate: timestamp('start_date', { withTimezone: true }).notNull(),
    endDate: timestamp('end_date', { withTimezone: true }).notNull(),
    // Mileage
    annualMileageAllowance: integer('annual_mileage_allowance').notNull(),
    totalMileageAllowance: integer('total_mileage_allowance').notNull(),
    excessMileageCharge: decimal('excess_mileage_charge', { precision: 8, scale: 2 }).notNull(),
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    vehicleValue: decimal('vehicle_value', { precision: 12, scale: 2 }).notNull(),
    downPayment: decimal('down_payment', { precision: 12, scale: 2 }).default('0'),
    downPaymentPercentage: decimal('down_payment_percentage', { precision: 5, scale: 2 }).default('0'),
    capitalizedCost: decimal('capitalized_cost', { precision: 12, scale: 2 }).notNull(),
    residualValue: decimal('residual_value', { precision: 12, scale: 2 }).notNull(),
    residualPercentage: decimal('residual_percentage', { precision: 5, scale: 2 }).notNull(),
    depreciationAmount: decimal('depreciation_amount', { precision: 12, scale: 2 }).notNull(),
    rentCharge: decimal('rent_charge', { precision: 12, scale: 2 }).notNull(),
    // Rates
    apr: decimal('apr', { precision: 5, scale: 2 }),
    moneyFactor: decimal('money_factor', { precision: 10, scale: 6 }),
    // Payments
    paymentFrequency: paymentFrequencyEnum('payment_frequency').default('monthly').notNull(),
    baseMonthlyPayment: decimal('base_monthly_payment', { precision: 12, scale: 2 }).notNull(),
    taxMonthlyPayment: decimal('tax_monthly_payment', { precision: 10, scale: 2 }).default('0'),
    totalMonthlyPayment: decimal('total_monthly_payment', { precision: 12, scale: 2 }).notNull(),
    totalPayments: integer('total_payments').notNull(),
    totalOfPayments: decimal('total_of_payments', { precision: 12, scale: 2 }).notNull(),
    // Fees
    acquisitionFee: decimal('acquisition_fee', { precision: 10, scale: 2 }).default('0'),
    dispositionFee: decimal('disposition_fee', { precision: 10, scale: 2 }).default('0'),
    documentationFee: decimal('documentation_fee', { precision: 10, scale: 2 }).default('0'),
    // Insurance
    gapInsuranceIncluded: boolean('gap_insurance_included').default(false).notNull(),
    gapInsuranceCost: decimal('gap_insurance_cost', { precision: 10, scale: 2 }).default('0'),
    insuranceProvider: varchar('insurance_provider', { length: 100 }),
    insurancePolicyNumber: varchar('insurance_policy_number', { length: 100 }),
    // Early termination
    earlyTerminationFee: decimal('early_termination_fee', { precision: 12, scale: 2 }),
    earlyTerminationFormula: text('early_termination_formula'),
    // Purchase option
    hasPurchaseOption: boolean('has_purchase_option').default(false).notNull(),
    purchaseOptionPrice: decimal('purchase_option_price', { precision: 12, scale: 2 }),
    purchaseOptionType: varchar('purchase_option_type', { length: 50 }), // fixed, fair_market_value
    // Dates
    firstPaymentDate: timestamp('first_payment_date', { withTimezone: true }),
    lastPaymentDate: timestamp('last_payment_date', { withTimezone: true }),
    signedAt: timestamp('signed_at', { withTimezone: true }),
    activatedAt: timestamp('activated_at', { withTimezone: true }),
    terminatedAt: timestamp('terminated_at', { withTimezone: true }),
    terminationReason: text('termination_reason'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    contractNumberIdx: uniqueIndex('lease_contracts_contract_number_idx').on(table.contractNumber),
    lesseeIdIdx: index('lease_contracts_lessee_id_idx').on(table.lesseeId),
    lessorIdIdx: index('lease_contracts_lessor_id_idx').on(table.lessorId),
    dealerIdIdx: index('lease_contracts_dealer_id_idx').on(table.dealerId),
    vehicleIdIdx: index('lease_contracts_vehicle_id_idx').on(table.vehicleId),
    statusIdx: index('lease_contracts_status_idx').on(table.status),
    typeIdx: index('lease_contracts_type_idx').on(table.type),
    startDateIdx: index('lease_contracts_start_date_idx').on(table.startDate),
    endDateIdx: index('lease_contracts_end_date_idx').on(table.endDate),
    deletedAtIdx: index('lease_contracts_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// LEASE PAYMENT SCHEDULE TABLE
// =============================================================================

export const leasePaymentStatusEnum = pgEnum('lease_payment_status', [
  'scheduled',
  'due',
  'paid',
  'partial',
  'late',
  'missed',
  'waived',
  'refunded',
]);

export const leasePayments = pgTable(
  'lease_payments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    contractId: uuid('contract_id')
      .notNull()
      .references(() => leaseContracts.id, { onDelete: 'cascade' }),
    paymentNumber: integer('payment_number').notNull(),
    dueDate: timestamp('due_date', { withTimezone: true }).notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    status: leasePaymentStatusEnum('status').default('scheduled').notNull(),
    paidDate: timestamp('paid_date', { withTimezone: true }),
    paidAmount: decimal('paid_amount', { precision: 12, scale: 2 }).default('0'),
    lateFee: decimal('late_fee', { precision: 10, scale: 2 }).default('0'),
    interestPortion: decimal('interest_portion', { precision: 12, scale: 2 }).default('0'),
    principalPortion: decimal('principal_portion', { precision: 12, scale: 2 }).default('0'),
    remainingBalance: decimal('remaining_balance', { precision: 12, scale: 2 }),
    paymentReference: varchar('payment_reference', { length: 255 }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    contractIdIdx: index('lease_payments_contract_id_idx').on(table.contractId),
    dueDateIdx: index('lease_payments_due_date_idx').on(table.dueDate),
    statusIdx: index('lease_payments_status_idx').on(table.status),
    paymentNumberIdx: index('lease_payments_payment_number_idx').on(table.paymentNumber),
    contractPaymentUnique: uniqueIndex('lease_payments_contract_payment_unique').on(
      table.contractId,
      table.paymentNumber
    ),
  })
);

// =============================================================================
// TRADE-IN ENUMS
// =============================================================================

export const tradeInStatusEnum = pgEnum('trade_in_status', [
  'requested',
  'valuation_pending',
  'valuation_complete',
  'offer_made',
  'offer_accepted',
  'offer_rejected',
  'counter_offer',
  'inspection_scheduled',
  'inspection_complete',
  'agreed',
  'completed',
  'cancelled',
  'expired',
]);

export const tradeInTypeEnum = pgEnum('trade_in_type', [
  'vehicle_for_vehicle',
  'vehicle_for_credit',
  'vehicle_for_cash',
  'multiple_for_one',
  'one_for_multiple',
]);

// =============================================================================
// TRADE-IN REQUESTS TABLE
// =============================================================================

export const tradeInRequests = pgTable(
  'trade_in_requests',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    requestNumber: varchar('request_number', { length: 50 }).notNull().unique(),
    // Customer
    customerId: uuid('customer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dealerId: uuid('dealer_id')
      .references(() => users.id, { onDelete: 'set null' }),
    // Desired vehicle (optional)
    desiredVehicleId: uuid('desired_vehicle_id').references(() => vehicles.id),
    desiredListingId: uuid('desired_listing_id').references(() => listings.id),
    // Trade-in type
    type: tradeInTypeEnum('type').default('vehicle_for_credit').notNull(),
    status: tradeInStatusEnum('status').default('requested').notNull(),
    // Customer's vehicle(s)
    tradeInVehicles: jsonb('trade_in_vehicles').$type<Array<{
      vin: string;
      make: string;
      model: string;
      year: number;
      trim: string;
      mileage: number;
      condition: string;
      ownershipType: string;
      loanBalance: number;
      loanPayoff: number;
      photos: string[];
      documents: string[];
  }>>().notNull(),
  // Valuation
  initialValuation: decimal('initial_valuation', { precision: 12, scale: 2 }),
  initialValuationDate: timestamp('initial_valuation_date', { withTimezone: true }),
  initialValuationMethod: varchar('initial_valuation_method', { length: 50 }),
  // Inspection
  inspectionScheduledAt: timestamp('inspection_scheduled_at', { withTimezone: true }),
  inspectionCompletedAt: timestamp('inspection_completed_at', { withTimezone: true }),
  inspectorId: uuid('inspector_id').references(() => users.id),
  inspectionReportId: uuid('inspection_report_id'),
  // Final valuation
  finalValuation: decimal('final_valuation', { precision: 12, scale: 2 }),
  finalValuationDate: timestamp('final_valuation_date', { withTimezone: true }),
  finalValuationBreakdown: jsonb('final_valuation_breakdown').$type<Record<string, unknown>>(),
  // Offers
  dealerOffer: decimal('dealer_offer', { precision: 12, scale: 2 }),
  dealerOfferDate: timestamp('dealer_offer_date', { withTimezone: true }),
  dealerOfferExpiresAt: timestamp('dealer_offer_expires_at', { withTimezone: true }),
  customerCounterOffer: decimal('customer_counter_offer', { precision: 12, scale: 2 }),
  customerCounterOfferDate: timestamp('customer_counter_offer_date', { withTimezone: true }),
  agreedValue: decimal('agreed_value', { precision: 12, scale: 2 }),
  agreedAt: timestamp('agreed_at', { withTimezone: true }),
  // Settlement
  settlementType: varchar('settlement_type', { length: 50 }), // credit, cash, difference
  differenceAmount: decimal('difference_amount', { precision: 12, scale: 2 }),
  differenceCurrency: varchar('difference_currency', { length: 3 }).default('USD'),
  // Metadata
  metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    requestNumberIdx: uniqueIndex('trade_in_requests_request_number_idx').on(table.requestNumber),
    customerIdIdx: index('trade_in_requests_customer_id_idx').on(table.customerId),
    dealerIdIdx: index('trade_in_requests_dealer_id_idx').on(table.dealerId),
    desiredVehicleIdIdx: index('trade_in_requests_desired_vehicle_id_idx').on(table.desiredVehicleId),
    statusIdx: index('trade_in_requests_status_idx').on(table.status),
    typeIdx: index('trade_in_requests_type_idx').on(table.type),
    deletedAtIdx: index('trade_in_requests_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// TRADE-IN OFFERS TABLE
// =============================================================================

export const tradeInOfferStatusEnum = pgEnum('trade_in_offer_status', [
  'pending',
  'accepted',
  'rejected',
  'countered',
  'expired',
  'withdrawn',
]);

export const tradeInOffers = pgTable(
  'trade_in_offers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    tradeInRequestId: uuid('trade_in_request_id')
      .notNull()
      .references(() => tradeInRequests.id, { onDelete: 'cascade' }),
    offeredBy: uuid('offered_by')
      .notNull()
      .references(() => users.id),
    status: tradeInOfferStatusEnum('status').default('pending').notNull(),
    offerValue: decimal('offer_value', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    offerBreakdown: jsonb('offer_breakdown').$type<Record<string, unknown>>(),
    validUntil: timestamp('valid_until', { withTimezone: true }).notNull(),
    respondedAt: timestamp('responded_at', { withTimezone: true }),
    respondedBy: uuid('responded_by').references(() => users.id),
    counterOfferId: uuid('counter_offer_id'),
    parentOfferId: uuid('parent_offer_id'),
    notes: text('notes'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    tradeInRequestIdIdx: index('trade_in_offers_trade_in_request_id_idx').on(table.tradeInRequestId),
    offeredByIdx: index('trade_in_offers_offered_by_idx').on(table.offeredBy),
    statusIdx: index('trade_in_offers_status_idx').on(table.status),
    validUntilIdx: index('trade_in_offers_valid_until_idx').on(table.validUntil),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const leaseProductsRelations = relations(leaseProducts, ({ one, many }) => ({
  dealer: one(users, {
    fields: [leaseProducts.dealerId],
    references: [users.id],
  }),
  contracts: many(leaseContracts),
}));

export const leaseContractsRelations = relations(leaseContracts, ({ one, many }) => ({
  leaseProduct: one(leaseProducts, {
    fields: [leaseContracts.leaseProductId],
    references: [leaseProducts.id],
  }),
  lessee: one(users, {
    fields: [leaseContracts.lesseeId],
    references: [users.id],
    relationName: 'lesseeContracts',
  }),
  lessor: one(users, {
    fields: [leaseContracts.lessorId],
    references: [users.id],
    relationName: 'lessorContracts',
  }),
  dealer: one(users, {
    fields: [leaseContracts.dealerId],
    references: [users.id],
  }),
  vehicle: one(vehicles, {
    fields: [leaseContracts.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [leaseContracts.listingId],
    references: [listings.id],
  }),
  payments: many(leasePayments),
}));

export const leasePaymentsRelations = relations(leasePayments, ({ one }) => ({
  contract: one(leaseContracts, {
    fields: [leasePayments.contractId],
    references: [leaseContracts.id],
  }),
}));

export const tradeInRequestsRelations = relations(tradeInRequests, ({ one, many }) => ({
  customer: one(users, {
    fields: [tradeInRequests.customerId],
    references: [users.id],
  }),
  dealer: one(users, {
    fields: [tradeInRequests.dealerId],
    references: [users.id],
  }),
  desiredVehicle: one(vehicles, {
    fields: [tradeInRequests.desiredVehicleId],
    references: [vehicles.id],
  }),
  desiredListing: one(listings, {
    fields: [tradeInRequests.desiredListingId],
    references: [listings.id],
  }),
  inspector: one(users, {
    fields: [tradeInRequests.inspectorId],
    references: [users.id],
  }),
  offers: many(tradeInOffers),
}));

export const tradeInOffersRelations = relations(tradeInOffers, ({ one }) => ({
  tradeInRequest: one(tradeInRequests, {
    fields: [tradeInOffers.tradeInRequestId],
    references: [tradeInRequests.id],
  }),
  offeredBy: one(users, {
    fields: [tradeInOffers.offeredBy],
    references: [users.id],
  }),
  respondedBy: one(users, {
    fields: [tradeInOffers.respondedBy],
    references: [users.id],
  }),
  counterOffer: one(tradeInOffers, {
    fields: [tradeInOffers.counterOfferId],
    references: [tradeInOffers.id],
    relationName: 'counterOffers',
  }),
  parentOffer: one(tradeInOffers, {
    fields: [tradeInOffers.parentOfferId],
    references: [tradeInOffers.id],
    relationName: 'counterOffers',
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertLeaseProductSchema = createInsertSchema(leaseProducts);
export const selectLeaseProductSchema = createSelectSchema(leaseProducts);
export type LeaseProduct = z.infer<typeof selectLeaseProductSchema>;
export type NewLeaseProduct = z.infer<typeof insertLeaseProductSchema>;

export const insertLeaseContractSchema = createInsertSchema(leaseContracts);
export const selectLeaseContractSchema = createSelectSchema(leaseContracts);
export type LeaseContract = z.infer<typeof selectLeaseContractSchema>;
export type NewLeaseContract = z.infer<typeof insertLeaseContractSchema>;

export const insertLeasePaymentSchema = createInsertSchema(leasePayments);
export const selectLeasePaymentSchema = createSelectSchema(leasePayments);
export type LeasePayment = z.infer<typeof selectLeasePaymentSchema>;
export type NewLeasePayment = z.infer<typeof insertLeasePaymentSchema>;

export const insertTradeInRequestSchema = createInsertSchema(tradeInRequests);
export const selectTradeInRequestSchema = createSelectSchema(tradeInRequests);
export type TradeInRequest = z.infer<typeof selectTradeInRequestSchema>;
export type NewTradeInRequest = z.infer<typeof insertTradeInRequestSchema>;

export const insertTradeInOfferSchema = createInsertSchema(tradeInOffers);
export const selectTradeInOfferSchema = createSelectSchema(tradeInOffers);
export type TradeInOffer = z.infer<typeof selectTradeInOfferSchema>;
export type NewTradeInOffer = z.infer<typeof insertTradeInOfferSchema>;