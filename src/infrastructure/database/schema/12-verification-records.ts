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
  pgEnum,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { users } from './01-users';
import { vehicles } from './03-vehicles';

export const verificationTypeEnum = pgEnum('verification_type', [
  'identity',
  'business',
  'dealer',
  'seller',
  'vehicle_documents',
  'inspection',
  'ai_inspection',
  'odometer',
  'vin',
  'ownership',
  'registration',
]);

export const verificationStatusEnum = pgEnum('verification_status', [
  'pending',
  'under_review',
  'approved',
  'rejected',
  'expired',
  'completed',
]);

export const verificationRecords = pgTable(
  'verification_records',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id, { onDelete: 'set null' }),
    actorId: uuid('actor_id').references(() => users.id, { onDelete: 'set null' }),
    type: verificationTypeEnum('type').notNull(),
    subtype: varchar('subtype', { length: 100 }),
    status: verificationStatusEnum('status').default('pending').notNull(),
    // AI estimate flag — AI output is never treated as certification.
    aiEstimate: boolean('ai_estimate').default(false).notNull(),
    aiProvider: varchar('ai_provider', { length: 100 }),
    aiModel: varchar('ai_model', { length: 100 }),
    observation: text('observation'),
    findings: jsonb('findings').$type<Record<string, unknown>>().default({}),
    detectedVin: varchar('detected_vin', { length: 17 }),
    detectedOdometer: integer('detected_odometer'),
    reliable: boolean('reliable').default(false).notNull(),
    disclaimer: text('disclaimer'),
    latencyMs: integer('latency_ms'),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    reviewedBy: uuid('reviewed_by').references(() => users.id),
    rejectionReason: text('rejection_reason'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index('verification_records_user_id_idx').on(table.userId),
    vehicleIdIdx: index('verification_records_vehicle_id_idx').on(table.vehicleId),
    actorIdIdx: index('verification_records_actor_id_idx').on(table.actorId),
    typeIdx: index('verification_records_type_idx').on(table.type),
    statusIdx: index('verification_records_status_idx').on(table.status),
    aiEstimateIdx: index('verification_records_ai_estimate_idx').on(table.aiEstimate),
    createdAtIdx: index('verification_records_created_at_idx').on(table.createdAt),
  })
);

export const verificationRecordsRelations = relations(verificationRecords, ({ one }) => ({
  user: one(users, {
    fields: [verificationRecords.userId],
    references: [users.id],
  }),
  vehicle: one(vehicles, {
    fields: [verificationRecords.vehicleId],
    references: [vehicles.id],
  }),
  actor: one(users, {
    fields: [verificationRecords.actorId],
    references: [users.id],
  }),
  reviewer: one(users, {
    fields: [verificationRecords.reviewedBy],
    references: [users.id],
  }),
}));

export const insertVerificationRecordSchema = createInsertSchema(verificationRecords);
export const selectVerificationRecordSchema = createSelectSchema(verificationRecords);
export type VerificationRecord = z.infer<typeof selectVerificationRecordSchema>;
export type NewVerificationRecord = z.infer<typeof insertVerificationRecordSchema>;
