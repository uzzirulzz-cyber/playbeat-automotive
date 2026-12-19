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

export const orderStatusEnum = pgEnum('order_status', [
  'draft',
  'pending',
  'confirmed',
  'payment_pending',
  'payment_authorized',
  'payment_captured',
  'payment_failed',
  'payment_refunded',
  'transfer_pending',
  'transfer_initiated',
  'transfer_completed',
  'completed',
  'cancelled',
  'disputed',
  'refunded',
]);

export const orderTypeEnum = pgEnum('order_type', [
  'sale',
  'rental',
  'auction_win',
  'lease',
  'trade_in',
]);

export const paymentStatusEnum = pgEnum('payment_status', [
  'pending',
  'authorized',
  'captured',
  'failed',
  'refunded',
  'partially_refunded',
  'voided',
  'disputed',
]);

export const paymentMethodEnum = pgEnum('payment_method', [
  'stripe',
  'bank_transfer',
  'escrow',
  'cash',
  'check',
  'crypto',
  'financing',
  'trade_in_credit',
]);

export const transferStatusEnum = pgEnum('transfer_status', [
  'pending',
  'documents_preparing',
  'documents_ready',
  'buyer_signed',
  'seller_signed',
  'submitted_to_authority',
  'approved',
  'completed',
  'rejected',
  'cancelled',
]);

export const documentStatusEnum = pgEnum('document_status', [
  'pending',
  'generated',
  'sent_for_signature',
  'signed',
  'completed',
  'rejected',
  'expired',
]);

// =============================================================================
// ORDERS TABLE
// =============================================================================

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
    type: orderTypeEnum('type').notNull(),
    status: orderStatusEnum('status').default('draft').notNull(),
    // Parties
    buyerId: uuid('buyer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    sellerId: uuid('seller_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    // Vehicle & Listing
    vehicleId: uuid('vehicle_id')
      .notNull()
      .references(() => vehicles.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id')
      .references(() => listings.id, { onDelete: 'set null' }),
    // Pricing
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    vehiclePrice: decimal('vehicle_price', { precision: 12, scale: 2 }).notNull(),
    depositAmount: decimal('deposit_amount', { precision: 12, scale: 2 }).default('0'),
    taxAmount: decimal('tax_amount', { precision: 12, scale: 2 }).default('0'),
    feeAmount: decimal('fee_amount', { precision: 12, scale: 2 }).default('0'),
    discountAmount: decimal('discount_amount', { precision: 12, scale: 2 }).default('0'),
    totalAmount: decimal('total_amount', { precision: 12, scale: 2 }).notNull(),
    amountPaid: decimal('amount_paid', { precision: 12, scale: 2 }).default('0'),
    amountRefunded: decimal('amount_refunded', { precision: 12, scale: 2 }).default('0'),
    // Payment
    paymentMethod: paymentMethodEnum('payment_method'),
    paymentReference: varchar('payment_reference', { length: 255 }),
    paymentStatus: paymentStatusEnum('payment_status').default('pending'),
    paymentAuthorizedAt: timestamp('payment_authorized_at', { withTimezone: true }),
    paymentCapturedAt: timestamp('payment_captured_at', { withTimezone: true }),
    // Transfer
    transferStatus: transferStatusEnum('transfer_status').default('pending'),
    transferReference: varchar('transfer_reference', { length: 255 }),
    transferInitiatedAt: timestamp('transfer_initiated_at', { withTimezone: true }),
    transferCompletedAt: timestamp('transfer_completed_at', { withTimezone: true }),
    // Delivery
    deliveryType: varchar('delivery_type', { length: 50 }),
    deliveryAddress: jsonb('delivery_address').$type<Record<string, unknown>>(),
    deliveryCost: decimal('delivery_cost', { precision: 10, scale: 2 }).default('0'),
    deliveryScheduledAt: timestamp('delivery_scheduled_at', { withTimezone: true }),
    deliveryCompletedAt: timestamp('delivery_completed_at', { withTimezone: true }),
    // Dates
    confirmedAt: timestamp('confirmed_at', { withTimezone: true }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    // Terms
    termsAcceptedAt: timestamp('terms_accepted_at', { withTimezone: true }),
    termsVersion: varchar('terms_version', { length: 20 }),
    buyerNotes: text('buyer_notes'),
    sellerNotes: text('seller_notes'),
    internalNotes: text('internal_notes'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    orderNumberIdx: uniqueIndex('orders_order_number_idx').on(table.orderNumber),
    buyerIdIdx: index('orders_buyer_id_idx').on(table.buyerId),
    sellerIdIdx: index('orders_seller_id_idx').on(table.sellerId),
    vehicleIdIdx: index('orders_vehicle_id_idx').on(table.vehicleId),
    listingIdIdx: index('orders_listing_id_idx').on(table.listingId),
    typeIdx: index('orders_type_idx').on(table.type),
    statusIdx: index('orders_status_idx').on(table.status),
    paymentStatusIdx: index('orders_payment_status_idx').on(table.paymentStatus),
    transferStatusIdx: index('orders_transfer_status_idx').on(table.transferStatus),
    createdAtIdx: index('orders_created_at_idx').on(table.createdAt),
    deletedAtIdx: index('orders_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// ORDER ITEMS TABLE (for additional products/services)
// =============================================================================

export const orderItemTypeEnum = pgEnum('order_item_type', [
  'vehicle',
  'warranty',
  'insurance',
  'service_package',
  'accessory',
  'delivery',
  'inspection',
  'registration',
  'financing',
  'trade_in',
  'fee',
  'tax',
]);

export const orderItems = pgTable(
  'order_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'cascade' }),
    type: orderItemTypeEnum('type').notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    quantity: integer('quantity').default(1).notNull(),
    unitPrice: decimal('unit_price', { precision: 12, scale: 2 }).notNull(),
    totalPrice: decimal('total_price', { precision: 12, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    taxRate: decimal('tax_rate', { precision: 5, scale: 2 }).default('0'),
    taxAmount: decimal('tax_amount', { precision: 12, scale: 2 }).default('0'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    orderIdIdx: index('order_items_order_id_idx').on(table.orderId),
    typeIdx: index('order_items_type_idx').on(table.type),
  })
);

// =============================================================================
// ORDER DOCUMENTS TABLE
// =============================================================================

export const orderDocumentTypeEnum = pgEnum('order_document_type', [
  'purchase_agreement',
  'bill_of_sale',
  'title_transfer',
  'registration_application',
  'loan_agreement',
  'lease_agreement',
  'rental_agreement',
  'auction_terms',
  'trade_in_agreement',
  'inspection_report',
  'condition_report',
  'delivery_receipt',
  'warranty_certificate',
  'insurance_policy',
  'power_of_attorney',
  'export_declaration',
  'import_declaration',
  'customs_form',
  'certificate_of_origin',
  'other',
]);

export const orderDocuments = pgTable(
  'order_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'cascade' }),
    type: orderDocumentTypeEnum('type').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    fileUrl: varchar('file_url', { length: 500 }),
    fileSize: integer('file_size'),
    mimeType: varchar('mime_type', { length: 100 }),
    status: documentStatusEnum('status').default('pending').notNull(),
    // Signatures
    buyerSignedAt: timestamp('buyer_signed_at', { withTimezone: true }),
    buyerSignatureUrl: varchar('buyer_signature_url', { length: 500 }),
    sellerSignedAt: timestamp('seller_signed_at', { withTimezone: true }),
    sellerSignatureUrl: varchar('seller_signature_url', { length: 500 }),
    witnessSignedAt: timestamp('witness_signed_at', { withTimezone: true }),
    witnessSignatureUrl: varchar('witness_signature_url', { length: 500 }),
    // Authority submission
    submittedToAuthorityAt: timestamp('submitted_to_authority_at', { withTimezone: true }),
    authorityReference: varchar('authority_reference', { length: 100 }),
    authorityApprovedAt: timestamp('authority_approved_at', { withTimezone: true }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    orderIdIdx: index('order_documents_order_id_idx').on(table.orderId),
    typeIdx: index('order_documents_type_idx').on(table.type),
    statusIdx: index('order_documents_status_idx').on(table.status),
  })
);

// =============================================================================
// ORDER STATUS HISTORY TABLE
// =============================================================================

export const orderStatusHistory = pgTable(
  'order_status_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'cascade' }),
    fromStatus: orderStatusEnum('from_status'),
    toStatus: orderStatusEnum('to_status').notNull(),
    changedBy: uuid('changed_by').references(() => users.id),
    reason: varchar('reason', { length: 255 }),
    notes: text('notes'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    orderIdIdx: index('order_status_history_order_id_idx').on(table.orderId),
    createdAtIdx: index('order_status_history_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const ordersRelations = relations(orders, ({ one, many }) => ({
  buyer: one(users, {
    fields: [orders.buyerId],
    references: [users.id],
    relationName: 'buyerOrders',
  }),
  seller: one(users, {
    fields: [orders.sellerId],
    references: [users.id],
    relationName: 'sellerOrders',
  }),
  vehicle: one(vehicles, {
    fields: [orders.vehicleId],
    references: [vehicles.id],
  }),
  listing: one(listings, {
    fields: [orders.listingId],
    references: [listings.id],
  }),
  items: many(orderItems),
  documents: many(orderDocuments),
  statusHistory: many(orderStatusHistory),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
}));

export const orderDocumentsRelations = relations(orderDocuments, ({ one }) => ({
  order: one(orders, {
    fields: [orderDocuments.orderId],
    references: [orders.id],
  }),
}));

export const orderStatusHistoryRelations = relations(orderStatusHistory, ({ one }) => ({
  order: one(orders, {
    fields: [orderStatusHistory.orderId],
    references: [orders.id],
  }),
  changedBy: one(users, {
    fields: [orderStatusHistory.changedBy],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertOrderSchema = createInsertSchema(orders);
export const selectOrderSchema = createSelectSchema(orders);
export type Order = z.infer<typeof selectOrderSchema>;
export type NewOrder = z.infer<typeof insertOrderSchema>;

export const insertOrderItemSchema = createInsertSchema(orderItems);
export const selectOrderItemSchema = createSelectSchema(orderItems);
export type OrderItem = z.infer<typeof selectOrderItemSchema>;
export type NewOrderItem = z.infer<typeof insertOrderItemSchema>;

export const insertOrderDocumentSchema = createInsertSchema(orderDocuments);
export const selectOrderDocumentSchema = createSelectSchema(orderDocuments);
export type OrderDocument = z.infer<typeof selectOrderDocumentSchema>;
export type NewOrderDocument = z.infer<typeof insertOrderDocumentSchema>;

export const insertOrderStatusHistorySchema = createInsertSchema(orderStatusHistory);
export const selectOrderStatusHistorySchema = createSelectSchema(orderStatusHistory);
export type OrderStatusHistory = z.infer<typeof selectOrderStatusHistorySchema>;
export type NewOrderStatusHistory = z.infer<typeof insertOrderStatusHistorySchema>;