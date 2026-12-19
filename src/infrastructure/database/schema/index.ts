/**
 * Central schema export. Every domain table is registered here so Drizzle
 * can generate migrations and the query client can reference them.
 *
 * Enums that exist in multiple files are exported once from their owning
 * module; duplicates are excluded below.
 */

export * from './01-users';
export * from './02-automotive-catalog';
// 03-vehicles re-exports enums (listingTypeEnum, listingStatusEnum,
// sellerTypeEnum) that already live in 04-listings; export only tables/types.
export {
  vehicles,
  vehicleMedia,
  vehicleDocuments,
  vehicleHistory,
  vehicleMediaRelations,
  vehicleDocumentsRelations,
  vehicleHistoryRelations,
} from './03-vehicles';
export type {
  Vehicle,
  NewVehicle,
  VehicleMedia,
  NewVehicleMedia,
  VehicleDocument,
  NewVehicleDocument,
  VehicleHistory,
  NewVehicleHistory,
} from './03-vehicles';
export * from './04-listings';
export * from './05-inventory';
export * from './06-commerce-sales';
// paymentStatusEnum already exported from 06-commerce-sales; export only
// tables/types from 11-payments.
export {
  payments,
  paymentWebhooks,
  refunds,
  payouts,
  escrowTransactions,
  paymentsRelations,
  paymentWebhooksRelations,
  refundsRelations,
  payoutsRelations,
  escrowTransactionsRelations,
} from './11-payments';
export type {
  Payment,
  NewPayment,
  PaymentWebhook,
  NewPaymentWebhook,
  Refund,
  NewRefund,
  Payout,
  NewPayout,
  EscrowTransaction,
  NewEscrowTransaction,
} from './11-payments';
export * from './12-verification-records';
