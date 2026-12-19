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
import { orders } from './06-commerce-sales';
import { rentalReservations } from './07-commerce-rentals';
import { auctions } from './08-commerce-auctions';
import { leaseContracts } from './09-commerce-leasing-tradein';

// =============================================================================
// ENUMS
// =============================================================================

export const paymentProviderEnum = pgEnum('payment_provider', [
  'stripe',
  'bank_transfer',
  'escrow',
  'crypto',
  'financing',
  'manual',
]);

export const paymentTypeEnum = pgEnum('payment_type', [
  'deposit',
  'full_payment',
  'partial_payment',
  'security_deposit',
  'bid_deposit',
  'booking_deposit',
  'down_payment',
  'monthly_payment',
  'final_payment',
  'refund',
  'fee',
  'commission',
]);

export const paymentStatusEnum = pgEnum('payment_status', [
  'pending',
  'requires_action',
  'processing',
  'authorized',
  'captured',
  'completed',
  'failed',
  'cancelled',
  'refunded',
  'partially_refunded',
  'disputed',
  'expired',
]);

export const refundStatusEnum = pgEnum('refund_status', [
  'pending',
  'processing',
  'completed',
  'failed',
  'cancelled',
]);

export const refundReasonEnum = pgEnum('refund_reason', [
  'cancellation',
  'return',
  'overpayment',
  'duplicate',
  'fraud',
  'dispute',
  'goodwill',
  'adjustment',
  'failed_delivery',
  'not_as_described',
]);

// =============================================================================
// PAYMENTS TABLE
// =============================================================================

export const payments = pgTable(
  'payments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    paymentNumber: varchar('payment_number', { length: 50 }).notNull().unique(),
    // Provider
    provider: paymentProviderEnum('provider').notNull(),
    providerPaymentId: varchar('provider_payment_id', { length: 255 }),
    providerClientSecret: varchar('provider_client_secret', { length: 255 }),
    // Type & Status
    type: paymentTypeEnum('type').notNull(),
    status: paymentStatusEnum('status').default('pending').notNull(),
    // Amounts
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    netAmount: decimal('net_amount', { precision: 12, scale: 2 }),
    feeAmount: decimal('fee_amount', { precision: 10, scale: 2 }).default('0'),
    taxAmount: decimal('tax_amount', { precision: 10, scale: 2 }).default('0'),
    // Related entities (one of these will be set)
    orderId: uuid('order_id').references(() => orders.id, { onDelete: 'set null' }),
    rentalReservationId: uuid('rental_reservation_id').references(() => rentalReservations.id, { onDelete: 'set null' }),
    auctionId: uuid('auction_id').references(() => auctions.id, { onDelete: 'set null' }),
    leaseContractId: uuid('lease_contract_id').references(() => leaseContracts.id, { onDelete: 'set null' }),
    // Parties
    payerId: uuid('payer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    payeeId: uuid('payee_id')
      .references(() => users.id, { onDelete: 'set null' }),
    // Payment method details
    paymentMethodId: varchar('payment_method_id', { length: 255 }),
    paymentMethodType: varchar('payment_method_type', { length: 50 }), // card, bank_transfer, wallet, etc.
    paymentMethodBrand: varchar('payment_method_brand', { length: 50 }),
    paymentMethodLast4: varchar('payment_method_last4', { length: 4 }),
    paymentMethodCountry: varchar('payment_method_country', { length: 2 }),
    // Customer info
    customerEmail: varchar('customer_email', { length: 255 }),
    customerName: varchar('customer_name', { length: 255 }),
    customerPhone: varchar('customer_phone', { length: 50 }),
    billingAddress: jsonb('billing_address').$type<Record<string, unknown>>(),
    // 3DS/Authentication
    requires3ds: boolean('requires_3ds').default(false).notNull(),
    threeDsStatus: varchar('three_ds_status', { length: 50 }),
    threeDsAuthenticatedAt: timestamp('three_ds_authenticated_at', { withTimezone: true }),
    // Timing
    authorizedAt: timestamp('authorized_at', { withTimezone: true }),
    capturedAt: timestamp('captured_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    failureCode: varchar('failure_code', { length: 50 }),
    failureMessage: text('failure_message'),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    cancellationReason: text('cancellation_reason'),
    // Refunds
    refundedAmount: decimal('refunded_amount', { precision: 12, scale: 2 }).default('0'),
    refundCount: integer('refund_count').default(0).notNull(),
    // Idempotency
    idempotencyKey: varchar('idempotency_key', { length: 100 }).unique(),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    paymentNumberIdx: uniqueIndex('payments_payment_number_idx').on(table.paymentNumber),
    providerPaymentIdIdx: index('payments_provider_payment_id_idx').on(table.providerPaymentId),
    idempotencyKeyIdx: uniqueIndex('payments_idempotency_key_idx').on(table.idempotencyKey),
    orderIdIdx: index('payments_order_id_idx').on(table.orderId),
    rentalReservationIdIdx: index('payments_rental_reservation_id_idx').on(table.rentalReservationId),
    auctionIdIdx: index('payments_auction_id_idx').on(table.auctionId),
    leaseContractIdIdx: index('payments_lease_contract_id_idx').on(table.leaseContractId),
    payerIdIdx: index('payments_payer_id_idx').on(table.payerId),
    payeeIdIdx: index('payments_payee_id_idx').on(table.payeeId),
    typeIdx: index('payments_type_idx').on(table.type),
    statusIdx: index('payments_status_idx').on(table.status),
    providerIdx: index('payments_provider_idx').on(table.provider),
    createdAtIdx: index('payments_created_at_idx').on(table.createdAt),
    deletedAtIdx: index('payments_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// PAYMENT WEBHOOKS TABLE
// =============================================================================

export const paymentWebhooks = pgTable(
  'payment_webhooks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    provider: paymentProviderEnum('provider').notNull(),
    providerEventId: varchar('provider_event_id', { length: 255 }).notNull(),
    eventType: varchar('event_type', { length: 100 }).notNull(),
    // Payload
    payload: jsonb('payload').notNull(),
    // Processing
    processed: boolean('processed').default(false).notNull(),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    processingError: text('processing_error'),
    retryCount: integer('retry_count').default(0).notNull(),
    lastRetryAt: timestamp('last_retry_at', { withTimezone: true }),
    // Related payment
    paymentId: uuid('payment_id').references(() => payments.id, { onDelete: 'set null' }),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    providerEventIdIdx: uniqueIndex('payment_webhooks_provider_event_id_idx').on(
      table.provider,
      table.providerEventId
    ),
    eventTypeIdx: index('payment_webhooks_event_type_idx').on(table.eventType),
    processedIdx: index('payment_webhooks_processed_idx').on(table.processed),
    paymentIdIdx: index('payment_webhooks_payment_id_idx').on(table.paymentId),
    createdAtIdx: index('payment_webhooks_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// REFUNDS TABLE
// =============================================================================

export const refunds = pgTable(
  'refunds',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    refundNumber: varchar('refund_number', { length: 50 }).notNull().unique(),
    paymentId: uuid('payment_id')
      .notNull()
      .references(() => payments.id, { onDelete: 'cascade' }),
    // Amount
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    netAmount: decimal('net_amount', { precision: 12, scale: 2 }),
    feeAmount: decimal('fee_amount', { precision: 10, scale: 2 }).default('0'),
    // Reason
    reason: refundReasonEnum('reason').notNull(),
    reasonDescription: text('reason_description'),
    // Status
    status: refundStatusEnum('status').default('pending').notNull(),
    // Provider
    providerRefundId: varchar('provider_refund_id', { length: 255 }),
    // Parties
    initiatedBy: uuid('initiated_by')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    approvedBy: uuid('approved_by').references(() => users.id),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    // Timing
    processedAt: timestamp('processed_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    failureCode: varchar('failure_code', { length: 50 }),
    failureMessage: text('failure_message'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    refundNumberIdx: uniqueIndex('refunds_refund_number_idx').on(table.refundNumber),
    paymentIdIdx: index('refunds_payment_id_idx').on(table.paymentId),
    statusIdx: index('refunds_status_idx').on(table.status),
    initiatedByIdx: index('refunds_initiated_by_idx').on(table.initiatedBy),
    createdAtIdx: index('refunds_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// PAYOUTS TABLE (for marketplace sellers/dealers)
// =============================================================================

export const payoutStatusEnum = pgEnum('payout_status', [
  'pending',
  'scheduled',
  'processing',
  'paid',
  'failed',
  'cancelled',
  'reversed',
]);

export const payouts = pgTable(
  'payouts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    payoutNumber: varchar('payout_number', { length: 50 }).notNull().unique(),
    // Recipient
    recipientId: uuid('recipient_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    // Period
    periodStart: timestamp('period_start', { withTimezone: true }).notNull(),
    periodEnd: timestamp('period_end', { withTimezone: true }).notNull(),
    // Amounts
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    grossAmount: decimal('gross_amount', { precision: 12, scale: 2 }).notNull(),
    feeAmount: decimal('fee_amount', { precision: 10, scale: 2 }).default('0'),
    taxAmount: decimal('tax_amount', { precision: 10, scale: 2 }).default('0'),
    netAmount: decimal('net_amount', { precision: 12, scale: 2 }).notNull(),
    // Related payments
    paymentIds: uuid('payment_ids').array().default([]),
    // Status
    status: payoutStatusEnum('status').default('pending').notNull(),
    // Provider
    provider: paymentProviderEnum('provider').notNull(),
    providerPayoutId: varchar('provider_payout_id', { length: 255 }),
    // Bank details (snapshot at time of payout)
    bankAccountId: varchar('bank_account_id', { length: 255 }),
    bankAccountLast4: varchar('bank_account_last4', { length: 4 }),
    bankName: varchar('bank_name', { length: 100 }),
    // Timing
    scheduledAt: timestamp('scheduled_at', { withTimezone: true }),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    failureCode: varchar('failure_code', { length: 50 }),
    failureMessage: text('failure_message'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    payoutNumberIdx: uniqueIndex('payouts_payout_number_idx').on(table.payoutNumber),
    recipientIdIdx: index('payouts_recipient_id_idx').on(table.recipientId),
    statusIdx: index('payouts_status_idx').on(table.status),
    providerPayoutIdIdx: index('payouts_provider_payout_id_idx').on(table.providerPayoutId),
    periodStartIdx: index('payouts_period_start_idx').on(table.periodStart),
    createdAtIdx: index('payouts_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// ESCROW TRANSACTIONS TABLE
// =============================================================================

export const escrowStatusEnum = pgEnum('escrow_status', [
  'created',
  'funded',
  'held',
  'released',
  'refunded',
  'disputed',
  'cancelled',
  'completed',
]);

export const escrowTransactions = pgTable(
  'escrow_transactions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    escrowNumber: varchar('escrow_number', { length: 50 }).notNull().unique(),
    // Related order
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'restrict' }),
    // Parties
    buyerId: uuid('buyer_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    sellerId: uuid('seller_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    escrowAgentId: uuid('escrow_agent_id').references(() => users.id),
    // Amounts
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
    feeAmount: decimal('fee_amount', { precision: 10, scale: 2 }).default('0'),
    // Status
    status: escrowStatusEnum('status').default('created').notNull(),
    // Conditions
    releaseConditions: jsonb('release_conditions').$type<Record<string, unknown>>().default({}),
    inspectionRequired: boolean('inspection_required').default(true).notNull(),
    titleTransferRequired: boolean('title_transfer_required').default(true).notNull(),
    // Timing
    fundedAt: timestamp('funded_at', { withTimezone: true }),
    inspectionCompletedAt: timestamp('inspection_completed_at', { withTimezone: true }),
    titleTransferredAt: timestamp('title_transferred_at', { withTimezone: true }),
    releasedAt: timestamp('released_at', { withTimezone: true }),
    releasedTo: uuid('released_to').references(() => users.id),
    refundedAt: timestamp('refunded_at', { withTimezone: true }),
    disputedAt: timestamp('disputed_at', { withTimezone: true }),
    disputeResolvedAt: timestamp('dispute_resolved_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    // Dispute
    disputeReason: text('dispute_reason'),
    disputeResolution: text('dispute_resolution'),
    // Metadata
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    escrowNumberIdx: uniqueIndex('escrow_transactions_escrow_number_idx').on(table.escrowNumber),
    orderIdIdx: uniqueIndex('escrow_transactions_order_id_idx').on(table.orderId),
    buyerIdIdx: index('escrow_transactions_buyer_id_idx').on(table.buyerId),
    sellerIdIdx: index('escrow_transactions_seller_id_idx').on(table.sellerId),
    escrowAgentIdIdx: index('escrow_transactions_escrow_agent_id_idx').on(table.escrowAgentId),
    statusIdx: index('escrow_transactions_status_idx').on(table.status),
    createdAtIdx: index('escrow_transactions_created_at_idx').on(table.createdAt),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const paymentsRelations = relations(payments, ({ one, many }) => ({
  order: one(orders, {
    fields: [payments.orderId],
    references: [orders.id],
  }),
  rentalReservation: one(rentalReservations, {
    fields: [payments.rentalReservationId],
    references: [rentalReservations.id],
  }),
  auction: one(auctions, {
    fields: [payments.auctionId],
    references: [auctions.id],
  }),
  leaseContract: one(leaseContracts, {
    fields: [payments.leaseContractId],
    references: [leaseContracts.id],
  }),
  payer: one(users, {
    fields: [payments.payerId],
    references: [users.id],
    relationName: 'payerPayments',
  }),
  payee: one(users, {
    fields: [payments.payeeId],
    references: [users.id],
    relationName: 'payeePayments',
  }),
  refunds: many(refunds),
  webhooks: many(paymentWebhooks),
}));

export const paymentWebhooksRelations = relations(paymentWebhooks, ({ one }) => ({
  payment: one(payments, {
    fields: [paymentWebhooks.paymentId],
    references: [payments.id],
  }),
}));

export const refundsRelations = relations(refunds, ({ one }) => ({
  payment: one(payments, {
    fields: [refunds.paymentId],
    references: [payments.id],
  }),
  initiator: one(users, {
    fields: [refunds.initiatedBy],
    references: [users.id],
  }),
  approver: one(users, {
    fields: [refunds.approvedBy],
    references: [users.id],
  }),
}));

export const payoutsRelations = relations(payouts, ({ one }) => ({
  recipient: one(users, {
    fields: [payouts.recipientId],
    references: [users.id],
  }),
}));

export const escrowTransactionsRelations = relations(escrowTransactions, ({ one }) => ({
  order: one(orders, {
    fields: [escrowTransactions.orderId],
    references: [orders.id],
  }),
  buyer: one(users, {
    fields: [escrowTransactions.buyerId],
    references: [users.id],
  }),
  seller: one(users, {
    fields: [escrowTransactions.sellerId],
    references: [users.id],
  }),
  escrowAgent: one(users, {
    fields: [escrowTransactions.escrowAgentId],
    references: [users.id],
  }),
  releasedTo: one(users, {
    fields: [escrowTransactions.releasedTo],
    references: [users.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertPaymentSchema = createInsertSchema(payments);
export const selectPaymentSchema = createSelectSchema(payments);
export type Payment = z.infer<typeof selectPaymentSchema>;
export type NewPayment = z.infer<typeof insertPaymentSchema>;

export const insertPaymentWebhookSchema = createInsertSchema(paymentWebhooks);
export const selectPaymentWebhookSchema = createSelectSchema(paymentWebhooks);
export type PaymentWebhook = z.infer<typeof selectPaymentWebhookSchema>;
export type NewPaymentWebhook = z.infer<typeof insertPaymentWebhookSchema>;

export const insertRefundSchema = createInsertSchema(refunds);
export const selectRefundSchema = createSelectSchema(refunds);
export type Refund = z.infer<typeof selectRefundSchema>;
export type NewRefund = z.infer<typeof insertRefundSchema>;

export const insertPayoutSchema = createInsertSchema(payouts);
export const selectPayoutSchema = createSelectSchema(payouts);
export type Payout = z.infer<typeof selectPayoutSchema>;
export type NewPayout = z.infer<typeof insertPayoutSchema>;

export const insertEscrowTransactionSchema = createInsertSchema(escrowTransactions);
export const selectEscrowTransactionSchema = createSelectSchema(escrowTransactions);
export type EscrowTransaction = z.infer<typeof selectEscrowTransactionSchema>;
export type NewEscrowTransaction = z.infer<typeof insertEscrowTransactionSchema>;