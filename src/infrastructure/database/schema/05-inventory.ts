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

export const inventoryStatusEnum = pgEnum('inventory_status', [
  'available',
  'reserved',
  'sold',
  'rented',
  'auction',
  'in_transit',
  'maintenance',
  'offline',
  'archived',
]);

export const inventorySourceEnum = pgEnum('inventory_source', [
  'manual',
  'csv_import',
  'api_sync',
  'dealer_management_system',
  'auction_feed',
  'manufacturer_feed',
  'trade_in',
]);

// =============================================================================
// INVENTORY TABLE
// =============================================================================

export const inventory = pgTable(
  'inventory',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'cascade' })
      .unique(),
    dealerId: uuid('dealer_id')
      .references(() => users.id, { onDelete: 'set null' }),
    branchId: uuid('branch_id'),
    status: inventoryStatusEnum('status').default('available').notNull(),
    source: inventorySourceEnum('source').default('manual').notNull(),
    sourceReference: varchar('source_reference', { length: 255 }),
    // Pricing
    acquisitionCost: decimal('acquisition_cost', { precision: 12, scale: 2 }),
    acquisitionCurrency: varchar('acquisition_currency', { length: 3 }).default('USD'),
    acquisitionDate: timestamp('acquisition_date', { withTimezone: true }),
    reconditioningCost: decimal('reconditioning_cost', { precision: 12, scale: 2 }).default('0'),
    totalInvestment: decimal('total_investment', { precision: 12, scale: 2 }),
    askingPrice: decimal('asking_price', { precision: 12, scale: 2 }),
    minimumPrice: decimal('minimum_price', { precision: 12, scale: 2 }),
    // Dates
    listedAt: timestamp('listed_at', { withTimezone: true }),
    soldAt: timestamp('sold_at', { withTimezone: true }),
    archivedAt: timestamp('archived_at', { withTimezone: true }),
    // Tracking
    daysInInventory: integer('days_in_inventory').default(0).notNull(),
    lastPriceChangeAt: timestamp('last_price_change_at', { withTimezone: true }),
    priceChangeCount: integer('price_change_count').default(0).notNull(),
    viewCount: integer('view_count').default(0).notNull(),
    inquiryCount: integer('inquiry_count').default(0).notNull(),
    testDriveCount: integer('test_drive_count').default(0).notNull(),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    vehicleIdIdx: uniqueIndex('inventory_vehicle_id_idx').on(table.vehicleId),
    dealerIdIdx: index('inventory_dealer_id_idx').on(table.dealerId),
    branchIdIdx: index('inventory_branch_id_idx').on(table.branchId),
    statusIdx: index('inventory_status_idx').on(table.status),
    sourceIdx: index('inventory_source_idx').on(table.source),
    listedAtIdx: index('inventory_listed_at_idx').on(table.listedAt),
    deletedAtIdx: index('inventory_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// INVENTORY IMPORT JOBS TABLE
// =============================================================================

export const importJobStatusEnum = pgEnum('import_job_status', [
  'pending',
  'processing',
  'completed',
  'failed',
  'partial',
  'cancelled',
]);

export const inventoryImportJobs = pgTable(
  'inventory_import_jobs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dealerId: uuid('dealer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    fileSize: integer('file_size').notNull(),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    fileChecksum: varchar('file_checksum', { length: 64 }).notNull(),
    status: importJobStatusEnum('status').default('pending').notNull(),
    totalRows: integer('total_rows').default(0).notNull(),
    processedRows: integer('processed_rows').default(0).notNull(),
    successfulRows: integer('successful_rows').default(0).notNull(),
    failedRows: integer('failed_rows').default(0).notNull(),
    skippedRows: integer('skipped_rows').default(0).notNull(),
    errorSummary: jsonb('error_summary').$type<Record<string, unknown>>().default({}),
    startedAt: timestamp('started_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    dealerIdIdx: index('inventory_import_jobs_dealer_id_idx').on(table.dealerId),
    statusIdx: index('inventory_import_jobs_status_idx').on(table.status),
    createdAtIdx: index('inventory_import_jobs_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// INVENTORY IMPORT ROWS TABLE
// =============================================================================

export const importRowStatusEnum = pgEnum('import_row_status', [
  'pending',
  'processing',
  'success',
  'failed',
  'skipped',
]);

export const inventoryImportRows = pgTable(
  'inventory_import_rows',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    importJobId: uuid('import_job_id')
      .notNull()
      .references(() => inventoryImportJobs.id, { onDelete: 'cascade' }),
    rowNumber: integer('row_number').notNull(),
    rawData: jsonb('raw_data').notNull(),
    status: importRowStatusEnum('status').default('pending').notNull(),
    vehicleId: uuid('vehicle_id').references(() => vehicles.id),
    inventoryId: uuid('inventory_id').references(() => inventory.id),
    errorMessage: text('error_message'),
    errorDetails: jsonb('error_details').$type<Record<string, unknown>>().default({}),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    importJobIdIdx: index('inventory_import_rows_import_job_id_idx').on(table.importJobId),
    statusIdx: index('inventory_import_rows_status_idx').on(table.status),
    vehicleIdIdx: index('inventory_import_rows_vehicle_id_idx').on(table.vehicleId),
    rowNumberIdx: index('inventory_import_rows_row_number_idx').on(table.rowNumber),
  })
);

// =============================================================================
// DEALER BRANCHES TABLE
// =============================================================================

export const dealerBranches = pgTable(
  'dealer_branches',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dealerId: uuid('dealer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 200 }).notNull(),
    code: varchar('code', { length: 50 }),
    addressLine1: varchar('address_line1', { length: 255 }).notNull(),
    addressLine2: varchar('address_line2', { length: 255 }),
    city: varchar('city', { length: 100 }).notNull(),
    state: varchar('state', { length: 100 }).notNull(),
    postalCode: varchar('postal_code', { length: 20 }).notNull(),
    country: varchar('country', { length: 2 }).notNull(),
    phone: varchar('phone', { length: 50 }),
    email: varchar('email', { length: 255 }),
    website: varchar('website', { length: 255 }),
    latitude: decimal('latitude', { precision: 10, scale: 8 }),
    longitude: decimal('longitude', { precision: 11, scale: 8 }),
    timezone: varchar('timezone', { length: 50 }).default('UTC').notNull(),
    operatingHours: jsonb('operating_hours').$type<Record<string, { open: string; close: string; closed: boolean }>>(),
    isActive: boolean('is_active').default(true).notNull(),
    isPrimary: boolean('is_primary').default(false).notNull(),
    services: jsonb('services').$type<string[]>().default([]), // sales, service, parts, body_shop, rental
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    dealerIdIdx: index('dealer_branches_dealer_id_idx').on(table.dealerId),
    codeIdx: index('dealer_branches_code_idx').on(table.code),
    isActiveIdx: index('dealer_branches_is_active_idx').on(table.isActive),
    countryIdx: index('dealer_branches_country_idx').on(table.country),
    deletedAtIdx: index('dealer_branches_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// DEALER EMPLOYEES TABLE
// =============================================================================

export const employeeRoleEnum = pgEnum('employee_role', [
  'owner',
  'general_manager',
  'sales_manager',
  'sales_consultant',
  'finance_manager',
  'service_manager',
  'service_advisor',
  'technician',
  'parts_manager',
  'parts_specialist',
  'inventory_manager',
  'marketing_coordinator',
  'admin',
  'support',
]);

export const employeeStatusEnum = pgEnum('employee_status', [
  'active',
  'inactive',
  'on_leave',
  'terminated',
]);

export const dealerEmployees = pgTable(
  'dealer_employees',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dealerId: uuid('dealer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    branchId: uuid('branch_id').references(() => dealerBranches.id),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'set null' }),
    employeeNumber: varchar('employee_number', { length: 50 }),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    email: varchar('email', { length: 255 }),
    phone: varchar('phone', { length: 50 }),
    role: employeeRoleEnum('role').notNull(),
    status: employeeStatusEnum('status').default('active').notNull(),
    hireDate: timestamp('hire_date', { withTimezone: true }),
    terminationDate: timestamp('termination_date', { withTimezone: true }),
    permissions: jsonb('permissions').$type<string[]>().default([]),
    canManageInventory: boolean('can_manage_inventory').default(false).notNull(),
    canManagePricing: boolean('can_manage_pricing').default(false).notNull(),
    canManageLeads: boolean('can_manage_leads').default(false).notNull(),
    canViewReports: boolean('can_view_reports').default(false).notNull(),
    canManageEmployees: boolean('can_manage_employees').default(false).notNull(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    dealerIdIdx: index('dealer_employees_dealer_id_idx').on(table.dealerId),
    branchIdIdx: index('dealer_employees_branch_id_idx').on(table.branchId),
    userIdIdx: index('dealer_employees_user_id_idx').on(table.userId),
    emailIdx: index('dealer_employees_email_idx').on(table.email),
    employeeNumberIdx: index('dealer_employees_employee_number_idx').on(table.employeeNumber),
    roleIdx: index('dealer_employees_role_idx').on(table.role),
    statusIdx: index('dealer_employees_status_idx').on(table.status),
    deletedAtIdx: index('dealer_employees_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const inventoryRelations = relations(inventory, ({ one }) => ({
  vehicle: one(vehicles, {
    fields: [inventory.vehicleId],
    references: [vehicles.id],
  }),
  dealer: one(users, {
    fields: [inventory.dealerId],
    references: [users.id],
  }),
}));

export const inventoryImportJobsRelations = relations(inventoryImportJobs, ({ one, many }) => ({
  dealer: one(users, {
    fields: [inventoryImportJobs.dealerId],
    references: [users.id],
  }),
  rows: many(inventoryImportRows),
}));

export const inventoryImportRowsRelations = relations(inventoryImportRows, ({ one }) => ({
  importJob: one(inventoryImportJobs, {
    fields: [inventoryImportRows.importJobId],
    references: [inventoryImportJobs.id],
  }),
  vehicle: one(vehicles, {
    fields: [inventoryImportRows.vehicleId],
    references: [vehicles.id],
  }),
  inventory: one(inventory, {
    fields: [inventoryImportRows.inventoryId],
    references: [inventory.id],
  }),
}));

export const dealerBranchesRelations = relations(dealerBranches, ({ one, many }) => ({
  dealer: one(users, {
    fields: [dealerBranches.dealerId],
    references: [users.id],
  }),
  inventory: many(inventory),
  employees: many(dealerEmployees),
}));

export const dealerEmployeesRelations = relations(dealerEmployees, ({ one }) => ({
  dealer: one(users, {
    fields: [dealerEmployees.dealerId],
    references: [users.id],
  }),
  branch: one(dealerBranches, {
    fields: [dealerEmployees.branchId],
    references: [dealerBranches.id],
  }),
  user: one(users, {
    fields: [dealerEmployees.userId],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertInventorySchema = createInsertSchema(inventory);
export const selectInventorySchema = createSelectSchema(inventory);
export type Inventory = z.infer<typeof selectInventorySchema>;
export type NewInventory = z.infer<typeof insertInventorySchema>;

export const insertInventoryImportJobSchema = createInsertSchema(inventoryImportJobs);
export const selectInventoryImportJobSchema = createSelectSchema(inventoryImportJobs);
export type InventoryImportJob = z.infer<typeof selectInventoryImportJobSchema>;
export type NewInventoryImportJob = z.infer<typeof insertInventoryImportJobSchema>;

export const insertInventoryImportRowSchema = createInsertSchema(inventoryImportRows);
export const selectInventoryImportRowSchema = createSelectSchema(inventoryImportRows);
export type InventoryImportRow = z.infer<typeof selectInventoryImportRowSchema>;
export type NewInventoryImportRow = z.infer<typeof insertInventoryImportRowSchema>;

export const insertDealerBranchSchema = createInsertSchema(dealerBranches);
export const selectDealerBranchSchema = createSelectSchema(dealerBranches);
export type DealerBranch = z.infer<typeof selectDealerBranchSchema>;
export type NewDealerBranch = z.infer<typeof insertDealerBranchSchema>;

export const insertDealerEmployeeSchema = createInsertSchema(dealerEmployees);
export const selectDealerEmployeeSchema = createSelectSchema(dealerEmployees);
export type DealerEmployee = z.infer<typeof selectDealerEmployeeSchema>;
export type NewDealerEmployee = z.infer<typeof insertDealerEmployeeSchema>;