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
import { manufacturers, vehicleModels, vehicleGenerations, vehicleTrims } from './02-automotive-catalog';
import { users } from './01-users';

// =============================================================================
// ENUMS
// =============================================================================



export const ownershipTypeEnum = pgEnum('ownership_type', [
  'clear_title',
  'financed',
  'leased',
  'salvage',
  'rebuilt',
  'lien',
  'export_only',
  'race_only',
  'parts_only',
]);

export const transmissionEnum = pgEnum('transmission', [
  'manual',
  'automatic',
  'cvt',
  'dual_clutch',
  'automated_manual',
  'single_speed',
  'semi_automatic',
]);

export const drivetrainEnum = pgEnum('drivetrain', [
  'fwd',
  'rwd',
  'awd',
  '4wd',
]);

// =============================================================================
// VEHICLES TABLE (Actual vehicle instances)
// =============================================================================

export const vehicles = pgTable(
  'vehicles',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vin: varchar('vin', { length: 17 }).unique(),
    chassisNumber: varchar('chassis_number', { length: 50 }),
    licensePlate: varchar('license_plate', { length: 20 }),
    licensePlateCountry: varchar('license_plate_country', { length: 2 }),
    trimId: uuid('trim_id')
      .notNull()
      .references(() => vehicleTrims.id, { onDelete: 'restrict' }),
    modelYear: integer('model_year').notNull(),
    buildDate: timestamp('build_date', { withTimezone: true }),
    exteriorColor: varchar('exterior_color', { length: 100 }),
    interiorColor: varchar('interior_color', { length: 100 }),
    colorCode: varchar('color_code', { length: 20 }),
    trimCode: varchar('trim_code', { length: 50 }),
    // Odometer
    odometer: integer('odometer').notNull().default(0),
    odometerUnit: varchar('odometer_unit', { length: 3 }).default('km').notNull(),
    odometerVerified: boolean('odometer_verified').default(false).notNull(),
    odometerVerifiedAt: timestamp('odometer_verified_at', { withTimezone: true }),
    odometerVerifiedBy: uuid('odometer_verified_by'),
    // Condition
    condition: varchar('condition', { length: 50 }).notNull().default('used'),
    conditionGrade: varchar('condition_grade', { length: 10 }), // A, B, C, D, etc.
    accidentHistory: boolean('accident_history').default(false).notNull(),
    accidentDetails: text('accident_details'),
    damageReport: jsonb('damage_report').$type<Record<string, unknown>>().default({}),
    // Ownership
    ownershipType: ownershipTypeEnum('ownership_type').default('clear_title').notNull(),
    registrationStatus: varchar('registration_status', { length: 50 }).default('registered').notNull(),
    registrationCountry: varchar('registration_country', { length: 2 }),
    registrationExpiry: timestamp('registration_expiry', { withTimezone: true }),
    registeredOwnerId: uuid('registered_owner_id').references(() => users.id),
    numberOfOwners: integer('number_of_owners').default(1).notNull(),
    // Service history
    serviceHistory: jsonb('service_history').$type<Array<{
      date: string;
      mileage: number;
      description: string;
      provider: string;
      documents: string[];
  }>>().default([]),
    lastServiceDate: timestamp('last_service_date', { withTimezone: true }),
    nextServiceDue: timestamp('next_service_due', { withTimezone: true }),
    // Inspection
    hasInspection: boolean('has_inspection').default(false).notNull(),
    inspectionId: uuid('inspection_id'),
    inspectionDate: timestamp('inspection_date', { withTimezone: true }),
    inspectionExpiry: timestamp('inspection_expiry', { withTimezone: true }),
    inspectionGrade: varchar('inspection_grade', { length: 10 }),
    // Location
    locationCountry: varchar('location_country', { length: 2 }).notNull(),
    locationRegion: varchar('location_region', { length: 100 }),
    locationCity: varchar('location_city', { length: 100 }),
    locationAddress: text('location_address'),
    latitude: decimal('latitude', { precision: 10, scale: 8 }),
    longitude: decimal('longitude', { precision: 11, scale: 8 }),
    // Availability
    isAvailable: boolean('is_available').default(true).notNull(),
    availabilityNotes: text('availability_notes'),
    // Pricing reference
    msrp: decimal('msrp', { precision: 12, scale: 2 }),
    invoicePrice: decimal('invoice_price', { precision: 12, scale: 2 }),
    marketValue: decimal('market_value', { precision: 12, scale: 2 }),
    // Export/Import
    isExportReady: boolean('is_export_ready').default(false).notNull(),
    exportDocuments: jsonb('export_documents').$type<string[]>().default([]),
    countryOfOrigin: varchar('country_of_origin', { length: 2 }),
    // Custom attributes (for unique specs)
    customAttributes: jsonb('custom_attributes').$type<Record<string, unknown>>().default({}),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    vinIdx: uniqueIndex('vehicles_vin_idx').on(table.vin),
    chassisNumberIdx: index('vehicles_chassis_number_idx').on(table.chassisNumber),
    licensePlateIdx: index('vehicles_license_plate_idx').on(table.licensePlate),
    trimIdIdx: index('vehicles_trim_id_idx').on(table.trimId),
    modelYearIdx: index('vehicles_model_year_idx').on(table.modelYear),
    conditionIdx: index('vehicles_condition_idx').on(table.condition),
    registrationCountryIdx: index('vehicles_registration_country_idx').on(table.registrationCountry),
    locationCountryIdx: index('vehicles_location_country_idx').on(table.locationCountry),
    locationRegionIdx: index('vehicles_location_region_idx').on(table.locationRegion),
    isAvailableIdx: index('vehicles_is_available_idx').on(table.isAvailable),
    registeredOwnerIdIdx: index('vehicles_registered_owner_id_idx').on(table.registeredOwnerId),
    deletedAtIdx: index('vehicles_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// VEHICLE MEDIA TABLE
// =============================================================================

export const mediaTypeEnum = pgEnum('media_type', [
  'photo',
  'video',
  '360_view',
  'document',
  'brochure',
  'window_sticker',
  'build_sheet',
  'inspection_report',
  'history_report',
]);

export const vehicleMedia = pgTable(
  'vehicle_media',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    type: mediaTypeEnum('type').notNull(),
    url: varchar('url', { length: 500 }).notNull(),
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),
    altText: varchar('alt_text', { length: 255 }),
    title: varchar('title', { length: 255 }),
    description: text('description'),
    category: varchar('category', { length: 50 }), // exterior, interior, engine, undercarriage, details, documents
    displayOrder: integer('display_order').default(0).notNull(),
    isPrimary: boolean('is_primary').default(false).notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    width: integer('width'),
    height: integer('height'),
    fileSize: integer('file_size'),
    mimeType: varchar('mime_type', { length: 100 }),
    duration: integer('duration'), // seconds for video
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    vehicleIdIdx: index('vehicle_media_vehicle_id_idx').on(table.vehicleId),
    typeIdx: index('vehicle_media_type_idx').on(table.type),
    categoryIdx: index('vehicle_media_category_idx').on(table.category),
    isPrimaryIdx: index('vehicle_media_is_primary_idx').on(table.isPrimary),
    displayOrderIdx: index('vehicle_media_display_order_idx').on(table.displayOrder),
  })
);

// =============================================================================
// VEHICLE DOCUMENTS TABLE
// =============================================================================

export const vehicleDocumentTypeEnum = pgEnum('vehicle_document_type', [
  'registration',
  'title',
  'inspection_certificate',
  'emissions_certificate',
  'insurance',
  'service_record',
  'warranty',
  'recall_notice',
  'export_certificate',
  'import_permit',
  'customs_declaration',
  'bill_of_lading',
  'certificate_of_origin',
  'manufacturer_certificate',
  'dealer_invoice',
  'purchase_agreement',
  'lien_release',
  'power_of_attorney',
  'other',
]);

export const vehicleDocuments = pgTable(
  'vehicle_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    type: vehicleDocumentTypeEnum('type').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileSize: integer('file_size').notNull(),
    mimeType: varchar('mime_type', { length: 100 }).notNull(),
    checksum: varchar('checksum', { length: 64 }).notNull(),
    issuingAuthority: varchar('issuing_authority', { length: 200 }),
    documentNumber: varchar('document_number', { length: 100 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by'),
    verificationNotes: text('verification_notes'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    vehicleIdIdx: index('vehicle_documents_vehicle_id_idx').on(table.vehicleId),
    typeIdx: index('vehicle_documents_type_idx').on(table.type),
    isVerifiedIdx: index('vehicle_documents_is_verified_idx').on(table.isVerified),
    documentNumberIdx: index('vehicle_documents_document_number_idx').on(table.documentNumber),
  })
);

// =============================================================================
// VEHICLE HISTORY TABLE
// =============================================================================

export const vehicleHistoryEventTypeEnum = pgEnum('vehicle_history_event_type', [
  'registration',
  'title_transfer',
  'accident',
  'damage',
  'repair',
  'service',
  'inspection',
  'emissions_test',
  'recall',
  'theft',
  'recovery',
  'export',
  'import',
  'auction',
  'rental',
  'lease',
  'fleet_assignment',
  'ownership_change',
  'mileage_record',
  'modification',
]);

export const vehicleHistory = pgTable(
  'vehicle_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' }),
    eventType: vehicleHistoryEventTypeEnum('event_type').notNull(),
    eventDate: timestamp('event_date', { withTimezone: true }).notNull(),
    mileage: integer('mileage'),
    location: varchar('location', { length: 255 }),
    description: text('description'),
    details: jsonb('details').$type<Record<string, unknown>>().default({}),
    source: varchar('source', { length: 100 }), // dealer, insurance, government, inspection, etc.
    sourceReference: varchar('source_reference', { length: 100 }),
    cost: decimal('cost', { precision: 12, scale: 2 }),
    currency: varchar('currency', { length: 3 }).default('USD'),
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedBy: uuid('verified_by'),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    vehicleIdIdx: index('vehicle_history_vehicle_id_idx').on(table.vehicleId),
    eventTypeIdx: index('vehicle_history_event_type_idx').on(table.eventType),
    eventDateIdx: index('vehicle_history_event_date_idx').on(table.eventDate),
    mileageIdx: index('vehicle_history_mileage_idx').on(table.mileage),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const vehiclesRelations = relations(vehicles, ({ one, many }) => ({
  trim: one(vehicleTrims, {
    fields: [vehicles.trimId],
    references: [vehicleTrims.id],
  }),
  registeredOwner: one(users, {
    fields: [vehicles.registeredOwnerId],
    references: [users.id],
  }),
  media: many(vehicleMedia),
  documents: many(vehicleDocuments),
  history: many(vehicleHistory),
  odometerVerifier: one(users, {
    fields: [vehicles.odometerVerifiedBy],
    references: [users.id],
  }),
}));

export const vehicleMediaRelations = relations(vehicleMedia, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [vehicleMedia.vehicleId],
    references: [vehicles.id],
  }),
}));

export const vehicleDocumentsRelations = relations(vehicleDocuments, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [vehicleDocuments.vehicleId],
    references: [vehicles.id],
  }),
  verifier: one(users, {
    fields: [vehicleDocuments.verifiedBy],
    references: [users.id],
  }),
}));

export const vehicleHistoryRelations = relations(vehicleHistory, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [vehicleHistory.vehicleId],
    references: [vehicles.id],
  }),
  verifier: one(users, {
    fields: [vehicleHistory.verifiedBy],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertVehicleSchema = createInsertSchema(vehicles);
export const selectVehicleSchema = createSelectSchema(vehicles);
export type Vehicle = z.infer<typeof selectVehicleSchema>;
export type NewVehicle = z.infer<typeof insertVehicleSchema>;

export const insertVehicleMediaSchema = createInsertSchema(vehicleMedia);
export const selectVehicleMediaSchema = createSelectSchema(vehicleMedia);
export type VehicleMedia = z.infer<typeof selectVehicleMediaSchema>;
export type NewVehicleMedia = z.infer<typeof insertVehicleMediaSchema>;

export const insertVehicleDocumentSchema = createInsertSchema(vehicleDocuments);
export const selectVehicleDocumentSchema = createSelectSchema(vehicleDocuments);
export type VehicleDocument = z.infer<typeof selectVehicleDocumentSchema>;
export type NewVehicleDocument = z.infer<typeof insertVehicleDocumentSchema>;

export const insertVehicleHistorySchema = createInsertSchema(vehicleHistory);
export const selectVehicleHistorySchema = createSelectSchema(vehicleHistory);
export type VehicleHistory = z.infer<typeof selectVehicleHistorySchema>;
export type NewVehicleHistory = z.infer<typeof insertVehicleHistorySchema>;