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

export const rentalStatusEnum = pgEnum('rental_status', [
  'draft',
  'pending',
  'confirmed',
  'active',
  'pickup_scheduled',
  'picked_up',
  'in_progress',
  'return_scheduled',
  'returned',
  'completed',
  'cancelled',
  'disputed',
  'extended',
  'overdue',
]);

export const rentalPeriodUnitEnum = pgEnum('rental_period_unit', [
  'hour',
  'day',
  'week',
  'month',
]);

export const fuelPolicyEnum = pgEnum('fuel_policy', [
  'full_to_full',
  'full_to_empty',
  'prepaid',
  'free_fuel',
]);

export const conditionReportTypeEnum = pgEnum('condition_report_type', [
  'pickup',
  'return',
  'damage',
  'interim',
]);

// =============================================================================
// RENTAL AVAILABILITY TABLE (Calendar-based)
// =============================================================================

export const rentalAvailability = pgTable(
  'rental_availability',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'cascade' }),
    date: timestamp('date', { withTimezone: true }).notNull(),
    isAvailable: boolean('is_available').default(true).notNull(),
    isBlocked: boolean('is_blocked').default(false).notNull(),
    blockedReason: varchar('blocked_reason', { length: 255 }),
    minimumPeriod: integer('minimum_period').default(1),
    maximumPeriod: integer('maximum_period'),
    priceOverride: decimal('price_override', { precision: 10, scale: 2 }),
    currency: varchar('currency', { length: 3 }).default('USD'),
    notes: text('notes'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    vehicleIdIdx: index('rental_availability_vehicle_id_idx').on(table.vehicleId),
    listingIdIdx: index('rental_availability_listing_id_idx').on(table.listingId),
    dateIdx: index('rental_availability_date_idx').on(table.date),
    vehicleDateUnique: uniqueIndex('rental_availability_vehicle_date_unique').on(
      table.vehicleId,
      table.date
    ),
    isAvailableIdx: index('rental_availability_is_available_idx').on(table.isAvailable),
  })
);

// =============================================================================
// RENTAL RESERVATIONS TABLE
// =============================================================================

export const rentalReservations = pgTable(
  'rental_reservations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reservationNumber: varchar('reservation_number', { length: 50 }).notNull().unique(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'set null' }),
    renterId: uuid('renter_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    ownerId: uuid('owner_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    status: rentalStatusEnum('status').default('draft').notNull(),
    // Period
    startDate: timestamp('start_date', { withTimezone: true }).notNull(),
    endDate: timestamp('end_date', { withTimezone: true }).notNull(),
    periodUnit: rentalPeriodUnitEnum('period_unit').default('day').notNull(),
    totalPeriods: integer('total_periods').notNull(),
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    baseRate: decimal('base_rate', { precision: 10, scale: 2 }).notNull(),
    totalBasePrice: decimal('total_base_price', { precision: 12, scale: 2 }).notNull(),
    discountAmount: decimal('discount_amount', { precision: 12, scale: 2 }).default('0'),
    taxAmount: decimal('tax_amount', { precision: 12, scale: 2 }).default('0'),
    feeAmount: decimal('fee_amount', { precision: 12, scale: 2 }).default('0'),
    deliveryCost: decimal('delivery_cost', { precision: 10, scale: 2 }).default('0'),
    totalPrice: decimal('total_price', { precision: 12, scale: 2 }).notNull(),
    amountPaid: decimal('amount_paid', { precision: 12, scale: 2 }).default('0'),
    amountRefunded: decimal('amount_refunded', { precision: 12, scale: 2 }).default('0'),
    // Deposits
    securityDeposit: decimal('security_deposit', { precision: 12, scale: 2 }).default('0'),
    securityDepositRefunded: decimal('security_deposit_refunded', { precision: 12, scale: 2 }).default('0'),
    bookingDeposit: decimal('booking_deposit', { precision: 12, scale: 2 }).default('0'),
    // Policies
    mileageAllowance: integer('mileage_allowance'),
    mileageExcessCharge: decimal('mileage_excess_charge', { precision: 8, scale: 2 }),
    fuelPolicy: fuelPolicyEnum('fuel_policy').default('full_to_full').notNull(),
    driverAgeMinimum: integer('driver_age_minimum'),
    licenseYearsMinimum: integer('license_years_minimum'),
    // Insurance
    insuranceIncluded: boolean('insurance_included').default(false).notNull(),
    insuranceProvider: varchar('insurance_provider', { length: 100 }),
    insurancePolicyNumber: varchar('insurance_policy_number', { length: 100 }),
    insuranceExpiry: timestamp('insurance_expiry', { withTimezone: true }),
    // Chauffeur
    isChauffeurIncluded: boolean('is_chauffeur_included').default(false).notNull(),
    chauffeurId: uuid('chauffeur_id').references(() => users.id),
    chauffeurCost: decimal('chauffeur_cost', { precision: 10, scale: 2 }).default('0'),
    // Pickup/Return
    pickupLocation: jsonb('pickup_location').$type<Record<string, unknown>>().notNull(),
    returnLocation: jsonb('return_location').$type<Record<string, unknown>>().notNull(),
    pickupScheduledAt: timestamp('pickup_scheduled_at', { withTimezone: true }),
    pickupCompletedAt: timestamp('pickup_completed_at', { withTimezone: true }),
    returnScheduledAt: timestamp('return_scheduled_at', { withTimezone: true }),
    returnCompletedAt: timestamp('return_completed_at', { withTimezone: true }),
    // Extensions
    extensionCount: integer('extension_count').default(0).notNull(),
    maxExtensions: integer('max_extensions').default(2).notNull(),
    // Cancellation
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    cancellationFee: decimal('cancellation_fee', { precision: 12, scale: 2 }).default('0'),
    // Terms
    termsAcceptedAt: timestamp('terms_accepted_at', { withTimezone: true }),
    termsVersion: varchar('terms_version', { length: 20 }),
    renterNotes: text('renter_notes'),
    ownerNotes: text('owner_notes'),
    internalNotes: text('internal_notes'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    reservationNumberIdx: uniqueIndex('rental_reservations_reservation_number_idx').on(
      table.reservationNumber
    ),
    vehicleIdIdx: index('rental_reservations_vehicle_id_idx').on(table.vehicleId),
    listingIdIdx: index('rental_reservations_listing_id_idx').on(table.listingId),
    renterIdIdx: index('rental_reservations_renter_id_idx').on(table.renterId),
    ownerIdIdx: index('rental_reservations_owner_id_idx').on(table.ownerId),
    statusIdx: index('rental_reservations_status_idx').on(table.status),
    startDateIdx: index('rental_reservations_start_date_idx').on(table.startDate),
    endDateIdx: index('rental_reservations_end_date_idx').on(table.endDate),
    chauffeurIdIdx: index('rental_reservations_chauffeur_id_idx').on(table.chauffeurId),
    deletedAtIdx: index('rental_reservations_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// RENTAL AGREEMENTS TABLE
// =============================================================================

export const rentalAgreements = pgTable(
  'rental_agreements',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reservationId: uuid('reservation_id')
      .notNull()
      .references(() => rentalReservations.id, { onDelete: 'cascade' })
      .unique(),
    agreementNumber: varchar('agreement_number', { length: 50 }).notNull().unique(),
    version: integer('version').default(1).notNull(),
    status: varchar('status', { length: 50 }).default('draft').notNull(),
    // Terms
    terms: text('terms').notNull(),
    specialConditions: text('special_conditions'),
    // Signatures
    renterSignedAt: timestamp('renter_signed_at', { withTimezone: true }),
    renterSignatureUrl: varchar('renter_signature_url', { length: 500 }),
    renterIpAddress: varchar('renter_ip_address', { length: 45 }),
    ownerSignedAt: timestamp('owner_signed_at', { withTimezone: true }),
    ownerSignatureUrl: varchar('owner_signature_url', { length: 500 }),
    ownerIpAddress: varchar('owner_ip_address', { length: 45 }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    reservationIdIdx: uniqueIndex('rental_agreements_reservation_id_idx').on(table.reservationId),
    agreementNumberIdx: uniqueIndex('rental_agreements_agreement_number_idx').on(
      table.agreementNumber
    ),
    statusIdx: index('rental_agreements_status_idx').on(table.status),
  })
);

// =============================================================================
// RENTAL CONDITION REPORTS TABLE
// =============================================================================

export const rentalConditionReports = pgTable(
  'rental_condition_reports',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reservationId: uuid('reservation_id')
      .notNull()
      .references(() => rentalReservations.id, { onDelete: 'cascade' }),
    type: conditionReportTypeEnum('type').notNull(),
    reportNumber: varchar('report_number', { length: 50 }).notNull().unique(),
    // Inspector
    inspectorId: uuid('inspector_id').references(() => users.id),
    inspectorName: varchar('inspector_name', { length: 200 }),
    // Vehicle State
    odometer: integer('odometer').notNull(),
    fuelLevel: integer('fuel_level'), // percentage
    exteriorCondition: varchar('exterior_condition', { length: 50 }),
    interiorCondition: varchar('interior_condition', { length: 50 }),
    tireCondition: jsonb('tire_condition').$type<Record<string, unknown>>(),
    damageItems: jsonb('damage_items').$type<Array<{
      location: string;
      description: string;
      severity: 'minor' | 'moderate' | 'severe';
      photos: string[];
      estimatedCost: number;
  }>>().default([]),
    // Photos
    photos: jsonb('photos').$type<string[]>().default([]),
    // Notes
    notes: text('notes'),
    renterAcknowledged: boolean('renter_acknowledged').default(false).notNull(),
    renterAcknowledgedAt: timestamp('renter_acknowledged_at', { withTimezone: true }),
    ownerAcknowledged: boolean('owner_acknowledged').default(false).notNull(),
    ownerAcknowledgedAt: timestamp('owner_acknowledged_at', { withTimezone: true }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    reservationIdIdx: index('rental_condition_reports_reservation_id_idx').on(table.reservationId),
    typeIdx: index('rental_condition_reports_type_idx').on(table.type),
    reportNumberIdx: uniqueIndex('rental_condition_reports_report_number_idx').on(
      table.reportNumber
    ),
    inspectorIdIdx: index('rental_condition_reports_inspector_id_idx').on(table.inspectorId),
  })
);

// =============================================================================
// RENTAL EXTENSIONS TABLE
// =============================================================================

export const rentalExtensionStatusEnum = pgEnum('rental_extension_status', [
  'requested',
  'approved',
  'rejected',
  'cancelled',
  'completed',
]);

export const rentalExtensions = pgTable(
  'rental_extensions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reservationId: uuid('reservation_id')
      .notNull()
      .references(() => rentalReservations.id, { onDelete: 'cascade' }),
    requestedBy: uuid('requested_by')
      .notNull()
      .references(() => users.id),
    status: rentalExtensionStatusEnum('status').default('requested').notNull(),
    originalEndDate: timestamp('original_end_date', { withTimezone: true }).notNull(),
    newEndDate: timestamp('new_end_date', { withTimezone: true }).notNull(),
    additionalPeriods: integer('additional_periods').notNull(),
    additionalCost: decimal('additional_cost', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    reason: text('reason'),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    approvedBy: uuid('approved_by').references(() => users.id),
    rejectedAt: timestamp('rejected_at', { withTimezone: true }),
    rejectedBy: uuid('rejected_by').references(() => users.id),
    rejectionReason: text('rejection_reason'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    reservationIdIdx: index('rental_extensions_reservation_id_idx').on(table.reservationId),
    requestedByIdx: index('rental_extensions_requested_by_idx').on(table.requestedBy),
    statusIdx: index('rental_extensions_status_idx').on(table.status),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const rentalAvailabilityRelations = relations(rentalAvailability, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [rentalAvailability.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [rentalAvailability.listingId],
    references: [listings.id],
  }),
}));

export const rentalReservationsRelations = relations(rentalReservations, ({ one, many }) => ({
  vehicle: one(vehicles, {
    fields: [rentalReservations.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [rentalReservations.listingId],
    references: [listings.id],
  }),
  renter: one(users, {
    fields: [rentalReservations.renterId],
    references: [users.id],
    relationName: 'renterReservations',
  }),
  owner: one(users, {
    fields: [rentalReservations.ownerId],
    references: [users.id],
    relationName: 'ownerReservations',
  }),
  chauffeur: one(users, {
    fields: [rentalReservations.chauffeurId],
    references: [users.id],
  }),
  agreement: one(rentalAgreements, {
    fields: [rentalReservations.id],
    references: [rentalAgreements.reservationId],
  }),
  conditionReports: many(rentalConditionReports),
  extensions: many(rentalExtensions),
}));

export const rentalAgreementsRelations = relations(rentalAgreements, ({ one }) => ({
  reservation: one(rentalReservations, {
    fields: [rentalAgreements.reservationId],
    references: [rentalReservations.id],
  }),
}));

export const rentalConditionReportsRelations = relations(rentalConditionReports, ({ one }) => ({
  reservation: one(rentalReservations, {
    fields: [rentalConditionReports.reservationId],
    references: [rentalReservations.id],
  }),
  inspector: one(users, {
    fields: [rentalConditionReports.inspectorId],
    references: [users.id],
  }),
}));

export const rentalExtensionsRelations = relations(rentalExtensions, ({ one }) => ({
  reservation: one(rentalReservations, {
    fields: [rentalExtensions.reservationId],
    references: [rentalReservations.id],
  }),
  requestedBy: one(users, {
    fields: [rentalExtensions.requestedBy],
    references: [users.id],
  }),
  approvedBy: one(users, {
    fields: [rentalExtensions.approvedBy],
    references: [users.id],
  }),
  rejectedBy: one(users, {
    fields: [rentalExtensions.rejectedBy],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertRentalAvailabilitySchema = createInsertSchema(rentalAvailability);
export const selectRentalAvailabilitySchema = createSelectSchema(rentalAvailability);
export type RentalAvailability = z.infer<typeof selectRentalAvailabilitySchema>;
export type NewRentalAvailability = z.infer<typeof insertRentalAvailabilitySchema>;

export const insertRentalReservationSchema = createInsertSchema(rentalReservations);
export const selectRentalReservationSchema = createSelectSchema(rentalReservations);
export type RentalReservation = z.infer<typeof selectRentalReservationSchema>;
export type NewRentalReservation = z.infer<typeof insertRentalReservationSchema>;

export const insertRentalAgreementSchema = createInsertSchema(rentalAgreements);
export const selectRentalAgreementSchema = createSelectSchema(rentalAgreements);
export type RentalAgreement = z.infer<typeof selectRentalAgreementSchema>;
export type NewRentalAgreement = z.infer<typeof insertRentalAgreementSchema>;

export const insertRentalConditionReportSchema = createInsertSchema(rentalConditionReports);
export const selectRentalConditionReportSchema = createSelectSchema(rentalConditionReports);
export type RentalConditionReport = z.infer<typeof selectRentalConditionReportSchema>;
export type NewRentalConditionReport = z.infer<typeof insertRentalConditionReportSchema>;

export const insertRentalExtensionSchema = createInsertSchema(rentalExtensions);
export const selectRentalExtensionSchema = createSelectSchema(rentalExtensions);
export type RentalExtension = z.infer<typeof selectRentalExtensionSchema>;
export type NewRentalExtension = z.infer<typeof insertRentalExtensionSchema>;