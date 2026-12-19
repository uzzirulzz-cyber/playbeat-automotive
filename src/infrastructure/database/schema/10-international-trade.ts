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
import { orders } from './06-commerce-sales';

// =============================================================================
// ENUMS
// =============================================================================

export const shipmentStatusEnum = pgEnum('shipment_status', [
  'draft',
  'quote_requested',
  'quote_received',
  'booked',
  'documents_preparing',
  'documents_ready',
  'pickup_scheduled',
  'picked_up',
  'in_transit',
  'customs_clearance',
  'delivered',
  'completed',
  'cancelled',
  'delayed',
  'lost',
  'damaged',
]);

export const shipmentModeEnum = pgEnum('shipment_mode', [
  'ro_ro', // Roll-on/Roll-off
  'container',
  'air_freight',
  'land_transport',
  'combined',
]);

export const incotermEnum = pgEnum('incoterm', [
  'EXW', // Ex Works
  'FCA', // Free Carrier
  'FAS', // Free Alongside Ship
  'FOB', // Free On Board
  'CFR', // Cost and Freight
  'CIF', // Cost Insurance and Freight
  'CPT', // Carriage Paid To
  'CIP', // Carriage and Insurance Paid To
  'DAP', // Delivered at Place
  'DPU', // Delivered at Place Unloaded
  'DDP', // Delivered Duty Paid
]);

export const customsStatusEnum = pgEnum('customs_status', [
  'not_started',
  'documents_preparing',
  'submitted',
  'under_review',
  'inspection_required',
  'inspection_scheduled',
  'inspection_completed',
  'duty_assessed',
  'duty_paid',
  'cleared',
  'rejected',
  'held',
  'abandoned',
]);

export const documentTypeEnum = pgEnum('document_type', [
  'bill_of_lading',
  'commercial_invoice',
  'packing_list',
  'certificate_of_origin',
  'export_declaration',
  'import_declaration',
  'insurance_certificate',
  'inspection_certificate',
  'emissions_certificate',
  'safety_certificate',
  'registration_certificate',
  'title',
  'power_of_attorney',
  'customs_bond',
  'import_permit',
  'export_license',
  'hazardous_materials_declaration',
  'other',
]);

// =============================================================================
// SHIPPING ORDERS TABLE
// =============================================================================

export const shippingOrders = pgTable(
  'shipping_orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
    // Related order
    orderId: uuid('order_id')
      .references(() => orders.id, { onDelete: 'set null' }),
    // Vehicle
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'set null' }),
    // Parties
    shipperId: uuid('shipper_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    consigneeId: uuid('consignee_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    notifyPartyId: uuid('notify_party_id').references(() => users.id),
    // Freight Forwarder
    forwarderId: uuid('forwarder_id').references(() => users.id),
    forwarderReference: varchar('forwarder_reference', { length: 100 }),
    // Status
    status: shipmentStatusEnum('status').default('draft').notNull(),
    mode: shipmentModeEnum('mode').notNull(),
    incoterm: incotermEnum('incoterm').default('FOB').notNull(),
    // Locations
    originPort: varchar('origin_port', { length: 100 }).notNull(),
    originCountry: varchar('origin_country', { length: 2 }).notNull(),
    originAddress: text('origin_address'),
    destinationPort: varchar('destination_port', { length: 100 }).notNull(),
    destinationCountry: varchar('destination_country', { length: 2 }).notNull(),
    destinationAddress: text('destination_address'),
    // Vessel/Flight
    vesselName: varchar('vessel_name', { length: 100 }),
    voyageNumber: varchar('voyage_number', { length: 50 }),
    flightNumber: varchar('flight_number', { length: 50 }),
    containerNumber: varchar('container_number', { length: 50 }),
    sealNumber: varchar('seal_number', { length: 50 }),
    // Dates
    estimatedPickupAt: timestamp('estimated_pickup_at', { withTimezone: true }),
    actualPickupAt: timestamp('actual_pickup_at', { withTimezone: true }),
    estimatedDepartureAt: timestamp('estimated_departure_at', { withTimezone: true }),
    actualDepartureAt: timestamp('actual_departure_at', { withTimezone: true }),
    estimatedArrivalAt: timestamp('estimated_arrival_at', { withTimezone: true }),
    actualArrivalAt: timestamp('actual_arrival_at', { withTimezone: true }),
    estimatedDeliveryAt: timestamp('estimated_delivery_at', { withTimezone: true }),
    actualDeliveryAt: timestamp('actual_delivery_at', { withTimezone: true }),
    // Dimensions & Weight
    length: decimal('length', { precision: 8, scale: 2 }), // cm
    width: decimal('width', { precision: 8, scale: 2 }), // cm
    height: decimal('height', { precision: 8, scale: 2 }), // cm
    weight: decimal('weight', { precision: 10, scale: 2 }), // kg
    volume: decimal('volume', { precision: 10, scale: 2 }), // cbm
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    freightCost: decimal('freight_cost', { precision: 12, scale: 2 }),
    insuranceCost: decimal('insurance_cost', { precision: 12, scale: 2 }),
    handlingCost: decimal('handling_cost', { precision: 12, scale: 2 }),
    documentationCost: decimal('documentation_cost', { precision: 12, scale: 2 }),
    customsBrokerageCost: decimal('customs_brokerage_cost', { precision: 12, scale: 2 }),
    dutiesTaxesEstimated: decimal('duties_taxes_estimated', { precision: 12, scale: 2 }),
    dutiesTaxesActual: decimal('duties_taxes_actual', { precision: 12, scale: 2 }),
    totalCost: decimal('total_cost', { precision: 12, scale: 2 }),
    amountPaid: decimal('amount_paid', { precision: 12, scale: 2 }).default('0'),
    // Insurance
    insuranceProvider: varchar('insurance_provider', { length: 200 }),
    insurancePolicyNumber: varchar('insurance_policy_number', { length: 100 }),
    insuranceCoverageAmount: decimal('insurance_coverage_amount', { precision: 12, scale: 2 }),
    // Tracking
    trackingNumber: varchar('tracking_number', { length: 100 }),
    trackingUrl: varchar('tracking_url', { length: 500 }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    orderNumberIdx: uniqueIndex('shipping_orders_order_number_idx').on(table.orderNumber),
    orderIdIdx: index('shipping_orders_order_id_idx').on(table.orderId),
    vehicleIdIdx: index('shipping_orders_vehicle_id_idx').on(table.vehicleId),
    shipperIdIdx: index('shipping_orders_shipper_id_idx').on(table.shipperId),
    consigneeIdIdx: index('shipping_orders_consignee_id_idx').on(table.consigneeId),
    forwarderIdIdx: index('shipping_orders_forwarder_id_idx').on(table.forwarderId),
    statusIdx: index('shipping_orders_status_idx').on(table.status),
    modeIdx: index('shipping_orders_mode_idx').on(table.mode),
    originCountryIdx: index('shipping_orders_origin_country_idx').on(table.originCountry),
    destinationCountryIdx: index('shipping_orders_destination_country_idx').on(table.destinationCountry),
    deletedAtIdx: index('shipping_orders_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// SHIPPING QUOTES TABLE
// =============================================================================

export const shippingQuotes = pgTable(
  'shipping_quotes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    shippingOrderId: uuid('shipping_order_id')
      .notNull()
      .references(() => shippingOrders.id, { onDelete: 'cascade' }),
    forwarderId: uuid('forwarder_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    quoteNumber: varchar('quote_number', { length: 100 }).notNull(),
    status: varchar('status', { length: 50 }).default('pending').notNull(), // pending, accepted, rejected, expired
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    freightCost: decimal('freight_cost', { precision: 12, scale: 2 }).notNull(),
    insuranceCost: decimal('insurance_cost', { precision: 12, scale: 2 }).default('0'),
    handlingCost: decimal('handling_cost', { precision: 12, scale: 2 }).default('0'),
    documentationCost: decimal('documentation_cost', { precision: 12, scale: 2 }).default('0'),
    customsBrokerageCost: decimal('customs_brokerage_cost', { precision: 12, scale: 2 }).default('0'),
    dutiesTaxesEstimated: decimal('duties_taxes_estimated', { precision: 12, scale: 2 }).default('0'),
    totalCost: decimal('total_cost', { precision: 12, scale: 2 }).notNull(),
    // Validity
    validUntil: timestamp('valid_until', { withTimezone: true }).notNull(),
    // Terms
    transitTimeDays: integer('transit_time_days'),
    includesInsurance: boolean('includes_insurance').default(false).notNull(),
    includesCustomsClearance: boolean('includes_customs_clearance').default(false).notNull(),
    includesDoorDelivery: boolean('includes_door_delivery').default(false).notNull(),
    terms: text('terms'),
    // Response
    respondedAt: timestamp('responded_at', { withTimezone: true }),
    acceptedAt: timestamp('accepted_at', { withTimezone: true }),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    rejectionReason: text('rejection_reason'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    shippingOrderIdIdx: index('shipping_quotes_shipping_order_id_idx').on(table.shippingOrderId),
    forwarderIdIdx: index('shipping_quotes_forwarder_id_idx').on(table.forwarderId),
    statusIdx: index('shipping_quotes_status_idx').on(table.status),
    quoteNumberIdx: index('shipping_quotes_quote_number_idx').on(table.quoteNumber),
  })
);

// =============================================================================
// SHIPPING DOCUMENTS TABLE
// =============================================================================

export const shippingDocuments = pgTable(
  'shipping_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    shippingOrderId: uuid('shipping_order_id')
      .notNull()
      .references(() => shippingOrders.id, { onDelete: 'cascade' }),
    type: documentTypeEnum('type').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileSize: integer('file_size'),
    mimeType: varchar('mime_type', { length: 100 }),
    checksum: varchar('checksum', { length: 64 }),
    // Issuance
    issuingAuthority: varchar('issuing_authority', { length: 200 }),
    documentNumber: varchar('document_number', { length: 100 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    // Status
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by').references(() => users.id),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    shippingOrderIdIdx: index('shipping_documents_shipping_order_id_idx').on(table.shippingOrderId),
    typeIdx: index('shipping_documents_type_idx').on(table.type),
    documentNumberIdx: index('shipping_documents_document_number_idx').on(table.documentNumber),
  })
);

// =============================================================================
// CUSTOMS CLEARANCE TABLE
// =============================================================================

export const customsClearances = pgTable(
  'customs_clearances',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    shippingOrderId: uuid('shipping_order_id')
      .notNull()
      .references(() => shippingOrders.id, { onDelete: 'cascade' })
      .unique(),
    status: customsStatusEnum('status').default('not_started').notNull(),
    // Broker
    brokerId: uuid('broker_id').references(() => users.id),
    brokerReference: varchar('broker_reference', { length: 100 }),
    // Classification
    hsCode: varchar('hs_code', { length: 20 }),
    hsDescription: text('hs_description'),
    // Valuation
    customsValue: decimal('customs_value', { precision: 12, scale: 2 }),
    customsCurrency: varchar('customs_currency', { length: 3 }).default('USD'),
    // Duties & Taxes
    dutyRate: decimal('duty_rate', { precision: 5, scale: 2 }),
    dutyAmount: decimal('duty_amount', { precision: 12, scale: 2 }).default('0'),
    vatRate: decimal('vat_rate', { precision: 5, scale: 2 }),
    vatAmount: decimal('vat_amount', { precision: 12, scale: 2 }).default('0'),
    exciseRate: decimal('excise_rate', { precision: 5, scale: 2 }),
    exciseAmount: decimal('excise_amount', { precision: 12, scale: 2 }).default('0'),
    otherTaxes: jsonb('other_taxes').$type<Array<{ name: string; rate: number; amount: number }>>().default([]),
    totalDutiesTaxes: decimal('total_duties_taxes', { precision: 12, scale: 2 }).default('0'),
    // Payment
    dutiesPaid: boolean('duties_paid').default(false).notNull(),
    dutiesPaidAt: timestamp('duties_paid_at', { withTimezone: true }),
    dutiesPaymentReference: varchar('duties_payment_reference', { length: 100 }),
    // Inspection
    inspectionRequired: boolean('inspection_required').default(false).notNull(),
    inspectionType: varchar('inspection_type', { length: 100 }),
    inspectionDate: timestamp('inspection_date', { withTimezone: true }),
    inspectionResult: varchar('inspection_result', { length: 50 }),
    inspectionNotes: text('inspection_notes'),
    // Clearance
    clearedAt: timestamp('cleared_at', { withTimezone: true }),
    clearanceReference: varchar('clearance_reference', { length: 100 }),
    releaseAuthorizedAt: timestamp('release_authorized_at', { withTimezone: true }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    shippingOrderIdIdx: uniqueIndex('customs_clearances_shipping_order_id_idx').on(table.shippingOrderId),
    brokerIdIdx: index('customs_clearances_broker_id_idx').on(table.brokerId),
    statusIdx: index('customs_clearances_status_idx').on(table.status),
  })
);

// =============================================================================
// IMPORT/ELIGIBILITY RULES TABLE
// =============================================================================

export const importEligibilityRules = pgTable(
  'import_eligibility_rules',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    destinationCountry: varchar('destination_country', { length: 2 }).notNull(),
    vehicleCategory: varchar('vehicle_category', { length: 50 }).notNull(),
    // Age restrictions
    maxVehicleAgeYears: integer('max_vehicle_age_years'),
    minVehicleAgeYears: integer('min_vehicle_age_years'), // for classics
    // Emissions
    requiredEmissionsStandard: varchar('required_emissions_standard', { length: 50 }),
    allowedFuelTypes: varchar('allowed_fuel_types', { length: 20 }).array().default([]),
    // Safety
    requiredSafetyStandards: varchar('required_safety_standards', { length: 100 }).array().default([]),
    // Modifications
    allowedModifications: varchar('allowed_modifications', { length: 100 }).array().default([]),
    prohibitedModifications: varchar('prohibited_modifications', { length: 100 }).array().default([]),
    // Documentation
    requiredDocuments: varchar('required_documents', { length: 100 }).array().default([]),
    // Special cases
    allowsClassics: boolean('allows_classics').default(false).notNull(),
    classicAgeThreshold: integer('classic_age_threshold'),
    allowsRacingVehicles: boolean('allows_racing_vehicles').default(false).notNull(),
    allowsModifiedVehicles: boolean('allows_modified_vehicles').default(false).notNull(),
    // Duties & Taxes
    dutyRatePercentage: decimal('duty_rate_percentage', { precision: 5, scale: 2 }),
    vatRatePercentage: decimal('vat_rate_percentage', { precision: 5, scale: 2 }),
    exciseRatePercentage: decimal('excise_rate_percentage', { precision: 5, scale: 2 }),
    // Notes
    notes: text('notes'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    effectiveFrom: timestamp('effective_from', { withTimezone: true }).defaultNow().notNull(),
    effectiveUntil: timestamp('effective_until', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    countryCategoryIdx: uniqueIndex('import_eligibility_rules_country_category_idx').on(
      table.destinationCountry,
      table.vehicleCategory
    ),
    destinationCountryIdx: index('import_eligibility_rules_destination_country_idx').on(table.destinationCountry),
    vehicleCategoryIdx: index('import_eligibility_rules_vehicle_category_idx').on(table.vehicleCategory),
    isActiveIdx: index('import_eligibility_rules_is_active_idx').on(table.isActive),
  })
);

// =============================================================================
// LANDED COST CALCULATIONS TABLE
// =============================================================================

export const landedCostCalculations = pgTable(
  'landed_cost_calculations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    destinationCountry: varchar('destination_country', { length: 2 }).notNull(),
    calculationDate: timestamp('calculation_date', { withTimezone: true }).defaultNow().notNull(),
    // Vehicle value
    vehiclePrice: decimal('vehicle_price', { precision: 12, scale: 2 }).notNull(),
    vehicleCurrency: varchar('vehicle_currency', { length: 3 }).default('USD').notNull(),
    // Freight
    freightCost: decimal('freight_cost', { precision: 12, scale: 2 }).default('0'),
    freightCurrency: varchar('freight_currency', { length: 3 }).default('USD').notNull(),
    // Insurance
    insuranceCost: decimal('insurance_cost', { precision: 12, scale: 2 }).default('0'),
    insuranceCurrency: varchar('insurance_currency', { length: 3 }).default('USD').notNull(),
    // Duties & Taxes
    dutyAmount: decimal('duty_amount', { precision: 12, scale: 2 }).default('0'),
    vatAmount: decimal('vat_amount', { precision: 12, scale: 2 }).default('0'),
    exciseAmount: decimal('excise_amount', { precision: 12, scale: 2 }).default('0'),
    otherTaxesAmount: decimal('other_taxes_amount', { precision: 12, scale: 2 }).default('0'),
    // Brokerage & Handling
    brokerageFee: decimal('brokerage_fee', { precision: 12, scale: 2 }).default('0'),
    handlingFee: decimal('handling_fee', { precision: 12, scale: 2 }).default('0'),
    documentationFee: decimal('documentation_fee', { precision: 12, scale: 2 }).default('0'),
    // Total
    totalLandedCost: decimal('total_landed_cost', { precision: 12, scale: 2 }).notNull(),
    totalLandedCurrency: varchar('total_landed_currency', { length: 3 }).default('USD').notNull(),
    // Exchange rates used
    exchangeRates: jsonb('exchange_rates').$type<Record<string, number>>().default({}),
    // Breakdown
    breakdown: jsonb('breakdown').$type<Record<string, unknown>>().default({}),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    vehicleIdIdx: index('landed_cost_calculations_vehicle_id_idx').on(table.vehicleId),
    destinationCountryIdx: index('landed_cost_calculations_destination_country_idx').on(table.destinationCountry),
    calculationDateIdx: index('landed_cost_calculations_calculation_date_idx').on(table.calculationDate),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const shippingOrdersRelations = relations(shippingOrders, ({ one, many }) => ({
  order: one(orders, {
    fields: [shippingOrders.orderId],
    references: [orders.id],
  }),
  vehicle: one(vehicles, {
    fields: [shippingOrders.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [shippingOrders.listingId],
    references: [listings.id],
  }),
  shipper: one(users, {
    fields: [shippingOrders.shipperId],
    references: [users.id],
    relationName: 'shipperOrders',
  }),
  consignee: one(users, {
    fields: [shippingOrders.consigneeId],
    references: [users.id],
    relationName: 'consigneeOrders',
  }),
  notifyParty: one(users, {
    fields: [shippingOrders.notifyPartyId],
    references: [users.id],
  }),
  forwarder: one(users, {
    fields: [shippingOrders.forwarderId],
    references: [users.id],
  }),
  quotes: many(shippingQuotes),
  documents: many(shippingDocuments),
  customsClearance: one(customsClearances, {
    fields: [shippingOrders.id],
    references: [customsClearances.shippingOrderId],
  }),
}));

export const shippingQuotesRelations = relations(shippingQuotes, ({ one }) => ({
  shippingOrder: one(shippingOrders, {
    fields: [shippingQuotes.shippingOrderId],
    references: [shippingOrders.id],
  }),
  forwarder: one(users, {
    fields: [shippingQuotes.forwarderId],
    references: [users.id],
  }),
}));

export const shippingDocumentsRelations = relations(shippingDocuments, ({ one }) => ({
  shippingOrder: one(shippingOrders, {
    fields: [shippingDocuments.shippingOrderId],
    references: [shippingOrders.id],
  }),
  verifier: one(users, {
    fields: [shippingDocuments.verifiedBy],
    references: [users.id],
  }),
}));

export const customsClearancesRelations = relations(customsClearances, ({ one }) => ({
  shippingOrder: one(shippingOrders, {
    fields: [customsClearances.shippingOrderId],
    references: [shippingOrders.id],
  }),
  broker: one(users, {
    fields: [customsClearances.brokerId],
    references: [users.id],
  }),
}));

export const importEligibilityRulesRelations = relations(importEligibilityRules, () => ({}));

export const landedCostCalculationsRelations = relations(landedCostCalculations, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [landedCostCalculations.vehicleId],
    references: [vehicles.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertShippingOrderSchema = createInsertSchema(shippingOrders);
export const selectShippingOrderSchema = createSelectSchema(shippingOrders);
export type ShippingOrder = z.infer<typeof selectShippingOrderSchema>;
export type NewShippingOrder = z.infer<typeof insertShippingOrderSchema>;

export const insertShippingQuoteSchema = createInsertSchema(shippingQuotes);
export const selectShippingQuoteSchema = createSelectSchema(shippingQuotes);
export type ShippingQuote = z.infer<typeof selectShippingQuoteSchema>;
export type NewShippingQuote = z.infer<typeof insertShippingQuoteSchema>;

export const insertShippingDocumentSchema = createInsertSchema(shippingDocuments);
export const selectShippingDocumentSchema = createSelectSchema(shippingDocuments);
export type ShippingDocument = z.infer<typeof selectShippingDocumentSchema>;
export type NewShippingDocument = z.infer<typeof insertShippingDocumentSchema>;

export const insertCustomsClearanceSchema = createInsertSchema(customsClearances);
export const selectCustomsClearanceSchema = createSelectSchema(customsClearances);
export type CustomsClearance = z.infer<typeof selectCustomsClearanceSchema>;
export type NewCustomsClearance = z.infer<typeof insertCustomsClearanceSchema>;

export const insertImportEligibilityRuleSchema = createInsertSchema(importEligibilityRules);
export const selectImportEligibilityRuleSchema = createSelectSchema(importEligibilityRules);
export type ImportEligibilityRule = z.infer<typeof selectImportEligibilityRuleSchema>;
export type NewImportEligibilityRule = z.infer<typeof insertImportEligibilityRuleSchema>;

export const insertLandedCostCalculationSchema = createInsertSchema(landedCostCalculations);
export const selectLandedCostCalculationSchema = createSelectSchema(landedCostCalculations);
export type LandedCostCalculation = z.infer<typeof selectLandedCostCalculationSchema>;
export type NewLandedCostCalculation = z.infer<typeof insertLandedCostCalculationSchema>;