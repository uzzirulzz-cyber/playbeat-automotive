import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  index,
  uniqueIndex,
  primaryKey,
  pgEnum,
  check,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

// =============================================================================
// ENUMS
// =============================================================================

export const userRoleEnum = pgEnum('user_role', [
  'user',
  'seller',
  'dealer',
  'merchant',
  'admin',
  'super_admin',
  'compliance_officer',
  'financial_operator',
  'moderator',
  'support_agent',
  'regional_admin',
]);

export const userStatusEnum = pgEnum('user_status', [
  'pending_verification',
  'active',
  'suspended',
  'banned',
  'deleted',
]);

export const verificationLevelEnum = pgEnum('verification_level', [
  'none',
  'registered',
  'identity_verified',
  'documents_verified',
  'inspection_verified',
  'dealer_verified',
  'institutional_verified',
]);

export const kycStatusEnum = pgEnum('kyc_status', [
  'not_started',
  'pending',
  'under_review',
  'approved',
  'rejected',
  'expired',
]);

// =============================================================================
// USERS TABLE
// =============================================================================

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    emailVerified: boolean('email_verified').default(false).notNull(),
    emailVerifiedAt: timestamp('email_verified_at', { withTimezone: true }),
    phone: varchar('phone', { length: 50 }),
    phoneVerified: boolean('phone_verified').default(false).notNull(),
    phoneVerifiedAt: timestamp('phone_verified_at', { withTimezone: true }),
    passwordHash: varchar('password_hash', { length: 255 }),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    displayName: varchar('display_name', { length: 200 }),
    avatarUrl: varchar('avatar_url', { length: 500 }),
    dateOfBirth: timestamp('date_of_birth', { withTimezone: true }),
    nationality: varchar('nationality', { length: 100 }),
    residencyCountry: varchar('residency_country', { length: 100 }).notNull(),
    preferredLanguage: varchar('preferred_language', { length: 10 }).default('en').notNull(),
    preferredCurrency: varchar('preferred_currency', { length: 3 }).default('USD').notNull(),
    timezone: varchar('timezone', { length: 50 }).default('UTC').notNull(),
    role: userRoleEnum('role').default('user').notNull(),
    status: userStatusEnum('status').default('pending_verification').notNull(),
    verificationLevel: verificationLevelEnum('verification_level').default('none').notNull(),
    kycStatus: kycStatusEnum('kyc_status').default('not_started').notNull(),
    kycSubmittedAt: timestamp('kyc_submitted_at', { withTimezone: true }),
    kycReviewedAt: timestamp('kyc_reviewed_at', { withTimezone: true }),
    kycReviewedBy: uuid('kyc_reviewed_by'),
    kycRejectionReason: text('kyc_rejection_reason'),
    twoFactorEnabled: boolean('two_factor_enabled').default(false).notNull(),
    twoFactorSecret: varchar('two_factor_secret', { length: 255 }),
    backupCodes: jsonb('backup_codes').$type<string[]>(),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
    lastLoginIp: varchar('last_login_ip', { length: 45 }),
    loginCount: integer('login_count').default(0).notNull(),
    failedLoginAttempts: integer('failed_login_attempts').default(0).notNull(),
    lockedUntil: timestamp('locked_until', { withTimezone: true }),
    marketingConsent: boolean('marketing_consent').default(false).notNull(),
    termsAcceptedAt: timestamp('terms_accepted_at', { withTimezone: true }),
    privacyPolicyAcceptedAt: timestamp('privacy_policy_accepted_at', { withTimezone: true }),
    referralCode: varchar('referral_code', { length: 20 }).unique(),
    referredBy: uuid('referred_by'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    emailIdx: uniqueIndex('users_email_idx').on(table.email),
    referralCodeIdx: uniqueIndex('users_referral_code_idx').on(table.referralCode),
    roleIdx: index('users_role_idx').on(table.role),
    statusIdx: index('users_status_idx').on(table.status),
    verificationLevelIdx: index('users_verification_level_idx').on(table.verificationLevel),
    kycStatusIdx: index('users_kyc_status_idx').on(table.kycStatus),
    residencyCountryIdx: index('users_residency_country_idx').on(table.residencyCountry),
    createdAtIdx: index('users_created_at_idx').on(table.createdAt),
    deletedAtIdx: index('users_deleted_at_idx').on(table.deletedAt),
    nameSearchIdx: index('users_name_search_idx').on(table.firstName, table.lastName),
  })
);

// =============================================================================
// USER SESSIONS TABLE
// =============================================================================

export const userSessions = pgTable(
  'user_sessions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    token: varchar('token', { length: 255 }).notNull().unique(),
    ipAddress: varchar('ip_address', { length: 45 }),
    userAgent: text('user_agent'),
    deviceFingerprint: varchar('device_fingerprint', { length: 255 }),
    location: jsonb('location').$type<{
      country?: string;
      region?: string;
      city?: string;
      coordinates?: { lat: number; lng: number };
    }>(),
    isCurrent: boolean('is_current').default(false).notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index('user_sessions_user_id_idx').on(table.userId),
    tokenIdx: uniqueIndex('user_sessions_token_idx').on(table.token),
    expiresAtIdx: index('user_sessions_expires_at_idx').on(table.expiresAt),
    isCurrentIdx: index('user_sessions_is_current_idx').on(table.isCurrent),
  })
);

// =============================================================================
// USER ADDRESSES TABLE
// =============================================================================

export const userAddresses = pgTable(
  'user_addresses',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: varchar('type', { length: 20 }).notNull(), // billing, shipping, pickup, return
    label: varchar('label', { length: 50 }), // Home, Office, Warehouse, etc.
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    company: varchar('company', { length: 200 }),
    addressLine1: varchar('address_line1', { length: 255 }).notNull(),
    addressLine2: varchar('address_line2', { length: 255 }),
    city: varchar('city', { length: 100 }).notNull(),
    state: varchar('state', { length: 100 }).notNull(),
    postalCode: varchar('postal_code', { length: 20 }).notNull(),
    country: varchar('country', { length: 100 }).notNull(),
    phone: varchar('phone', { length: 50 }),
    isDefault: boolean('is_default').default(false).notNull(),
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    verifiedBy: uuid('verified_by'),
    latitude: varchar('latitude', { length: 50 }),
    longitude: varchar('longitude', { length: 50 }),
    deliveryInstructions: text('delivery_instructions'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    userIdIdx: index('user_addresses_user_id_idx').on(table.userId),
    typeIdx: index('user_addresses_type_idx').on(table.type),
    isDefaultIdx: index('user_addresses_is_default_idx').on(table.isDefault),
    countryIdx: index('user_addresses_country_idx').on(table.country),
    deletedAtIdx: index('user_addresses_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// USER DOCUMENTS TABLE (KYC/Verification)
// =============================================================================

export const userDocumentTypeEnum = pgEnum('user_document_type', [
  'passport',
  'national_id',
  'drivers_license',
  'utility_bill',
  'bank_statement',
  'business_registration',
  'tax_certificate',
  'dealer_license',
  'import_license',
  'export_license',
  'insurance_certificate',
  'vehicle_registration',
  'vehicle_title',
  'inspection_certificate',
  'other',
]);

export const userDocumentStatusEnum = pgEnum('user_document_status', [
  'pending',
  'under_review',
  'approved',
  'rejected',
  'expired',
]);

export const userDocuments = pgTable(
  'user_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: userDocumentTypeEnum('type').notNull(),
    status: userDocumentStatusEnum('status').default('pending').notNull(),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileSize: integer('file_size').notNull(),
    mimeType: varchar('mime_type', { length: 100 }).notNull(),
    checksum: varchar('checksum', { length: 64 }).notNull(),
    issuingCountry: varchar('issuing_country', { length: 100 }),
    issuingAuthority: varchar('issuing_authority', { length: 200 }),
    documentNumber: varchar('document_number', { length: 100 }),
    issuedAt: timestamp('issued_at', { withTimezone: true }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    reviewedBy: uuid('reviewed_by'),
    rejectionReason: text('rejection_reason'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index('user_documents_user_id_idx').on(table.userId),
    typeIdx: index('user_documents_type_idx').on(table.type),
    statusIdx: index('user_documents_status_idx').on(table.status),
    documentNumberIdx: index('user_documents_document_number_idx').on(table.documentNumber),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const usersRelations = relations(users, ({ many, one }) => ({
  sessions: many(userSessions),
  addresses: many(userAddresses),
  documents: many(userDocuments),
  kycReviewer: one(users, {
    fields: [users.kycReviewedBy],
    references: [users.id],
    relationName: 'kycReviewer',
  }),
  referredUsers: many(users, { relationName: 'referrals' }),
  referrer: one(users, {
    fields: [users.referredBy],
    references: [users.id],
    relationName: 'referrals',
  }),
}));

export const userSessionsRelations = relations(userSessions, ({ one }) => ({
  user: one(users, {
    fields: [userSessions.userId],
    references: [users.id],
  }),
}));

export const userAddressesRelations = relations(userAddresses, ({ one }) => ({
  user: one(users, {
    fields: [userAddresses.userId],
    references: [users.id],
  }),
  verifier: one(users, {
    fields: [userAddresses.verifiedBy],
    references: [users.id],
  }),
}));

export const userDocumentsRelations = relations(userDocuments, ({ one }) => ({
  user: one(users, {
    fields: [userDocuments.userId],
    references: [users.id],
  }),
  reviewer: one(users, {
    fields: [userDocuments.reviewedBy],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email(),
  phone: z.string().optional(),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  preferredLanguage: z.string().length(2),
  preferredCurrency: z.string().length(3),
  residencyCountry: z.string().length(2),
});

export const selectUserSchema = createSelectSchema(users);

export type User = z.infer<typeof selectUserSchema>;
export type NewUser = z.infer<typeof insertUserSchema>;

export const insertUserSessionSchema = createInsertSchema(userSessions);
export const selectUserSessionSchema = createSelectSchema(userSessions);
export type UserSession = z.infer<typeof selectUserSessionSchema>;
export type NewUserSession = z.infer<typeof insertUserSessionSchema>;

export const insertUserAddressSchema = createInsertSchema(userAddresses);
export const selectUserAddressSchema = createSelectSchema(userAddresses);
export type UserAddress = z.infer<typeof selectUserAddressSchema>;
export type NewUserAddress = z.infer<typeof insertUserAddressSchema>;

export const insertUserDocumentSchema = createInsertSchema(userDocuments);
export const selectUserDocumentSchema = createSelectSchema(userDocuments);
export type UserDocument = z.infer<typeof selectUserDocumentSchema>;
export type NewUserDocument = z.infer<typeof insertUserDocumentSchema>;