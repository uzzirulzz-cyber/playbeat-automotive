CREATE TYPE "public"."kyc_status" AS ENUM('not_started', 'pending', 'under_review', 'approved', 'rejected', 'expired');--> statement-breakpoint
CREATE TYPE "public"."user_document_status" AS ENUM('pending', 'under_review', 'approved', 'rejected', 'expired');--> statement-breakpoint
CREATE TYPE "public"."user_document_type" AS ENUM('passport', 'national_id', 'drivers_license', 'utility_bill', 'bank_statement', 'business_registration', 'tax_certificate', 'dealer_license', 'import_license', 'export_license', 'insurance_certificate', 'vehicle_registration', 'vehicle_title', 'inspection_certificate', 'other');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('user', 'seller', 'dealer', 'merchant', 'admin', 'super_admin', 'compliance_officer', 'financial_operator', 'moderator', 'support_agent', 'regional_admin');--> statement-breakpoint
CREATE TYPE "public"."user_status" AS ENUM('pending_verification', 'active', 'suspended', 'banned', 'deleted');--> statement-breakpoint
CREATE TYPE "public"."verification_level" AS ENUM('none', 'registered', 'identity_verified', 'documents_verified', 'inspection_verified', 'dealer_verified', 'institutional_verified');--> statement-breakpoint
CREATE TYPE "public"."body_type" AS ENUM('sedan', 'coupe', 'convertible', 'hatchback', 'wagon', 'suv', 'crossover', 'pickup', 'van', 'minivan', 'limousine', 'roadster', 'grand_tourer', 'supercar', 'hypercar', 'off_road', 'armored', 'chauffeur', 'classic', 'vintage', 'collector', 'modified', 'super_sport', 'naked', 'adventure', 'touring', 'cruiser', 'cafe_racer', 'scrambler', 'enduro', 'motocross', 'dirt_bike', 'scooter', 'maxi_scooter', 'moped', 'classic_motorcycle', 'vintage_motorcycle', 'custom_motorcycle', 'racing_motorcycle', 'three_wheel', 'trike', 'light_commercial', 'heavy_duty_truck', 'tractor_unit', 'semi_trailer', 'cargo_truck', 'refrigerated_truck', 'tanker', 'dump_truck', 'concrete_mixer', 'bus', 'coach', 'minibus', 'delivery_van', 'ambulance', 'fire_engine', 'recovery_vehicle', 'construction_vehicle', 'agricultural_vehicle', 'tractor', 'specialized_industrial', 'atv', 'utv', 'quad_bike', 'golf_cart', 'snowmobile', 'motorhome', 'campervan', 'caravan', 'off_road_recreational', 'competition_vehicle', 'track_car', 'racing_kart');--> statement-breakpoint
CREATE TYPE "public"."drivetrain" AS ENUM('fwd', 'rwd', 'awd', '4wd', 'front_engine_rwd', 'front_engine_fwd', 'mid_engine_rwd', 'rear_engine_rwd');--> statement-breakpoint
CREATE TYPE "public"."engine_config" AS ENUM('inline_2', 'inline_3', 'inline_4', 'inline_5', 'inline_6', 'v4', 'v6', 'v8', 'v10', 'v12', 'v16', 'flat_2', 'flat_4', 'flat_6', 'flat_8', 'flat_12', 'rotary', 'electric', 'twin_electric', 'triple_electric', 'quad_electric');--> statement-breakpoint
CREATE TYPE "public"."fuel_type" AS ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'plug_in_hybrid', 'hydrogen', 'cng', 'lpg', 'ethanol', 'biodiesel', 'flex_fuel');--> statement-breakpoint
CREATE TYPE "public"."market_region" AS ENUM('global', 'north_america', 'south_america', 'europe', 'middle_east', 'africa', 'asia_pacific', 'china', 'japan', 'korea', 'india', 'australia', 'new_zealand', 'gcc', 'asean', 'eu', 'efta', 'nafta', 'usmca');--> statement-breakpoint
CREATE TYPE "public"."registration_status" AS ENUM('registered', 'unregistered', 'export_only', 'race_only', 'show_only', 'expired', 'suspended');--> statement-breakpoint
CREATE TYPE "public"."transmission_type" AS ENUM('manual', 'automatic', 'cvt', 'dual_clutch', 'automated_manual', 'single_speed', 'semi_automatic');--> statement-breakpoint
CREATE TYPE "public"."vehicle_attribute_type" AS ENUM('string', 'number', 'boolean', 'decimal', 'json', 'enum');--> statement-breakpoint
CREATE TYPE "public"."vehicle_category" AS ENUM('passenger_automobile', 'motorcycle', 'commercial_vehicle', 'recreational_vehicle', 'automotive_component');--> statement-breakpoint
CREATE TYPE "public"."vehicle_condition" AS ENUM('new', 'used', 'certified_pre_owned', 'restored', 'classic', 'vintage', 'damaged', 'salvage', 'non_running', 'for_parts');--> statement-breakpoint
CREATE TYPE "public"."media_type" AS ENUM('photo', 'video', '360_view', 'document', 'brochure', 'window_sticker', 'build_sheet', 'inspection_report', 'history_report');--> statement-breakpoint
CREATE TYPE "public"."ownership_type" AS ENUM('clear_title', 'financed', 'leased', 'salvage', 'rebuilt', 'lien', 'export_only', 'race_only', 'parts_only');--> statement-breakpoint
CREATE TYPE "public"."transmission" AS ENUM('manual', 'automatic', 'cvt', 'dual_clutch', 'automated_manual', 'single_speed', 'semi_automatic');--> statement-breakpoint
CREATE TYPE "public"."vehicle_document_type" AS ENUM('registration', 'title', 'inspection_certificate', 'emissions_certificate', 'insurance', 'service_record', 'warranty', 'recall_notice', 'export_certificate', 'import_permit', 'customs_declaration', 'bill_of_lading', 'certificate_of_origin', 'manufacturer_certificate', 'dealer_invoice', 'purchase_agreement', 'lien_release', 'power_of_attorney', 'other');--> statement-breakpoint
CREATE TYPE "public"."vehicle_history_event_type" AS ENUM('registration', 'title_transfer', 'accident', 'damage', 'repair', 'service', 'inspection', 'emissions_test', 'recall', 'theft', 'recovery', 'export', 'import', 'auction', 'rental', 'lease', 'fleet_assignment', 'ownership_change', 'mileage_record', 'modification');--> statement-breakpoint
CREATE TYPE "public"."delivery_type" AS ENUM('pickup', 'delivery', 'shipping', 'transport', 'any');--> statement-breakpoint
CREATE TYPE "public"."deposit_type" AS ENUM('none', 'fixed', 'percentage', 'refundable', 'non_refundable');--> statement-breakpoint
CREATE TYPE "public"."inquiry_status" AS ENUM('new', 'responded', 'negotiating', 'offer_made', 'offer_accepted', 'offer_rejected', 'closed', 'spam');--> statement-breakpoint
CREATE TYPE "public"."listing_status" AS ENUM('draft', 'pending_review', 'published', 'reserved', 'payment_pending', 'paid', 'transfer_pending', 'completed', 'cancelled', 'rejected', 'expired', 'suspended', 'disputed');--> statement-breakpoint
CREATE TYPE "public"."listing_type" AS ENUM('sale', 'rental', 'auction', 'lease', 'trade_in', 'exchange');--> statement-breakpoint
CREATE TYPE "public"."offer_status" AS ENUM('pending', 'accepted', 'rejected', 'countered', 'expired', 'withdrawn', 'completed');--> statement-breakpoint
CREATE TYPE "public"."price_type" AS ENUM('fixed', 'negotiable', 'make_offer', 'auction', 'rental_daily', 'rental_weekly', 'rental_monthly', 'lease_monthly');--> statement-breakpoint
CREATE TYPE "public"."seller_type" AS ENUM('private', 'dealer', 'manufacturer', 'auction_house', 'fleet_operator', 'rental_company', 'leasing_company', 'exporter', 'importer', 'government', 'insurance');--> statement-breakpoint
CREATE TYPE "public"."employee_role" AS ENUM('owner', 'general_manager', 'sales_manager', 'sales_consultant', 'finance_manager', 'service_manager', 'service_advisor', 'technician', 'parts_manager', 'parts_specialist', 'inventory_manager', 'marketing_coordinator', 'admin', 'support');--> statement-breakpoint
CREATE TYPE "public"."employee_status" AS ENUM('active', 'inactive', 'on_leave', 'terminated');--> statement-breakpoint
CREATE TYPE "public"."import_job_status" AS ENUM('pending', 'processing', 'completed', 'failed', 'partial', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."import_row_status" AS ENUM('pending', 'processing', 'success', 'failed', 'skipped');--> statement-breakpoint
CREATE TYPE "public"."inventory_source" AS ENUM('manual', 'csv_import', 'api_sync', 'dealer_management_system', 'auction_feed', 'manufacturer_feed', 'trade_in');--> statement-breakpoint
CREATE TYPE "public"."inventory_status" AS ENUM('available', 'reserved', 'sold', 'rented', 'auction', 'in_transit', 'maintenance', 'offline', 'archived');--> statement-breakpoint
CREATE TYPE "public"."document_status" AS ENUM('pending', 'generated', 'sent_for_signature', 'signed', 'completed', 'rejected', 'expired');--> statement-breakpoint
CREATE TYPE "public"."order_document_type" AS ENUM('purchase_agreement', 'bill_of_sale', 'title_transfer', 'registration_application', 'loan_agreement', 'lease_agreement', 'rental_agreement', 'auction_terms', 'trade_in_agreement', 'inspection_report', 'condition_report', 'delivery_receipt', 'warranty_certificate', 'insurance_policy', 'power_of_attorney', 'export_declaration', 'import_declaration', 'customs_form', 'certificate_of_origin', 'other');--> statement-breakpoint
CREATE TYPE "public"."order_item_type" AS ENUM('vehicle', 'warranty', 'insurance', 'service_package', 'accessory', 'delivery', 'inspection', 'registration', 'financing', 'trade_in', 'fee', 'tax');--> statement-breakpoint
CREATE TYPE "public"."order_status" AS ENUM('draft', 'pending', 'confirmed', 'payment_pending', 'payment_authorized', 'payment_captured', 'payment_failed', 'payment_refunded', 'transfer_pending', 'transfer_initiated', 'transfer_completed', 'completed', 'cancelled', 'disputed', 'refunded');--> statement-breakpoint
CREATE TYPE "public"."order_type" AS ENUM('sale', 'rental', 'auction_win', 'lease', 'trade_in');--> statement-breakpoint
CREATE TYPE "public"."payment_method" AS ENUM('stripe', 'bank_transfer', 'escrow', 'cash', 'check', 'crypto', 'financing', 'trade_in_credit');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('pending', 'authorized', 'captured', 'failed', 'refunded', 'partially_refunded', 'voided', 'disputed');--> statement-breakpoint
CREATE TYPE "public"."transfer_status" AS ENUM('pending', 'documents_preparing', 'documents_ready', 'buyer_signed', 'seller_signed', 'submitted_to_authority', 'approved', 'completed', 'rejected', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."condition_report_type" AS ENUM('pickup', 'return', 'damage', 'interim');--> statement-breakpoint
CREATE TYPE "public"."fuel_policy" AS ENUM('full_to_full', 'full_to_empty', 'prepaid', 'free_fuel');--> statement-breakpoint
CREATE TYPE "public"."rental_extension_status" AS ENUM('requested', 'approved', 'rejected', 'cancelled', 'completed');--> statement-breakpoint
CREATE TYPE "public"."rental_period_unit" AS ENUM('hour', 'day', 'week', 'month');--> statement-breakpoint
CREATE TYPE "public"."rental_status" AS ENUM('draft', 'pending', 'confirmed', 'active', 'pickup_scheduled', 'picked_up', 'in_progress', 'return_scheduled', 'returned', 'completed', 'cancelled', 'disputed', 'extended', 'overdue');--> statement-breakpoint
CREATE TYPE "public"."auction_status" AS ENUM('draft', 'scheduled', 'registration_open', 'registration_closed', 'live', 'paused', 'ended', 'settled', 'cancelled', 'disputed');--> statement-breakpoint
CREATE TYPE "public"."auction_type" AS ENUM('ascending', 'reserve', 'no_reserve', 'sealed_bid', 'dealer_only', 'collector', 'fleet_liquidation', 'salvage', 'government');--> statement-breakpoint
CREATE TYPE "public"."bid_event_type" AS ENUM('bid_placed', 'bid_acknowledged', 'bid_outbid', 'bid_winning', 'bid_lost', 'bid_cancelled', 'bid_invalidated', 'proxy_bid_created', 'proxy_bid_executed', 'anti_sniping_triggered', 'auction_extended', 'auction_ended', 'winner_determined', 'settlement_started', 'settlement_completed');--> statement-breakpoint
CREATE TYPE "public"."bid_status" AS ENUM('pending', 'active', 'outbid', 'winning', 'won', 'lost', 'cancelled', 'invalid');--> statement-breakpoint
CREATE TYPE "public"."bidder_status" AS ENUM('pending_verification', 'approved', 'rejected', 'suspended', 'withdrawn');--> statement-breakpoint
CREATE TYPE "public"."lease_payment_status" AS ENUM('scheduled', 'due', 'paid', 'partial', 'late', 'missed', 'waived', 'refunded');--> statement-breakpoint
CREATE TYPE "public"."lease_status" AS ENUM('draft', 'pending_approval', 'approved', 'active', 'early_termination', 'completed', 'cancelled', 'defaulted', 'transferred');--> statement-breakpoint
CREATE TYPE "public"."lease_term_unit" AS ENUM('month', 'year');--> statement-breakpoint
CREATE TYPE "public"."lease_type" AS ENUM('personal', 'business', 'operating', 'finance', 'subscription', 'fleet', 'commercial', 'lease_to_own');--> statement-breakpoint
CREATE TYPE "public"."payment_frequency" AS ENUM('monthly', 'quarterly', 'semi_annually', 'annually');--> statement-breakpoint
CREATE TYPE "public"."trade_in_offer_status" AS ENUM('pending', 'accepted', 'rejected', 'countered', 'expired', 'withdrawn');--> statement-breakpoint
CREATE TYPE "public"."trade_in_status" AS ENUM('requested', 'valuation_pending', 'valuation_complete', 'offer_made', 'offer_accepted', 'offer_rejected', 'counter_offer', 'inspection_scheduled', 'inspection_complete', 'agreed', 'completed', 'cancelled', 'expired');--> statement-breakpoint
CREATE TYPE "public"."trade_in_type" AS ENUM('vehicle_for_vehicle', 'vehicle_for_credit', 'vehicle_for_cash', 'multiple_for_one', 'one_for_multiple');--> statement-breakpoint
CREATE TYPE "public"."customs_status" AS ENUM('not_started', 'documents_preparing', 'submitted', 'under_review', 'inspection_required', 'inspection_scheduled', 'inspection_completed', 'duty_assessed', 'duty_paid', 'cleared', 'rejected', 'held', 'abandoned');--> statement-breakpoint
CREATE TYPE "public"."document_type" AS ENUM('bill_of_lading', 'commercial_invoice', 'packing_list', 'certificate_of_origin', 'export_declaration', 'import_declaration', 'insurance_certificate', 'inspection_certificate', 'emissions_certificate', 'safety_certificate', 'registration_certificate', 'title', 'power_of_attorney', 'customs_bond', 'import_permit', 'export_license', 'hazardous_materials_declaration', 'other');--> statement-breakpoint
CREATE TYPE "public"."incoterm" AS ENUM('EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP');--> statement-breakpoint
CREATE TYPE "public"."shipment_mode" AS ENUM('ro_ro', 'container', 'air_freight', 'land_transport', 'combined');--> statement-breakpoint
CREATE TYPE "public"."shipment_status" AS ENUM('draft', 'quote_requested', 'quote_received', 'booked', 'documents_preparing', 'documents_ready', 'pickup_scheduled', 'picked_up', 'in_transit', 'customs_clearance', 'delivered', 'completed', 'cancelled', 'delayed', 'lost', 'damaged');--> statement-breakpoint
CREATE TYPE "public"."escrow_status" AS ENUM('created', 'funded', 'held', 'released', 'refunded', 'disputed', 'cancelled', 'completed');--> statement-breakpoint
CREATE TYPE "public"."payment_provider" AS ENUM('stripe', 'bank_transfer', 'escrow', 'crypto', 'financing', 'manual');--> statement-breakpoint
CREATE TYPE "public"."payment_type" AS ENUM('deposit', 'full_payment', 'partial_payment', 'security_deposit', 'bid_deposit', 'booking_deposit', 'down_payment', 'monthly_payment', 'final_payment', 'refund', 'fee', 'commission');--> statement-breakpoint
CREATE TYPE "public"."payout_status" AS ENUM('pending', 'scheduled', 'processing', 'paid', 'failed', 'cancelled', 'reversed');--> statement-breakpoint
CREATE TYPE "public"."refund_reason" AS ENUM('cancellation', 'return', 'overpayment', 'duplicate', 'fraud', 'dispute', 'goodwill', 'adjustment', 'failed_delivery', 'not_as_described');--> statement-breakpoint
CREATE TYPE "public"."refund_status" AS ENUM('pending', 'processing', 'completed', 'failed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."verification_status" AS ENUM('pending', 'under_review', 'approved', 'rejected', 'expired', 'completed');--> statement-breakpoint
CREATE TYPE "public"."verification_type" AS ENUM('identity', 'business', 'dealer', 'seller', 'vehicle_documents', 'inspection', 'ai_inspection', 'odometer', 'vin', 'ownership', 'registration');--> statement-breakpoint
CREATE TABLE "user_addresses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"type" varchar(20) NOT NULL,
	"label" varchar(50),
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"company" varchar(200),
	"address_line1" varchar(255) NOT NULL,
	"address_line2" varchar(255),
	"city" varchar(100) NOT NULL,
	"state" varchar(100) NOT NULL,
	"postal_code" varchar(20) NOT NULL,
	"country" varchar(100) NOT NULL,
	"phone" varchar(50),
	"is_default" boolean DEFAULT false NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"verified_by" uuid,
	"latitude" varchar(50),
	"longitude" varchar(50),
	"delivery_instructions" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "user_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"type" "user_document_type" NOT NULL,
	"status" "user_document_status" DEFAULT 'pending' NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"file_url" varchar(500) NOT NULL,
	"file_size" integer NOT NULL,
	"mime_type" varchar(100) NOT NULL,
	"checksum" varchar(64) NOT NULL,
	"issuing_country" varchar(100),
	"issuing_authority" varchar(200),
	"document_number" varchar(100),
	"issued_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" uuid,
	"rejection_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"token" varchar(255) NOT NULL,
	"ip_address" varchar(45),
	"user_agent" text,
	"device_fingerprint" varchar(255),
	"location" jsonb,
	"is_current" boolean DEFAULT false NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_sessions_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255) NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"email_verified_at" timestamp with time zone,
	"phone" varchar(50),
	"phone_verified" boolean DEFAULT false NOT NULL,
	"phone_verified_at" timestamp with time zone,
	"password_hash" varchar(255),
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"display_name" varchar(200),
	"avatar_url" varchar(500),
	"date_of_birth" timestamp with time zone,
	"nationality" varchar(100),
	"residency_country" varchar(100) NOT NULL,
	"preferred_language" varchar(10) DEFAULT 'en' NOT NULL,
	"preferred_currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"timezone" varchar(50) DEFAULT 'UTC' NOT NULL,
	"role" "user_role" DEFAULT 'user' NOT NULL,
	"status" "user_status" DEFAULT 'pending_verification' NOT NULL,
	"verification_level" "verification_level" DEFAULT 'none' NOT NULL,
	"kyc_status" "kyc_status" DEFAULT 'not_started' NOT NULL,
	"kyc_submitted_at" timestamp with time zone,
	"kyc_reviewed_at" timestamp with time zone,
	"kyc_reviewed_by" uuid,
	"kyc_rejection_reason" text,
	"two_factor_enabled" boolean DEFAULT false NOT NULL,
	"two_factor_secret" varchar(255),
	"backup_codes" jsonb,
	"last_login_at" timestamp with time zone,
	"last_login_ip" varchar(45),
	"login_count" integer DEFAULT 0 NOT NULL,
	"failed_login_attempts" integer DEFAULT 0 NOT NULL,
	"locked_until" timestamp with time zone,
	"marketing_consent" boolean DEFAULT false NOT NULL,
	"terms_accepted_at" timestamp with time zone,
	"privacy_policy_accepted_at" timestamp with time zone,
	"referral_code" varchar(20),
	"referred_by" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_referral_code_unique" UNIQUE("referral_code")
);
--> statement-breakpoint
CREATE TABLE "manufacturers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(100) NOT NULL,
	"display_name" varchar(100),
	"short_name" varchar(20),
	"country" varchar(100) NOT NULL,
	"founded_year" integer,
	"headquarters" varchar(200),
	"website" varchar(255),
	"logo_url" varchar(500),
	"logo_dark_url" varchar(500),
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"market_regions" "market_region"[] DEFAULT '{"global"}' NOT NULL,
	"parent_manufacturer_id" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "manufacturers_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "vehicle_attributes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"trim_id" uuid NOT NULL,
	"key" varchar(100) NOT NULL,
	"label" varchar(200) NOT NULL,
	"type" "vehicle_attribute_type" NOT NULL,
	"value" jsonb NOT NULL,
	"unit" varchar(50),
	"description" text,
	"display_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL,
	"is_filterable" boolean DEFAULT false NOT NULL,
	"is_comparable" boolean DEFAULT false NOT NULL,
	"enum_options" jsonb DEFAULT '[]'::jsonb,
	"validation_rules" jsonb DEFAULT '{}'::jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_generations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"model_id" uuid NOT NULL,
	"name" varchar(100) NOT NULL,
	"code" varchar(50),
	"start_year" integer NOT NULL,
	"end_year" integer,
	"description" text,
	"chassis_code" varchar(50),
	"platform_code" varchar(50),
	"is_active" boolean DEFAULT true NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "vehicle_models" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"manufacturer_id" uuid NOT NULL,
	"name" varchar(100) NOT NULL,
	"display_name" varchar(100),
	"category" "vehicle_category" NOT NULL,
	"description" text,
	"start_year" integer NOT NULL,
	"end_year" integer,
	"is_active" boolean DEFAULT true NOT NULL,
	"market_regions" "market_region"[] DEFAULT '{"global"}' NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "vehicle_trims" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"generation_id" uuid NOT NULL,
	"name" varchar(100) NOT NULL,
	"code" varchar(50),
	"body_type" "body_type" NOT NULL,
	"doors" integer,
	"seats" integer NOT NULL,
	"engine_displacement" numeric(5, 2),
	"engine_config" "engine_config",
	"cylinders" integer,
	"horsepower" integer,
	"torque" integer,
	"torque_rpm" integer,
	"horsepower_rpm" integer,
	"redline" integer,
	"compression_ratio" numeric(4, 2),
	"fuel_type" "fuel_type" NOT NULL,
	"fuel_capacity" numeric(5, 2),
	"fuel_consumption_city" numeric(4, 1),
	"fuel_consumption_highway" numeric(4, 1),
	"fuel_consumption_combined" numeric(4, 1),
	"co2_emissions" integer,
	"emissions_standard" varchar(20),
	"battery_capacity" numeric(6, 1),
	"electric_range" integer,
	"charging_ac_power" numeric(5, 1),
	"charging_dc_power" numeric(6, 1),
	"charging_time_ac" integer,
	"charging_time_dc" integer,
	"transmission" "transmission_type" NOT NULL,
	"gears" integer,
	"drivetrain" "drivetrain" NOT NULL,
	"acceleration_0_to_100" numeric(4, 2),
	"acceleration_0_to_60" numeric(4, 2),
	"top_speed" integer,
	"quarter_mile" numeric(5, 2),
	"length" numeric(6, 1),
	"width" numeric(6, 1),
	"height" numeric(6, 1),
	"wheelbase" numeric(6, 1),
	"front_track" numeric(6, 1),
	"rear_track" numeric(6, 1),
	"ground_clearance" numeric(5, 1),
	"curb_weight" integer,
	"gross_weight" integer,
	"max_payload" integer,
	"max_towing_capacity" integer,
	"wheel_size_front" varchar(50),
	"wheel_size_rear" varchar(50),
	"tire_size_front" varchar(50),
	"tire_size_rear" varchar(50),
	"available_exterior_colors" jsonb DEFAULT '[]'::jsonb,
	"available_interior_colors" jsonb DEFAULT '[]'::jsonb,
	"standard_features" jsonb DEFAULT '[]'::jsonb,
	"optional_features" jsonb DEFAULT '[]'::jsonb,
	"safety_features" jsonb DEFAULT '[]'::jsonb,
	"is_active" boolean DEFAULT true NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "vehicle_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"type" "vehicle_document_type" NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"file_url" varchar(500) NOT NULL,
	"file_size" integer NOT NULL,
	"mime_type" varchar(100) NOT NULL,
	"checksum" varchar(64) NOT NULL,
	"issuing_authority" varchar(200),
	"document_number" varchar(100),
	"issued_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"verified_by" uuid,
	"verification_notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"event_type" "vehicle_history_event_type" NOT NULL,
	"event_date" timestamp with time zone NOT NULL,
	"mileage" integer,
	"location" varchar(255),
	"description" text,
	"details" jsonb DEFAULT '{}'::jsonb,
	"source" varchar(100),
	"source_reference" varchar(100),
	"cost" numeric(12, 2),
	"currency" varchar(3) DEFAULT 'USD',
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_by" uuid,
	"verified_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle_media" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"type" "media_type" NOT NULL,
	"url" varchar(500) NOT NULL,
	"thumbnail_url" varchar(500),
	"alt_text" varchar(255),
	"title" varchar(255),
	"description" text,
	"category" varchar(50),
	"display_order" integer DEFAULT 0 NOT NULL,
	"is_primary" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"width" integer,
	"height" integer,
	"file_size" integer,
	"mime_type" varchar(100),
	"duration" integer,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vin" varchar(17),
	"chassis_number" varchar(50),
	"license_plate" varchar(20),
	"license_plate_country" varchar(2),
	"trim_id" uuid NOT NULL,
	"model_year" integer NOT NULL,
	"build_date" timestamp with time zone,
	"exterior_color" varchar(100),
	"interior_color" varchar(100),
	"color_code" varchar(20),
	"trim_code" varchar(50),
	"odometer" integer DEFAULT 0 NOT NULL,
	"odometer_unit" varchar(3) DEFAULT 'km' NOT NULL,
	"odometer_verified" boolean DEFAULT false NOT NULL,
	"odometer_verified_at" timestamp with time zone,
	"odometer_verified_by" uuid,
	"condition" varchar(50) DEFAULT 'used' NOT NULL,
	"condition_grade" varchar(10),
	"accident_history" boolean DEFAULT false NOT NULL,
	"accident_details" text,
	"damage_report" jsonb DEFAULT '{}'::jsonb,
	"ownership_type" "ownership_type" DEFAULT 'clear_title' NOT NULL,
	"registration_status" varchar(50) DEFAULT 'registered' NOT NULL,
	"registration_country" varchar(2),
	"registration_expiry" timestamp with time zone,
	"registered_owner_id" uuid,
	"number_of_owners" integer DEFAULT 1 NOT NULL,
	"service_history" jsonb DEFAULT '[]'::jsonb,
	"last_service_date" timestamp with time zone,
	"next_service_due" timestamp with time zone,
	"has_inspection" boolean DEFAULT false NOT NULL,
	"inspection_id" uuid,
	"inspection_date" timestamp with time zone,
	"inspection_expiry" timestamp with time zone,
	"inspection_grade" varchar(10),
	"location_country" varchar(2) NOT NULL,
	"location_region" varchar(100),
	"location_city" varchar(100),
	"location_address" text,
	"latitude" numeric(10, 8),
	"longitude" numeric(11, 8),
	"is_available" boolean DEFAULT true NOT NULL,
	"availability_notes" text,
	"msrp" numeric(12, 2),
	"invoice_price" numeric(12, 2),
	"market_value" numeric(12, 2),
	"is_export_ready" boolean DEFAULT false NOT NULL,
	"export_documents" jsonb DEFAULT '[]'::jsonb,
	"country_of_origin" varchar(2),
	"custom_attributes" jsonb DEFAULT '{}'::jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "vehicles_vin_unique" UNIQUE("vin")
);
--> statement-breakpoint
CREATE TABLE "listing_favorites" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"listing_id" uuid NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "listing_inquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"listing_id" uuid NOT NULL,
	"buyer_id" uuid NOT NULL,
	"seller_id" uuid NOT NULL,
	"status" "inquiry_status" DEFAULT 'new' NOT NULL,
	"subject" varchar(255),
	"message" text NOT NULL,
	"preferred_contact_method" varchar(50),
	"preferred_contact_time" varchar(50),
	"responded_at" timestamp with time zone,
	"responded_by" uuid,
	"response_message" text,
	"offer_amount" numeric(12, 2),
	"offer_currency" varchar(3) DEFAULT 'USD',
	"offer_message" text,
	"offer_expires_at" timestamp with time zone,
	"offer_status" varchar(50),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "listing_offers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"listing_id" uuid NOT NULL,
	"buyer_id" uuid NOT NULL,
	"seller_id" uuid NOT NULL,
	"inquiry_id" uuid,
	"status" "offer_status" DEFAULT 'pending' NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"deposit_amount" numeric(12, 2),
	"deposit_percentage" numeric(5, 2),
	"message" text,
	"terms" text,
	"expires_at" timestamp with time zone NOT NULL,
	"responded_at" timestamp with time zone,
	"responded_by" uuid,
	"counter_offer_id" uuid,
	"parent_offer_id" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "listing_price_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"listing_id" uuid NOT NULL,
	"price" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"price_type" "price_type" NOT NULL,
	"reason" varchar(100),
	"changed_by" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "listings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"seller_id" uuid NOT NULL,
	"seller_type" "seller_type" NOT NULL,
	"listing_type" "listing_type" NOT NULL,
	"status" "listing_status" DEFAULT 'draft' NOT NULL,
	"title" varchar(200) NOT NULL,
	"description" text NOT NULL,
	"short_description" varchar(500),
	"highlights" jsonb DEFAULT '[]'::jsonb,
	"price_type" "price_type" NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"price" numeric(12, 2) NOT NULL,
	"original_price" numeric(12, 2),
	"minimum_offer" numeric(12, 2),
	"deposit_type" "deposit_type" DEFAULT 'none' NOT NULL,
	"deposit_amount" numeric(12, 2),
	"deposit_percentage" numeric(5, 2),
	"auction_start_at" timestamp with time zone,
	"auction_end_at" timestamp with time zone,
	"reserve_price" numeric(12, 2),
	"minimum_bid_increment" numeric(10, 2),
	"bidder_registration_required" boolean DEFAULT true NOT NULL,
	"bid_deposit_required" boolean DEFAULT false NOT NULL,
	"bid_deposit_amount" numeric(12, 2),
	"anti_sniping_extension" integer DEFAULT 300,
	"rental_minimum_period" integer,
	"rental_maximum_period" integer,
	"rental_period_unit" varchar(20),
	"mileage_allowance" integer,
	"mileage_excess_charge" numeric(8, 2),
	"fuel_policy" varchar(50),
	"driver_age_minimum" integer,
	"license_years_minimum" integer,
	"lease_term_months" integer,
	"lease_mileage_per_year" integer,
	"lease_initial_payment" numeric(12, 2),
	"lease_residual_value" numeric(12, 2),
	"delivery_type" "delivery_type" DEFAULT 'pickup' NOT NULL,
	"delivery_countries" varchar(2)[] DEFAULT '{}',
	"delivery_cost" numeric(10, 2),
	"delivery_timeframe" varchar(100),
	"location_country" varchar(2) NOT NULL,
	"location_region" varchar(100),
	"location_city" varchar(100),
	"location_address" text,
	"latitude" numeric(10, 8),
	"longitude" numeric(11, 8),
	"available_from" timestamp with time zone,
	"available_until" timestamp with time zone,
	"is_available" boolean DEFAULT true NOT NULL,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"verified_by" uuid,
	"verification_notes" text,
	"moderation_status" varchar(50) DEFAULT 'pending' NOT NULL,
	"moderation_notes" text,
	"moderated_at" timestamp with time zone,
	"moderated_by" uuid,
	"slug" varchar(255),
	"meta_title" varchar(255),
	"meta_description" varchar(500),
	"view_count" integer DEFAULT 0 NOT NULL,
	"inquiry_count" integer DEFAULT 0 NOT NULL,
	"offer_count" integer DEFAULT 0 NOT NULL,
	"favorite_count" integer DEFAULT 0 NOT NULL,
	"share_count" integer DEFAULT 0 NOT NULL,
	"published_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "listings_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "dealer_branches" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dealer_id" uuid NOT NULL,
	"name" varchar(200) NOT NULL,
	"code" varchar(50),
	"address_line1" varchar(255) NOT NULL,
	"address_line2" varchar(255),
	"city" varchar(100) NOT NULL,
	"state" varchar(100) NOT NULL,
	"postal_code" varchar(20) NOT NULL,
	"country" varchar(2) NOT NULL,
	"phone" varchar(50),
	"email" varchar(255),
	"website" varchar(255),
	"latitude" numeric(10, 8),
	"longitude" numeric(11, 8),
	"timezone" varchar(50) DEFAULT 'UTC' NOT NULL,
	"operating_hours" jsonb,
	"is_active" boolean DEFAULT true NOT NULL,
	"is_primary" boolean DEFAULT false NOT NULL,
	"services" jsonb DEFAULT '[]'::jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "dealer_employees" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dealer_id" uuid NOT NULL,
	"branch_id" uuid,
	"user_id" uuid,
	"employee_number" varchar(50),
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"email" varchar(255),
	"phone" varchar(50),
	"role" "employee_role" NOT NULL,
	"status" "employee_status" DEFAULT 'active' NOT NULL,
	"hire_date" timestamp with time zone,
	"termination_date" timestamp with time zone,
	"permissions" jsonb DEFAULT '[]'::jsonb,
	"can_manage_inventory" boolean DEFAULT false NOT NULL,
	"can_manage_pricing" boolean DEFAULT false NOT NULL,
	"can_manage_leads" boolean DEFAULT false NOT NULL,
	"can_view_reports" boolean DEFAULT false NOT NULL,
	"can_manage_employees" boolean DEFAULT false NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "inventory" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"dealer_id" uuid,
	"branch_id" uuid,
	"status" "inventory_status" DEFAULT 'available' NOT NULL,
	"source" "inventory_source" DEFAULT 'manual' NOT NULL,
	"source_reference" varchar(255),
	"acquisition_cost" numeric(12, 2),
	"acquisition_currency" varchar(3) DEFAULT 'USD',
	"acquisition_date" timestamp with time zone,
	"reconditioning_cost" numeric(12, 2) DEFAULT '0',
	"total_investment" numeric(12, 2),
	"asking_price" numeric(12, 2),
	"minimum_price" numeric(12, 2),
	"listed_at" timestamp with time zone,
	"sold_at" timestamp with time zone,
	"archived_at" timestamp with time zone,
	"days_in_inventory" integer DEFAULT 0 NOT NULL,
	"last_price_change_at" timestamp with time zone,
	"price_change_count" integer DEFAULT 0 NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	"inquiry_count" integer DEFAULT 0 NOT NULL,
	"test_drive_count" integer DEFAULT 0 NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "inventory_vehicle_id_unique" UNIQUE("vehicle_id")
);
--> statement-breakpoint
CREATE TABLE "inventory_import_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dealer_id" uuid NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"file_size" integer NOT NULL,
	"file_url" varchar(500) NOT NULL,
	"file_checksum" varchar(64) NOT NULL,
	"status" "import_job_status" DEFAULT 'pending' NOT NULL,
	"total_rows" integer DEFAULT 0 NOT NULL,
	"processed_rows" integer DEFAULT 0 NOT NULL,
	"successful_rows" integer DEFAULT 0 NOT NULL,
	"failed_rows" integer DEFAULT 0 NOT NULL,
	"skipped_rows" integer DEFAULT 0 NOT NULL,
	"error_summary" jsonb DEFAULT '{}'::jsonb,
	"started_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inventory_import_rows" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"import_job_id" uuid NOT NULL,
	"row_number" integer NOT NULL,
	"raw_data" jsonb NOT NULL,
	"status" "import_row_status" DEFAULT 'pending' NOT NULL,
	"vehicle_id" uuid,
	"inventory_id" uuid,
	"error_message" text,
	"error_details" jsonb DEFAULT '{}'::jsonb,
	"processed_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"type" "order_document_type" NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"file_url" varchar(500),
	"file_size" integer,
	"mime_type" varchar(100),
	"status" "document_status" DEFAULT 'pending' NOT NULL,
	"buyer_signed_at" timestamp with time zone,
	"buyer_signature_url" varchar(500),
	"seller_signed_at" timestamp with time zone,
	"seller_signature_url" varchar(500),
	"witness_signed_at" timestamp with time zone,
	"witness_signature_url" varchar(500),
	"submitted_to_authority_at" timestamp with time zone,
	"authority_reference" varchar(100),
	"authority_approved_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"type" "order_item_type" NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit_price" numeric(12, 2) NOT NULL,
	"total_price" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"tax_rate" numeric(5, 2) DEFAULT '0',
	"tax_amount" numeric(12, 2) DEFAULT '0',
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"from_status" "order_status",
	"to_status" "order_status" NOT NULL,
	"changed_by" uuid,
	"reason" varchar(255),
	"notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_number" varchar(50) NOT NULL,
	"type" "order_type" NOT NULL,
	"status" "order_status" DEFAULT 'draft' NOT NULL,
	"buyer_id" uuid NOT NULL,
	"seller_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"vehicle_price" numeric(12, 2) NOT NULL,
	"deposit_amount" numeric(12, 2) DEFAULT '0',
	"tax_amount" numeric(12, 2) DEFAULT '0',
	"fee_amount" numeric(12, 2) DEFAULT '0',
	"discount_amount" numeric(12, 2) DEFAULT '0',
	"total_amount" numeric(12, 2) NOT NULL,
	"amount_paid" numeric(12, 2) DEFAULT '0',
	"amount_refunded" numeric(12, 2) DEFAULT '0',
	"payment_method" "payment_method",
	"payment_reference" varchar(255),
	"payment_status" "payment_status" DEFAULT 'pending',
	"payment_authorized_at" timestamp with time zone,
	"payment_captured_at" timestamp with time zone,
	"transfer_status" "transfer_status" DEFAULT 'pending',
	"transfer_reference" varchar(255),
	"transfer_initiated_at" timestamp with time zone,
	"transfer_completed_at" timestamp with time zone,
	"delivery_type" varchar(50),
	"delivery_address" jsonb,
	"delivery_cost" numeric(10, 2) DEFAULT '0',
	"delivery_scheduled_at" timestamp with time zone,
	"delivery_completed_at" timestamp with time zone,
	"confirmed_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"completed_at" timestamp with time zone,
	"terms_accepted_at" timestamp with time zone,
	"terms_version" varchar(20),
	"buyer_notes" text,
	"seller_notes" text,
	"internal_notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "orders_order_number_unique" UNIQUE("order_number")
);
--> statement-breakpoint
CREATE TABLE "rental_agreements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reservation_id" uuid NOT NULL,
	"agreement_number" varchar(50) NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"status" varchar(50) DEFAULT 'draft' NOT NULL,
	"terms" text NOT NULL,
	"special_conditions" text,
	"renter_signed_at" timestamp with time zone,
	"renter_signature_url" varchar(500),
	"renter_ip_address" varchar(45),
	"owner_signed_at" timestamp with time zone,
	"owner_signature_url" varchar(500),
	"owner_ip_address" varchar(45),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rental_agreements_reservation_id_unique" UNIQUE("reservation_id"),
	CONSTRAINT "rental_agreements_agreement_number_unique" UNIQUE("agreement_number")
);
--> statement-breakpoint
CREATE TABLE "rental_availability" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"date" timestamp with time zone NOT NULL,
	"is_available" boolean DEFAULT true NOT NULL,
	"is_blocked" boolean DEFAULT false NOT NULL,
	"blocked_reason" varchar(255),
	"minimum_period" integer DEFAULT 1,
	"maximum_period" integer,
	"price_override" numeric(10, 2),
	"currency" varchar(3) DEFAULT 'USD',
	"notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rental_condition_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reservation_id" uuid NOT NULL,
	"type" "condition_report_type" NOT NULL,
	"report_number" varchar(50) NOT NULL,
	"inspector_id" uuid,
	"inspector_name" varchar(200),
	"odometer" integer NOT NULL,
	"fuel_level" integer,
	"exterior_condition" varchar(50),
	"interior_condition" varchar(50),
	"tire_condition" jsonb,
	"damage_items" jsonb DEFAULT '[]'::jsonb,
	"photos" jsonb DEFAULT '[]'::jsonb,
	"notes" text,
	"renter_acknowledged" boolean DEFAULT false NOT NULL,
	"renter_acknowledged_at" timestamp with time zone,
	"owner_acknowledged" boolean DEFAULT false NOT NULL,
	"owner_acknowledged_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rental_condition_reports_report_number_unique" UNIQUE("report_number")
);
--> statement-breakpoint
CREATE TABLE "rental_extensions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reservation_id" uuid NOT NULL,
	"requested_by" uuid NOT NULL,
	"status" "rental_extension_status" DEFAULT 'requested' NOT NULL,
	"original_end_date" timestamp with time zone NOT NULL,
	"new_end_date" timestamp with time zone NOT NULL,
	"additional_periods" integer NOT NULL,
	"additional_cost" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"reason" text,
	"approved_at" timestamp with time zone,
	"approved_by" uuid,
	"rejected_at" timestamp with time zone,
	"rejected_by" uuid,
	"rejection_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rental_reservations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reservation_number" varchar(50) NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"renter_id" uuid NOT NULL,
	"owner_id" uuid NOT NULL,
	"status" "rental_status" DEFAULT 'draft' NOT NULL,
	"start_date" timestamp with time zone NOT NULL,
	"end_date" timestamp with time zone NOT NULL,
	"period_unit" "rental_period_unit" DEFAULT 'day' NOT NULL,
	"total_periods" integer NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"base_rate" numeric(10, 2) NOT NULL,
	"total_base_price" numeric(12, 2) NOT NULL,
	"discount_amount" numeric(12, 2) DEFAULT '0',
	"tax_amount" numeric(12, 2) DEFAULT '0',
	"fee_amount" numeric(12, 2) DEFAULT '0',
	"delivery_cost" numeric(10, 2) DEFAULT '0',
	"total_price" numeric(12, 2) NOT NULL,
	"amount_paid" numeric(12, 2) DEFAULT '0',
	"amount_refunded" numeric(12, 2) DEFAULT '0',
	"security_deposit" numeric(12, 2) DEFAULT '0',
	"security_deposit_refunded" numeric(12, 2) DEFAULT '0',
	"booking_deposit" numeric(12, 2) DEFAULT '0',
	"mileage_allowance" integer,
	"mileage_excess_charge" numeric(8, 2),
	"fuel_policy" "fuel_policy" DEFAULT 'full_to_full' NOT NULL,
	"driver_age_minimum" integer,
	"license_years_minimum" integer,
	"insurance_included" boolean DEFAULT false NOT NULL,
	"insurance_provider" varchar(100),
	"insurance_policy_number" varchar(100),
	"insurance_expiry" timestamp with time zone,
	"is_chauffeur_included" boolean DEFAULT false NOT NULL,
	"chauffeur_id" uuid,
	"chauffeur_cost" numeric(10, 2) DEFAULT '0',
	"pickup_location" jsonb NOT NULL,
	"return_location" jsonb NOT NULL,
	"pickup_scheduled_at" timestamp with time zone,
	"pickup_completed_at" timestamp with time zone,
	"return_scheduled_at" timestamp with time zone,
	"return_completed_at" timestamp with time zone,
	"extension_count" integer DEFAULT 0 NOT NULL,
	"max_extensions" integer DEFAULT 2 NOT NULL,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"cancellation_fee" numeric(12, 2) DEFAULT '0',
	"terms_accepted_at" timestamp with time zone,
	"terms_version" varchar(20),
	"renter_notes" text,
	"owner_notes" text,
	"internal_notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "rental_reservations_reservation_number_unique" UNIQUE("reservation_number")
);
--> statement-breakpoint
CREATE TABLE "auction_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"status" "bidder_status" DEFAULT 'pending_verification' NOT NULL,
	"identity_verified" boolean DEFAULT false NOT NULL,
	"identity_verified_at" timestamp with time zone,
	"payment_method_verified" boolean DEFAULT false NOT NULL,
	"payment_method_verified_at" timestamp with time zone,
	"deposit_amount" numeric(12, 2) DEFAULT '0',
	"deposit_paid" boolean DEFAULT false NOT NULL,
	"deposit_paid_at" timestamp with time zone,
	"deposit_refunded" boolean DEFAULT false NOT NULL,
	"deposit_refunded_at" timestamp with time zone,
	"deposit_refund_amount" numeric(12, 2) DEFAULT '0',
	"max_bid_amount" numeric(12, 2),
	"bidding_limit_approved_at" timestamp with time zone,
	"bidding_limit_approved_by" uuid,
	"has_placed_bid" boolean DEFAULT false NOT NULL,
	"total_bids_placed" integer DEFAULT 0 NOT NULL,
	"highest_bid_amount" numeric(12, 2) DEFAULT '0',
	"approved_at" timestamp with time zone,
	"approved_by" uuid,
	"rejected_at" timestamp with time zone,
	"rejected_by" uuid,
	"rejection_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "auction_watchers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"notify_on_bid" boolean DEFAULT true NOT NULL,
	"notify_on_outbid" boolean DEFAULT true NOT NULL,
	"notify_on_ending" boolean DEFAULT true NOT NULL,
	"notify_on_ended" boolean DEFAULT true NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "auctions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_number" varchar(50) NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"type" "auction_type" DEFAULT 'ascending' NOT NULL,
	"status" "auction_status" DEFAULT 'draft' NOT NULL,
	"organizer_id" uuid NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"registration_opens_at" timestamp with time zone,
	"registration_closes_at" timestamp with time zone,
	"preview_start_at" timestamp with time zone,
	"preview_end_at" timestamp with time zone,
	"start_at" timestamp with time zone NOT NULL,
	"end_at" timestamp with time zone NOT NULL,
	"actual_end_at" timestamp with time zone,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"starting_bid" numeric(12, 2) NOT NULL,
	"reserve_price" numeric(12, 2),
	"minimum_bid_increment" numeric(10, 2) NOT NULL,
	"buy_now_price" numeric(12, 2),
	"bidder_registration_required" boolean DEFAULT true NOT NULL,
	"bid_deposit_required" boolean DEFAULT false NOT NULL,
	"bid_deposit_amount" numeric(12, 2),
	"bid_deposit_percentage" numeric(5, 2),
	"pre_qualification_required" boolean DEFAULT false NOT NULL,
	"anti_sniping_enabled" boolean DEFAULT true NOT NULL,
	"anti_sniping_extension_seconds" integer DEFAULT 300 NOT NULL,
	"max_extensions" integer DEFAULT 3 NOT NULL,
	"winning_bid_id" uuid,
	"winning_bidder_id" uuid,
	"winning_amount" numeric(12, 2),
	"total_bids" integer DEFAULT 0 NOT NULL,
	"unique_bidders" integer DEFAULT 0 NOT NULL,
	"buyer_premium_percentage" numeric(5, 2) DEFAULT '0',
	"seller_commission_percentage" numeric(5, 2) DEFAULT '0',
	"buyer_premium_amount" numeric(12, 2) DEFAULT '0',
	"seller_commission_amount" numeric(12, 2) DEFAULT '0',
	"settlement_status" varchar(50) DEFAULT 'pending' NOT NULL,
	"settlement_completed_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "auctions_auction_number_unique" UNIQUE("auction_number")
);
--> statement-breakpoint
CREATE TABLE "bid_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_id" uuid NOT NULL,
	"bid_id" uuid,
	"registration_id" uuid,
	"bidder_id" uuid,
	"event_type" "bid_event_type" NOT NULL,
	"description" text,
	"previous_state" jsonb,
	"new_state" jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bids" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_id" uuid NOT NULL,
	"registration_id" uuid NOT NULL,
	"bidder_id" uuid NOT NULL,
	"status" "bid_status" DEFAULT 'pending' NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"is_proxy_bid" boolean DEFAULT false NOT NULL,
	"max_amount" numeric(12, 2),
	"placed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"acknowledged_at" timestamp with time zone,
	"sequence_number" integer NOT NULL,
	"is_winning" boolean DEFAULT false NOT NULL,
	"is_valid" boolean DEFAULT true NOT NULL,
	"invalidation_reason" text,
	"idempotency_key" varchar(100),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bids_idempotency_key_unique" UNIQUE("idempotency_key")
);
--> statement-breakpoint
CREATE TABLE "lease_contracts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contract_number" varchar(50) NOT NULL,
	"lease_product_id" uuid,
	"lessee_id" uuid NOT NULL,
	"lessor_id" uuid NOT NULL,
	"dealer_id" uuid,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"status" "lease_status" DEFAULT 'draft' NOT NULL,
	"type" "lease_type" NOT NULL,
	"term_months" integer NOT NULL,
	"term_unit" "lease_term_unit" DEFAULT 'month' NOT NULL,
	"start_date" timestamp with time zone NOT NULL,
	"end_date" timestamp with time zone NOT NULL,
	"annual_mileage_allowance" integer NOT NULL,
	"total_mileage_allowance" integer NOT NULL,
	"excess_mileage_charge" numeric(8, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"vehicle_value" numeric(12, 2) NOT NULL,
	"down_payment" numeric(12, 2) DEFAULT '0',
	"down_payment_percentage" numeric(5, 2) DEFAULT '0',
	"capitalized_cost" numeric(12, 2) NOT NULL,
	"residual_value" numeric(12, 2) NOT NULL,
	"residual_percentage" numeric(5, 2) NOT NULL,
	"depreciation_amount" numeric(12, 2) NOT NULL,
	"rent_charge" numeric(12, 2) NOT NULL,
	"apr" numeric(5, 2),
	"money_factor" numeric(10, 6),
	"payment_frequency" "payment_frequency" DEFAULT 'monthly' NOT NULL,
	"base_monthly_payment" numeric(12, 2) NOT NULL,
	"tax_monthly_payment" numeric(10, 2) DEFAULT '0',
	"total_monthly_payment" numeric(12, 2) NOT NULL,
	"total_payments" integer NOT NULL,
	"total_of_payments" numeric(12, 2) NOT NULL,
	"acquisition_fee" numeric(10, 2) DEFAULT '0',
	"disposition_fee" numeric(10, 2) DEFAULT '0',
	"documentation_fee" numeric(10, 2) DEFAULT '0',
	"gap_insurance_included" boolean DEFAULT false NOT NULL,
	"gap_insurance_cost" numeric(10, 2) DEFAULT '0',
	"insurance_provider" varchar(100),
	"insurance_policy_number" varchar(100),
	"early_termination_fee" numeric(12, 2),
	"early_termination_formula" text,
	"has_purchase_option" boolean DEFAULT false NOT NULL,
	"purchase_option_price" numeric(12, 2),
	"purchase_option_type" varchar(50),
	"first_payment_date" timestamp with time zone,
	"last_payment_date" timestamp with time zone,
	"signed_at" timestamp with time zone,
	"activated_at" timestamp with time zone,
	"terminated_at" timestamp with time zone,
	"termination_reason" text,
	"completed_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "lease_contracts_contract_number_unique" UNIQUE("contract_number")
);
--> statement-breakpoint
CREATE TABLE "lease_payments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contract_id" uuid NOT NULL,
	"payment_number" integer NOT NULL,
	"due_date" timestamp with time zone NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"status" "lease_payment_status" DEFAULT 'scheduled' NOT NULL,
	"paid_date" timestamp with time zone,
	"paid_amount" numeric(12, 2) DEFAULT '0',
	"late_fee" numeric(10, 2) DEFAULT '0',
	"interest_portion" numeric(12, 2) DEFAULT '0',
	"principal_portion" numeric(12, 2) DEFAULT '0',
	"remaining_balance" numeric(12, 2),
	"payment_reference" varchar(255),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lease_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dealer_id" uuid NOT NULL,
	"name" varchar(200) NOT NULL,
	"description" text,
	"type" "lease_type" NOT NULL,
	"eligible_categories" varchar(50)[] DEFAULT '{}',
	"eligible_brands" uuid[] DEFAULT '{}',
	"min_vehicle_value" numeric(12, 2),
	"max_vehicle_value" numeric(12, 2),
	"max_vehicle_age" integer,
	"min_term_months" integer DEFAULT 12 NOT NULL,
	"max_term_months" integer DEFAULT 60 NOT NULL,
	"min_mileage_per_year" integer DEFAULT 10000 NOT NULL,
	"max_mileage_per_year" integer DEFAULT 30000 NOT NULL,
	"base_rate" numeric(5, 2) NOT NULL,
	"rate_type" varchar(20) DEFAULT 'fixed' NOT NULL,
	"money_factor" numeric(10, 6),
	"acquisition_fee" numeric(10, 2) DEFAULT '0',
	"disposition_fee" numeric(10, 2) DEFAULT '0',
	"early_termination_fee" numeric(10, 2),
	"residual_value_method" varchar(50) DEFAULT 'percentage' NOT NULL,
	"residual_percentage_min" numeric(5, 2),
	"residual_percentage_max" numeric(5, 2),
	"min_credit_score" integer,
	"max_debt_to_income" numeric(5, 2),
	"requires_down_payment" boolean DEFAULT true NOT NULL,
	"min_down_payment_percentage" numeric(5, 2) DEFAULT '0',
	"max_down_payment_percentage" numeric(5, 2) DEFAULT '30',
	"requires_gap_insurance" boolean DEFAULT true NOT NULL,
	"requires_full_coverage" boolean DEFAULT true NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"available_regions" varchar(2)[] DEFAULT '{}',
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "trade_in_offers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"trade_in_request_id" uuid NOT NULL,
	"offered_by" uuid NOT NULL,
	"status" "trade_in_offer_status" DEFAULT 'pending' NOT NULL,
	"offer_value" numeric(12, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"offer_breakdown" jsonb,
	"valid_until" timestamp with time zone NOT NULL,
	"responded_at" timestamp with time zone,
	"responded_by" uuid,
	"counter_offer_id" uuid,
	"parent_offer_id" uuid,
	"notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trade_in_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"request_number" varchar(50) NOT NULL,
	"customer_id" uuid NOT NULL,
	"dealer_id" uuid,
	"desired_vehicle_id" uuid,
	"desired_listing_id" uuid,
	"type" "trade_in_type" DEFAULT 'vehicle_for_credit' NOT NULL,
	"status" "trade_in_status" DEFAULT 'requested' NOT NULL,
	"trade_in_vehicles" jsonb NOT NULL,
	"initial_valuation" numeric(12, 2),
	"initial_valuation_date" timestamp with time zone,
	"initial_valuation_method" varchar(50),
	"inspection_scheduled_at" timestamp with time zone,
	"inspection_completed_at" timestamp with time zone,
	"inspector_id" uuid,
	"inspection_report_id" uuid,
	"final_valuation" numeric(12, 2),
	"final_valuation_date" timestamp with time zone,
	"final_valuation_breakdown" jsonb,
	"dealer_offer" numeric(12, 2),
	"dealer_offer_date" timestamp with time zone,
	"dealer_offer_expires_at" timestamp with time zone,
	"customer_counter_offer" numeric(12, 2),
	"customer_counter_offer_date" timestamp with time zone,
	"agreed_value" numeric(12, 2),
	"agreed_at" timestamp with time zone,
	"settlement_type" varchar(50),
	"difference_amount" numeric(12, 2),
	"difference_currency" varchar(3) DEFAULT 'USD',
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "trade_in_requests_request_number_unique" UNIQUE("request_number")
);
--> statement-breakpoint
CREATE TABLE "customs_clearances" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"shipping_order_id" uuid NOT NULL,
	"status" "customs_status" DEFAULT 'not_started' NOT NULL,
	"broker_id" uuid,
	"broker_reference" varchar(100),
	"hs_code" varchar(20),
	"hs_description" text,
	"customs_value" numeric(12, 2),
	"customs_currency" varchar(3) DEFAULT 'USD',
	"duty_rate" numeric(5, 2),
	"duty_amount" numeric(12, 2) DEFAULT '0',
	"vat_rate" numeric(5, 2),
	"vat_amount" numeric(12, 2) DEFAULT '0',
	"excise_rate" numeric(5, 2),
	"excise_amount" numeric(12, 2) DEFAULT '0',
	"other_taxes" jsonb DEFAULT '[]'::jsonb,
	"total_duties_taxes" numeric(12, 2) DEFAULT '0',
	"duties_paid" boolean DEFAULT false NOT NULL,
	"duties_paid_at" timestamp with time zone,
	"duties_payment_reference" varchar(100),
	"inspection_required" boolean DEFAULT false NOT NULL,
	"inspection_type" varchar(100),
	"inspection_date" timestamp with time zone,
	"inspection_result" varchar(50),
	"inspection_notes" text,
	"cleared_at" timestamp with time zone,
	"clearance_reference" varchar(100),
	"release_authorized_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "customs_clearances_shipping_order_id_unique" UNIQUE("shipping_order_id")
);
--> statement-breakpoint
CREATE TABLE "import_eligibility_rules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"destination_country" varchar(2) NOT NULL,
	"vehicle_category" varchar(50) NOT NULL,
	"max_vehicle_age_years" integer,
	"min_vehicle_age_years" integer,
	"required_emissions_standard" varchar(50),
	"allowed_fuel_types" varchar(20)[] DEFAULT '{}',
	"required_safety_standards" varchar(100)[] DEFAULT '{}',
	"allowed_modifications" varchar(100)[] DEFAULT '{}',
	"prohibited_modifications" varchar(100)[] DEFAULT '{}',
	"required_documents" varchar(100)[] DEFAULT '{}',
	"allows_classics" boolean DEFAULT false NOT NULL,
	"classic_age_threshold" integer,
	"allows_racing_vehicles" boolean DEFAULT false NOT NULL,
	"allows_modified_vehicles" boolean DEFAULT false NOT NULL,
	"duty_rate_percentage" numeric(5, 2),
	"vat_rate_percentage" numeric(5, 2),
	"excise_rate_percentage" numeric(5, 2),
	"notes" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"effective_from" timestamp with time zone DEFAULT now() NOT NULL,
	"effective_until" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "landed_cost_calculations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"destination_country" varchar(2) NOT NULL,
	"calculation_date" timestamp with time zone DEFAULT now() NOT NULL,
	"vehicle_price" numeric(12, 2) NOT NULL,
	"vehicle_currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"freight_cost" numeric(12, 2) DEFAULT '0',
	"freight_currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"insurance_cost" numeric(12, 2) DEFAULT '0',
	"insurance_currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"duty_amount" numeric(12, 2) DEFAULT '0',
	"vat_amount" numeric(12, 2) DEFAULT '0',
	"excise_amount" numeric(12, 2) DEFAULT '0',
	"other_taxes_amount" numeric(12, 2) DEFAULT '0',
	"brokerage_fee" numeric(12, 2) DEFAULT '0',
	"handling_fee" numeric(12, 2) DEFAULT '0',
	"documentation_fee" numeric(12, 2) DEFAULT '0',
	"total_landed_cost" numeric(12, 2) NOT NULL,
	"total_landed_currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"exchange_rates" jsonb DEFAULT '{}'::jsonb,
	"breakdown" jsonb DEFAULT '{}'::jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shipping_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"shipping_order_id" uuid NOT NULL,
	"type" "document_type" NOT NULL,
	"title" varchar(255) NOT NULL,
	"file_url" varchar(500) NOT NULL,
	"file_size" integer,
	"mime_type" varchar(100),
	"checksum" varchar(64),
	"issuing_authority" varchar(200),
	"document_number" varchar(100),
	"issued_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"is_verified" boolean DEFAULT false NOT NULL,
	"verified_at" timestamp with time zone,
	"verified_by" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shipping_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_number" varchar(50) NOT NULL,
	"order_id" uuid,
	"vehicle_id" uuid NOT NULL,
	"listing_id" uuid,
	"shipper_id" uuid NOT NULL,
	"consignee_id" uuid NOT NULL,
	"notify_party_id" uuid,
	"forwarder_id" uuid,
	"forwarder_reference" varchar(100),
	"status" "shipment_status" DEFAULT 'draft' NOT NULL,
	"mode" "shipment_mode" NOT NULL,
	"incoterm" "incoterm" DEFAULT 'FOB' NOT NULL,
	"origin_port" varchar(100) NOT NULL,
	"origin_country" varchar(2) NOT NULL,
	"origin_address" text,
	"destination_port" varchar(100) NOT NULL,
	"destination_country" varchar(2) NOT NULL,
	"destination_address" text,
	"vessel_name" varchar(100),
	"voyage_number" varchar(50),
	"flight_number" varchar(50),
	"container_number" varchar(50),
	"seal_number" varchar(50),
	"estimated_pickup_at" timestamp with time zone,
	"actual_pickup_at" timestamp with time zone,
	"estimated_departure_at" timestamp with time zone,
	"actual_departure_at" timestamp with time zone,
	"estimated_arrival_at" timestamp with time zone,
	"actual_arrival_at" timestamp with time zone,
	"estimated_delivery_at" timestamp with time zone,
	"actual_delivery_at" timestamp with time zone,
	"length" numeric(8, 2),
	"width" numeric(8, 2),
	"height" numeric(8, 2),
	"weight" numeric(10, 2),
	"volume" numeric(10, 2),
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"freight_cost" numeric(12, 2),
	"insurance_cost" numeric(12, 2),
	"handling_cost" numeric(12, 2),
	"documentation_cost" numeric(12, 2),
	"customs_brokerage_cost" numeric(12, 2),
	"duties_taxes_estimated" numeric(12, 2),
	"duties_taxes_actual" numeric(12, 2),
	"total_cost" numeric(12, 2),
	"amount_paid" numeric(12, 2) DEFAULT '0',
	"insurance_provider" varchar(200),
	"insurance_policy_number" varchar(100),
	"insurance_coverage_amount" numeric(12, 2),
	"tracking_number" varchar(100),
	"tracking_url" varchar(500),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "shipping_orders_order_number_unique" UNIQUE("order_number")
);
--> statement-breakpoint
CREATE TABLE "shipping_quotes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"shipping_order_id" uuid NOT NULL,
	"forwarder_id" uuid NOT NULL,
	"quote_number" varchar(100) NOT NULL,
	"status" varchar(50) DEFAULT 'pending' NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"freight_cost" numeric(12, 2) NOT NULL,
	"insurance_cost" numeric(12, 2) DEFAULT '0',
	"handling_cost" numeric(12, 2) DEFAULT '0',
	"documentation_cost" numeric(12, 2) DEFAULT '0',
	"customs_brokerage_cost" numeric(12, 2) DEFAULT '0',
	"duties_taxes_estimated" numeric(12, 2) DEFAULT '0',
	"total_cost" numeric(12, 2) NOT NULL,
	"valid_until" timestamp with time zone NOT NULL,
	"transit_time_days" integer,
	"includes_insurance" boolean DEFAULT false NOT NULL,
	"includes_customs_clearance" boolean DEFAULT false NOT NULL,
	"includes_door_delivery" boolean DEFAULT false NOT NULL,
	"terms" text,
	"responded_at" timestamp with time zone,
	"accepted_at" timestamp with time zone,
	"rejected_at" timestamp with time zone,
	"rejection_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "escrow_transactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"escrow_number" varchar(50) NOT NULL,
	"order_id" uuid NOT NULL,
	"buyer_id" uuid NOT NULL,
	"seller_id" uuid NOT NULL,
	"escrow_agent_id" uuid,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"fee_amount" numeric(10, 2) DEFAULT '0',
	"status" "escrow_status" DEFAULT 'created' NOT NULL,
	"release_conditions" jsonb DEFAULT '{}'::jsonb,
	"inspection_required" boolean DEFAULT true NOT NULL,
	"title_transfer_required" boolean DEFAULT true NOT NULL,
	"funded_at" timestamp with time zone,
	"inspection_completed_at" timestamp with time zone,
	"title_transferred_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"released_to" uuid,
	"refunded_at" timestamp with time zone,
	"disputed_at" timestamp with time zone,
	"dispute_resolved_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"dispute_reason" text,
	"dispute_resolution" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "escrow_transactions_escrow_number_unique" UNIQUE("escrow_number")
);
--> statement-breakpoint
CREATE TABLE "payment_webhooks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"provider" "payment_provider" NOT NULL,
	"provider_event_id" varchar(255) NOT NULL,
	"event_type" varchar(100) NOT NULL,
	"payload" jsonb NOT NULL,
	"processed" boolean DEFAULT false NOT NULL,
	"processed_at" timestamp with time zone,
	"processing_error" text,
	"retry_count" integer DEFAULT 0 NOT NULL,
	"last_retry_at" timestamp with time zone,
	"payment_id" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"payment_number" varchar(50) NOT NULL,
	"provider" "payment_provider" NOT NULL,
	"provider_payment_id" varchar(255),
	"provider_client_secret" varchar(255),
	"type" "payment_type" NOT NULL,
	"status" "payment_status" DEFAULT 'pending' NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"net_amount" numeric(12, 2),
	"fee_amount" numeric(10, 2) DEFAULT '0',
	"tax_amount" numeric(10, 2) DEFAULT '0',
	"order_id" uuid,
	"rental_reservation_id" uuid,
	"auction_id" uuid,
	"lease_contract_id" uuid,
	"payer_id" uuid NOT NULL,
	"payee_id" uuid,
	"payment_method_id" varchar(255),
	"payment_method_type" varchar(50),
	"payment_method_brand" varchar(50),
	"payment_method_last4" varchar(4),
	"payment_method_country" varchar(2),
	"customer_email" varchar(255),
	"customer_name" varchar(255),
	"customer_phone" varchar(50),
	"billing_address" jsonb,
	"requires_3ds" boolean DEFAULT false NOT NULL,
	"three_ds_status" varchar(50),
	"three_ds_authenticated_at" timestamp with time zone,
	"authorized_at" timestamp with time zone,
	"captured_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"failure_code" varchar(50),
	"failure_message" text,
	"cancelled_at" timestamp with time zone,
	"cancellation_reason" text,
	"refunded_amount" numeric(12, 2) DEFAULT '0',
	"refund_count" integer DEFAULT 0 NOT NULL,
	"idempotency_key" varchar(100),
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "payments_payment_number_unique" UNIQUE("payment_number"),
	CONSTRAINT "payments_idempotency_key_unique" UNIQUE("idempotency_key")
);
--> statement-breakpoint
CREATE TABLE "payouts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"payout_number" varchar(50) NOT NULL,
	"recipient_id" uuid NOT NULL,
	"period_start" timestamp with time zone NOT NULL,
	"period_end" timestamp with time zone NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"gross_amount" numeric(12, 2) NOT NULL,
	"fee_amount" numeric(10, 2) DEFAULT '0',
	"tax_amount" numeric(10, 2) DEFAULT '0',
	"net_amount" numeric(12, 2) NOT NULL,
	"payment_ids" uuid[] DEFAULT '{}',
	"status" "payout_status" DEFAULT 'pending' NOT NULL,
	"provider" "payment_provider" NOT NULL,
	"provider_payout_id" varchar(255),
	"bank_account_id" varchar(255),
	"bank_account_last4" varchar(4),
	"bank_name" varchar(100),
	"scheduled_at" timestamp with time zone,
	"processed_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"failure_code" varchar(50),
	"failure_message" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payouts_payout_number_unique" UNIQUE("payout_number")
);
--> statement-breakpoint
CREATE TABLE "refunds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"refund_number" varchar(50) NOT NULL,
	"payment_id" uuid NOT NULL,
	"currency" varchar(3) DEFAULT 'USD' NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"net_amount" numeric(12, 2),
	"fee_amount" numeric(10, 2) DEFAULT '0',
	"reason" "refund_reason" NOT NULL,
	"reason_description" text,
	"status" "refund_status" DEFAULT 'pending' NOT NULL,
	"provider_refund_id" varchar(255),
	"initiated_by" uuid NOT NULL,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"processed_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"failed_at" timestamp with time zone,
	"failure_code" varchar(50),
	"failure_message" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "refunds_refund_number_unique" UNIQUE("refund_number")
);
--> statement-breakpoint
CREATE TABLE "verification_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"vehicle_id" uuid,
	"actor_id" uuid,
	"type" "verification_type" NOT NULL,
	"subtype" varchar(100),
	"status" "verification_status" DEFAULT 'pending' NOT NULL,
	"ai_estimate" boolean DEFAULT false NOT NULL,
	"ai_provider" varchar(100),
	"ai_model" varchar(100),
	"observation" text,
	"findings" jsonb DEFAULT '{}'::jsonb,
	"detected_vin" varchar(17),
	"detected_odometer" integer,
	"reliable" boolean DEFAULT false NOT NULL,
	"disclaimer" text,
	"latency_ms" integer,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" uuid,
	"rejection_reason" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_addresses" ADD CONSTRAINT "user_addresses_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_documents" ADD CONSTRAINT "user_documents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_attributes" ADD CONSTRAINT "vehicle_attributes_trim_id_vehicle_trims_id_fk" FOREIGN KEY ("trim_id") REFERENCES "public"."vehicle_trims"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_generations" ADD CONSTRAINT "vehicle_generations_model_id_vehicle_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."vehicle_models"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_models" ADD CONSTRAINT "vehicle_models_manufacturer_id_manufacturers_id_fk" FOREIGN KEY ("manufacturer_id") REFERENCES "public"."manufacturers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_trims" ADD CONSTRAINT "vehicle_trims_generation_id_vehicle_generations_id_fk" FOREIGN KEY ("generation_id") REFERENCES "public"."vehicle_generations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_documents" ADD CONSTRAINT "vehicle_documents_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_history" ADD CONSTRAINT "vehicle_history_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_media" ADD CONSTRAINT "vehicle_media_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_trim_id_vehicle_trims_id_fk" FOREIGN KEY ("trim_id") REFERENCES "public"."vehicle_trims"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_registered_owner_id_users_id_fk" FOREIGN KEY ("registered_owner_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_favorites" ADD CONSTRAINT "listing_favorites_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_favorites" ADD CONSTRAINT "listing_favorites_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_inquiries" ADD CONSTRAINT "listing_inquiries_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_inquiries" ADD CONSTRAINT "listing_inquiries_buyer_id_users_id_fk" FOREIGN KEY ("buyer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_inquiries" ADD CONSTRAINT "listing_inquiries_seller_id_users_id_fk" FOREIGN KEY ("seller_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_inquiries" ADD CONSTRAINT "listing_inquiries_responded_by_users_id_fk" FOREIGN KEY ("responded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_offers" ADD CONSTRAINT "listing_offers_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_offers" ADD CONSTRAINT "listing_offers_buyer_id_users_id_fk" FOREIGN KEY ("buyer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_offers" ADD CONSTRAINT "listing_offers_seller_id_users_id_fk" FOREIGN KEY ("seller_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_offers" ADD CONSTRAINT "listing_offers_inquiry_id_listing_inquiries_id_fk" FOREIGN KEY ("inquiry_id") REFERENCES "public"."listing_inquiries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_offers" ADD CONSTRAINT "listing_offers_responded_by_users_id_fk" FOREIGN KEY ("responded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_price_history" ADD CONSTRAINT "listing_price_history_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listing_price_history" ADD CONSTRAINT "listing_price_history_changed_by_users_id_fk" FOREIGN KEY ("changed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listings" ADD CONSTRAINT "listings_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "listings" ADD CONSTRAINT "listings_seller_id_users_id_fk" FOREIGN KEY ("seller_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dealer_branches" ADD CONSTRAINT "dealer_branches_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dealer_employees" ADD CONSTRAINT "dealer_employees_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dealer_employees" ADD CONSTRAINT "dealer_employees_branch_id_dealer_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."dealer_branches"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dealer_employees" ADD CONSTRAINT "dealer_employees_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory" ADD CONSTRAINT "inventory_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory" ADD CONSTRAINT "inventory_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory_import_jobs" ADD CONSTRAINT "inventory_import_jobs_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory_import_rows" ADD CONSTRAINT "inventory_import_rows_import_job_id_inventory_import_jobs_id_fk" FOREIGN KEY ("import_job_id") REFERENCES "public"."inventory_import_jobs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory_import_rows" ADD CONSTRAINT "inventory_import_rows_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inventory_import_rows" ADD CONSTRAINT "inventory_import_rows_inventory_id_inventory_id_fk" FOREIGN KEY ("inventory_id") REFERENCES "public"."inventory"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_documents" ADD CONSTRAINT "order_documents_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_status_history" ADD CONSTRAINT "order_status_history_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_status_history" ADD CONSTRAINT "order_status_history_changed_by_users_id_fk" FOREIGN KEY ("changed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_buyer_id_users_id_fk" FOREIGN KEY ("buyer_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_seller_id_users_id_fk" FOREIGN KEY ("seller_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_agreements" ADD CONSTRAINT "rental_agreements_reservation_id_rental_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."rental_reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_availability" ADD CONSTRAINT "rental_availability_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_availability" ADD CONSTRAINT "rental_availability_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_condition_reports" ADD CONSTRAINT "rental_condition_reports_reservation_id_rental_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."rental_reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_condition_reports" ADD CONSTRAINT "rental_condition_reports_inspector_id_users_id_fk" FOREIGN KEY ("inspector_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_extensions" ADD CONSTRAINT "rental_extensions_reservation_id_rental_reservations_id_fk" FOREIGN KEY ("reservation_id") REFERENCES "public"."rental_reservations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_extensions" ADD CONSTRAINT "rental_extensions_requested_by_users_id_fk" FOREIGN KEY ("requested_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_extensions" ADD CONSTRAINT "rental_extensions_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_extensions" ADD CONSTRAINT "rental_extensions_rejected_by_users_id_fk" FOREIGN KEY ("rejected_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_reservations" ADD CONSTRAINT "rental_reservations_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_reservations" ADD CONSTRAINT "rental_reservations_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_reservations" ADD CONSTRAINT "rental_reservations_renter_id_users_id_fk" FOREIGN KEY ("renter_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_reservations" ADD CONSTRAINT "rental_reservations_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rental_reservations" ADD CONSTRAINT "rental_reservations_chauffeur_id_users_id_fk" FOREIGN KEY ("chauffeur_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_registrations" ADD CONSTRAINT "auction_registrations_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_registrations" ADD CONSTRAINT "auction_registrations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_registrations" ADD CONSTRAINT "auction_registrations_bidding_limit_approved_by_users_id_fk" FOREIGN KEY ("bidding_limit_approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_registrations" ADD CONSTRAINT "auction_registrations_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_registrations" ADD CONSTRAINT "auction_registrations_rejected_by_users_id_fk" FOREIGN KEY ("rejected_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_watchers" ADD CONSTRAINT "auction_watchers_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_watchers" ADD CONSTRAINT "auction_watchers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_organizer_id_users_id_fk" FOREIGN KEY ("organizer_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_winning_bidder_id_users_id_fk" FOREIGN KEY ("winning_bidder_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bid_events" ADD CONSTRAINT "bid_events_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bid_events" ADD CONSTRAINT "bid_events_bid_id_bids_id_fk" FOREIGN KEY ("bid_id") REFERENCES "public"."bids"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bid_events" ADD CONSTRAINT "bid_events_registration_id_auction_registrations_id_fk" FOREIGN KEY ("registration_id") REFERENCES "public"."auction_registrations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bid_events" ADD CONSTRAINT "bid_events_bidder_id_users_id_fk" FOREIGN KEY ("bidder_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bids" ADD CONSTRAINT "bids_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bids" ADD CONSTRAINT "bids_registration_id_auction_registrations_id_fk" FOREIGN KEY ("registration_id") REFERENCES "public"."auction_registrations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bids" ADD CONSTRAINT "bids_bidder_id_users_id_fk" FOREIGN KEY ("bidder_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_lease_product_id_lease_products_id_fk" FOREIGN KEY ("lease_product_id") REFERENCES "public"."lease_products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_lessee_id_users_id_fk" FOREIGN KEY ("lessee_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_lessor_id_users_id_fk" FOREIGN KEY ("lessor_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_contracts" ADD CONSTRAINT "lease_contracts_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_payments" ADD CONSTRAINT "lease_payments_contract_id_lease_contracts_id_fk" FOREIGN KEY ("contract_id") REFERENCES "public"."lease_contracts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lease_products" ADD CONSTRAINT "lease_products_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_offers" ADD CONSTRAINT "trade_in_offers_trade_in_request_id_trade_in_requests_id_fk" FOREIGN KEY ("trade_in_request_id") REFERENCES "public"."trade_in_requests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_offers" ADD CONSTRAINT "trade_in_offers_offered_by_users_id_fk" FOREIGN KEY ("offered_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_offers" ADD CONSTRAINT "trade_in_offers_responded_by_users_id_fk" FOREIGN KEY ("responded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_requests" ADD CONSTRAINT "trade_in_requests_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_requests" ADD CONSTRAINT "trade_in_requests_dealer_id_users_id_fk" FOREIGN KEY ("dealer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_requests" ADD CONSTRAINT "trade_in_requests_desired_vehicle_id_vehicles_id_fk" FOREIGN KEY ("desired_vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_requests" ADD CONSTRAINT "trade_in_requests_desired_listing_id_listings_id_fk" FOREIGN KEY ("desired_listing_id") REFERENCES "public"."listings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_in_requests" ADD CONSTRAINT "trade_in_requests_inspector_id_users_id_fk" FOREIGN KEY ("inspector_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customs_clearances" ADD CONSTRAINT "customs_clearances_shipping_order_id_shipping_orders_id_fk" FOREIGN KEY ("shipping_order_id") REFERENCES "public"."shipping_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customs_clearances" ADD CONSTRAINT "customs_clearances_broker_id_users_id_fk" FOREIGN KEY ("broker_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "landed_cost_calculations" ADD CONSTRAINT "landed_cost_calculations_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_documents" ADD CONSTRAINT "shipping_documents_shipping_order_id_shipping_orders_id_fk" FOREIGN KEY ("shipping_order_id") REFERENCES "public"."shipping_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_documents" ADD CONSTRAINT "shipping_documents_verified_by_users_id_fk" FOREIGN KEY ("verified_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_shipper_id_users_id_fk" FOREIGN KEY ("shipper_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_consignee_id_users_id_fk" FOREIGN KEY ("consignee_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_notify_party_id_users_id_fk" FOREIGN KEY ("notify_party_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_orders" ADD CONSTRAINT "shipping_orders_forwarder_id_users_id_fk" FOREIGN KEY ("forwarder_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_quotes" ADD CONSTRAINT "shipping_quotes_shipping_order_id_shipping_orders_id_fk" FOREIGN KEY ("shipping_order_id") REFERENCES "public"."shipping_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_quotes" ADD CONSTRAINT "shipping_quotes_forwarder_id_users_id_fk" FOREIGN KEY ("forwarder_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_transactions" ADD CONSTRAINT "escrow_transactions_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_transactions" ADD CONSTRAINT "escrow_transactions_buyer_id_users_id_fk" FOREIGN KEY ("buyer_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_transactions" ADD CONSTRAINT "escrow_transactions_seller_id_users_id_fk" FOREIGN KEY ("seller_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_transactions" ADD CONSTRAINT "escrow_transactions_escrow_agent_id_users_id_fk" FOREIGN KEY ("escrow_agent_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_transactions" ADD CONSTRAINT "escrow_transactions_released_to_users_id_fk" FOREIGN KEY ("released_to") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_webhooks" ADD CONSTRAINT "payment_webhooks_payment_id_payments_id_fk" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_rental_reservation_id_rental_reservations_id_fk" FOREIGN KEY ("rental_reservation_id") REFERENCES "public"."rental_reservations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_lease_contract_id_lease_contracts_id_fk" FOREIGN KEY ("lease_contract_id") REFERENCES "public"."lease_contracts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_payer_id_users_id_fk" FOREIGN KEY ("payer_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_payee_id_users_id_fk" FOREIGN KEY ("payee_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payouts" ADD CONSTRAINT "payouts_recipient_id_users_id_fk" FOREIGN KEY ("recipient_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_payment_id_payments_id_fk" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_initiated_by_users_id_fk" FOREIGN KEY ("initiated_by") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_records" ADD CONSTRAINT "verification_records_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_records" ADD CONSTRAINT "verification_records_vehicle_id_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_records" ADD CONSTRAINT "verification_records_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_records" ADD CONSTRAINT "verification_records_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "user_addresses_user_id_idx" ON "user_addresses" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_addresses_type_idx" ON "user_addresses" USING btree ("type");--> statement-breakpoint
CREATE INDEX "user_addresses_is_default_idx" ON "user_addresses" USING btree ("is_default");--> statement-breakpoint
CREATE INDEX "user_addresses_country_idx" ON "user_addresses" USING btree ("country");--> statement-breakpoint
CREATE INDEX "user_addresses_deleted_at_idx" ON "user_addresses" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "user_documents_user_id_idx" ON "user_documents" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "user_documents_type_idx" ON "user_documents" USING btree ("type");--> statement-breakpoint
CREATE INDEX "user_documents_status_idx" ON "user_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "user_documents_document_number_idx" ON "user_documents" USING btree ("document_number");--> statement-breakpoint
CREATE INDEX "user_sessions_user_id_idx" ON "user_sessions" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "user_sessions_token_idx" ON "user_sessions" USING btree ("token");--> statement-breakpoint
CREATE INDEX "user_sessions_expires_at_idx" ON "user_sessions" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "user_sessions_is_current_idx" ON "user_sessions" USING btree ("is_current");--> statement-breakpoint
CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "users_referral_code_idx" ON "users" USING btree ("referral_code");--> statement-breakpoint
CREATE INDEX "users_role_idx" ON "users" USING btree ("role");--> statement-breakpoint
CREATE INDEX "users_status_idx" ON "users" USING btree ("status");--> statement-breakpoint
CREATE INDEX "users_verification_level_idx" ON "users" USING btree ("verification_level");--> statement-breakpoint
CREATE INDEX "users_kyc_status_idx" ON "users" USING btree ("kyc_status");--> statement-breakpoint
CREATE INDEX "users_residency_country_idx" ON "users" USING btree ("residency_country");--> statement-breakpoint
CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "users_deleted_at_idx" ON "users" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "users_name_search_idx" ON "users" USING btree ("first_name","last_name");--> statement-breakpoint
CREATE UNIQUE INDEX "manufacturers_name_idx" ON "manufacturers" USING btree ("name");--> statement-breakpoint
CREATE INDEX "manufacturers_country_idx" ON "manufacturers" USING btree ("country");--> statement-breakpoint
CREATE INDEX "manufacturers_is_active_idx" ON "manufacturers" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "manufacturers_parent_idx" ON "manufacturers" USING btree ("parent_manufacturer_id");--> statement-breakpoint
CREATE INDEX "manufacturers_deleted_at_idx" ON "manufacturers" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "vehicle_attributes_trim_id_idx" ON "vehicle_attributes" USING btree ("trim_id");--> statement-breakpoint
CREATE INDEX "vehicle_attributes_key_idx" ON "vehicle_attributes" USING btree ("key");--> statement-breakpoint
CREATE INDEX "vehicle_attributes_is_filterable_idx" ON "vehicle_attributes" USING btree ("is_filterable");--> statement-breakpoint
CREATE UNIQUE INDEX "vehicle_attributes_trim_key_unique" ON "vehicle_attributes" USING btree ("trim_id","key");--> statement-breakpoint
CREATE INDEX "vehicle_generations_model_id_idx" ON "vehicle_generations" USING btree ("model_id");--> statement-breakpoint
CREATE INDEX "vehicle_generations_name_idx" ON "vehicle_generations" USING btree ("name");--> statement-breakpoint
CREATE INDEX "vehicle_generations_code_idx" ON "vehicle_generations" USING btree ("code");--> statement-breakpoint
CREATE INDEX "vehicle_generations_chassis_code_idx" ON "vehicle_generations" USING btree ("chassis_code");--> statement-breakpoint
CREATE INDEX "vehicle_generations_is_active_idx" ON "vehicle_generations" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "vehicle_generations_deleted_at_idx" ON "vehicle_generations" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "vehicle_generations_model_code_unique" ON "vehicle_generations" USING btree ("model_id","code");--> statement-breakpoint
CREATE INDEX "vehicle_models_manufacturer_id_idx" ON "vehicle_models" USING btree ("manufacturer_id");--> statement-breakpoint
CREATE INDEX "vehicle_models_name_idx" ON "vehicle_models" USING btree ("name");--> statement-breakpoint
CREATE INDEX "vehicle_models_category_idx" ON "vehicle_models" USING btree ("category");--> statement-breakpoint
CREATE INDEX "vehicle_models_start_year_idx" ON "vehicle_models" USING btree ("start_year");--> statement-breakpoint
CREATE INDEX "vehicle_models_is_active_idx" ON "vehicle_models" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "vehicle_models_deleted_at_idx" ON "vehicle_models" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "vehicle_models_manufacturer_name_unique" ON "vehicle_models" USING btree ("manufacturer_id","name");--> statement-breakpoint
CREATE INDEX "vehicle_trims_generation_id_idx" ON "vehicle_trims" USING btree ("generation_id");--> statement-breakpoint
CREATE INDEX "vehicle_trims_name_idx" ON "vehicle_trims" USING btree ("name");--> statement-breakpoint
CREATE INDEX "vehicle_trims_code_idx" ON "vehicle_trims" USING btree ("code");--> statement-breakpoint
CREATE INDEX "vehicle_trims_body_type_idx" ON "vehicle_trims" USING btree ("body_type");--> statement-breakpoint
CREATE INDEX "vehicle_trims_fuel_type_idx" ON "vehicle_trims" USING btree ("fuel_type");--> statement-breakpoint
CREATE INDEX "vehicle_trims_is_active_idx" ON "vehicle_trims" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "vehicle_trims_deleted_at_idx" ON "vehicle_trims" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "vehicle_trims_generation_code_unique" ON "vehicle_trims" USING btree ("generation_id","code");--> statement-breakpoint
CREATE INDEX "vehicle_documents_vehicle_id_idx" ON "vehicle_documents" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "vehicle_documents_type_idx" ON "vehicle_documents" USING btree ("type");--> statement-breakpoint
CREATE INDEX "vehicle_documents_is_verified_idx" ON "vehicle_documents" USING btree ("is_verified");--> statement-breakpoint
CREATE INDEX "vehicle_documents_document_number_idx" ON "vehicle_documents" USING btree ("document_number");--> statement-breakpoint
CREATE INDEX "vehicle_history_vehicle_id_idx" ON "vehicle_history" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "vehicle_history_event_type_idx" ON "vehicle_history" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "vehicle_history_event_date_idx" ON "vehicle_history" USING btree ("event_date");--> statement-breakpoint
CREATE INDEX "vehicle_history_mileage_idx" ON "vehicle_history" USING btree ("mileage");--> statement-breakpoint
CREATE INDEX "vehicle_media_vehicle_id_idx" ON "vehicle_media" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "vehicle_media_type_idx" ON "vehicle_media" USING btree ("type");--> statement-breakpoint
CREATE INDEX "vehicle_media_category_idx" ON "vehicle_media" USING btree ("category");--> statement-breakpoint
CREATE INDEX "vehicle_media_is_primary_idx" ON "vehicle_media" USING btree ("is_primary");--> statement-breakpoint
CREATE INDEX "vehicle_media_display_order_idx" ON "vehicle_media" USING btree ("display_order");--> statement-breakpoint
CREATE UNIQUE INDEX "vehicles_vin_idx" ON "vehicles" USING btree ("vin");--> statement-breakpoint
CREATE INDEX "vehicles_chassis_number_idx" ON "vehicles" USING btree ("chassis_number");--> statement-breakpoint
CREATE INDEX "vehicles_license_plate_idx" ON "vehicles" USING btree ("license_plate");--> statement-breakpoint
CREATE INDEX "vehicles_trim_id_idx" ON "vehicles" USING btree ("trim_id");--> statement-breakpoint
CREATE INDEX "vehicles_model_year_idx" ON "vehicles" USING btree ("model_year");--> statement-breakpoint
CREATE INDEX "vehicles_condition_idx" ON "vehicles" USING btree ("condition");--> statement-breakpoint
CREATE INDEX "vehicles_registration_country_idx" ON "vehicles" USING btree ("registration_country");--> statement-breakpoint
CREATE INDEX "vehicles_location_country_idx" ON "vehicles" USING btree ("location_country");--> statement-breakpoint
CREATE INDEX "vehicles_location_region_idx" ON "vehicles" USING btree ("location_region");--> statement-breakpoint
CREATE INDEX "vehicles_is_available_idx" ON "vehicles" USING btree ("is_available");--> statement-breakpoint
CREATE INDEX "vehicles_registered_owner_id_idx" ON "vehicles" USING btree ("registered_owner_id");--> statement-breakpoint
CREATE INDEX "vehicles_deleted_at_idx" ON "vehicles" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "listing_favorites_user_id_idx" ON "listing_favorites" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "listing_favorites_listing_id_idx" ON "listing_favorites" USING btree ("listing_id");--> statement-breakpoint
CREATE UNIQUE INDEX "listing_favorites_user_listing_unique" ON "listing_favorites" USING btree ("user_id","listing_id");--> statement-breakpoint
CREATE INDEX "listing_inquiries_listing_id_idx" ON "listing_inquiries" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "listing_inquiries_buyer_id_idx" ON "listing_inquiries" USING btree ("buyer_id");--> statement-breakpoint
CREATE INDEX "listing_inquiries_seller_id_idx" ON "listing_inquiries" USING btree ("seller_id");--> statement-breakpoint
CREATE INDEX "listing_inquiries_status_idx" ON "listing_inquiries" USING btree ("status");--> statement-breakpoint
CREATE INDEX "listing_inquiries_offer_status_idx" ON "listing_inquiries" USING btree ("offer_status");--> statement-breakpoint
CREATE INDEX "listing_inquiries_created_at_idx" ON "listing_inquiries" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "listing_offers_listing_id_idx" ON "listing_offers" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "listing_offers_buyer_id_idx" ON "listing_offers" USING btree ("buyer_id");--> statement-breakpoint
CREATE INDEX "listing_offers_seller_id_idx" ON "listing_offers" USING btree ("seller_id");--> statement-breakpoint
CREATE INDEX "listing_offers_status_idx" ON "listing_offers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "listing_offers_expires_at_idx" ON "listing_offers" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "listing_offers_parent_offer_id_idx" ON "listing_offers" USING btree ("parent_offer_id");--> statement-breakpoint
CREATE INDEX "listing_price_history_listing_id_idx" ON "listing_price_history" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "listing_price_history_created_at_idx" ON "listing_price_history" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "listings_vehicle_id_idx" ON "listings" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "listings_seller_id_idx" ON "listings" USING btree ("seller_id");--> statement-breakpoint
CREATE INDEX "listings_seller_type_idx" ON "listings" USING btree ("seller_type");--> statement-breakpoint
CREATE INDEX "listings_listing_type_idx" ON "listings" USING btree ("listing_type");--> statement-breakpoint
CREATE INDEX "listings_status_idx" ON "listings" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "listings_slug_idx" ON "listings" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "listings_currency_idx" ON "listings" USING btree ("currency");--> statement-breakpoint
CREATE INDEX "listings_price_idx" ON "listings" USING btree ("price");--> statement-breakpoint
CREATE INDEX "listings_location_country_idx" ON "listings" USING btree ("location_country");--> statement-breakpoint
CREATE INDEX "listings_location_region_idx" ON "listings" USING btree ("location_region");--> statement-breakpoint
CREATE INDEX "listings_is_available_idx" ON "listings" USING btree ("is_available");--> statement-breakpoint
CREATE INDEX "listings_published_at_idx" ON "listings" USING btree ("published_at");--> statement-breakpoint
CREATE INDEX "listings_expires_at_idx" ON "listings" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "listings_is_verified_idx" ON "listings" USING btree ("is_verified");--> statement-breakpoint
CREATE INDEX "listings_moderation_status_idx" ON "listings" USING btree ("moderation_status");--> statement-breakpoint
CREATE INDEX "listings_deleted_at_idx" ON "listings" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "dealer_branches_dealer_id_idx" ON "dealer_branches" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "dealer_branches_code_idx" ON "dealer_branches" USING btree ("code");--> statement-breakpoint
CREATE INDEX "dealer_branches_is_active_idx" ON "dealer_branches" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "dealer_branches_country_idx" ON "dealer_branches" USING btree ("country");--> statement-breakpoint
CREATE INDEX "dealer_branches_deleted_at_idx" ON "dealer_branches" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "dealer_employees_dealer_id_idx" ON "dealer_employees" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "dealer_employees_branch_id_idx" ON "dealer_employees" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "dealer_employees_user_id_idx" ON "dealer_employees" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "dealer_employees_email_idx" ON "dealer_employees" USING btree ("email");--> statement-breakpoint
CREATE INDEX "dealer_employees_employee_number_idx" ON "dealer_employees" USING btree ("employee_number");--> statement-breakpoint
CREATE INDEX "dealer_employees_role_idx" ON "dealer_employees" USING btree ("role");--> statement-breakpoint
CREATE INDEX "dealer_employees_status_idx" ON "dealer_employees" USING btree ("status");--> statement-breakpoint
CREATE INDEX "dealer_employees_deleted_at_idx" ON "dealer_employees" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "inventory_vehicle_id_idx" ON "inventory" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "inventory_dealer_id_idx" ON "inventory" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "inventory_branch_id_idx" ON "inventory" USING btree ("branch_id");--> statement-breakpoint
CREATE INDEX "inventory_status_idx" ON "inventory" USING btree ("status");--> statement-breakpoint
CREATE INDEX "inventory_source_idx" ON "inventory" USING btree ("source");--> statement-breakpoint
CREATE INDEX "inventory_listed_at_idx" ON "inventory" USING btree ("listed_at");--> statement-breakpoint
CREATE INDEX "inventory_deleted_at_idx" ON "inventory" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "inventory_import_jobs_dealer_id_idx" ON "inventory_import_jobs" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "inventory_import_jobs_status_idx" ON "inventory_import_jobs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "inventory_import_jobs_created_at_idx" ON "inventory_import_jobs" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "inventory_import_rows_import_job_id_idx" ON "inventory_import_rows" USING btree ("import_job_id");--> statement-breakpoint
CREATE INDEX "inventory_import_rows_status_idx" ON "inventory_import_rows" USING btree ("status");--> statement-breakpoint
CREATE INDEX "inventory_import_rows_vehicle_id_idx" ON "inventory_import_rows" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "inventory_import_rows_row_number_idx" ON "inventory_import_rows" USING btree ("row_number");--> statement-breakpoint
CREATE INDEX "order_documents_order_id_idx" ON "order_documents" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "order_documents_type_idx" ON "order_documents" USING btree ("type");--> statement-breakpoint
CREATE INDEX "order_documents_status_idx" ON "order_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "order_items_order_id_idx" ON "order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "order_items_type_idx" ON "order_items" USING btree ("type");--> statement-breakpoint
CREATE INDEX "order_status_history_order_id_idx" ON "order_status_history" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "order_status_history_created_at_idx" ON "order_status_history" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "orders_order_number_idx" ON "orders" USING btree ("order_number");--> statement-breakpoint
CREATE INDEX "orders_buyer_id_idx" ON "orders" USING btree ("buyer_id");--> statement-breakpoint
CREATE INDEX "orders_seller_id_idx" ON "orders" USING btree ("seller_id");--> statement-breakpoint
CREATE INDEX "orders_vehicle_id_idx" ON "orders" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "orders_listing_id_idx" ON "orders" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "orders_type_idx" ON "orders" USING btree ("type");--> statement-breakpoint
CREATE INDEX "orders_status_idx" ON "orders" USING btree ("status");--> statement-breakpoint
CREATE INDEX "orders_payment_status_idx" ON "orders" USING btree ("payment_status");--> statement-breakpoint
CREATE INDEX "orders_transfer_status_idx" ON "orders" USING btree ("transfer_status");--> statement-breakpoint
CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "orders_deleted_at_idx" ON "orders" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "rental_agreements_reservation_id_idx" ON "rental_agreements" USING btree ("reservation_id");--> statement-breakpoint
CREATE UNIQUE INDEX "rental_agreements_agreement_number_idx" ON "rental_agreements" USING btree ("agreement_number");--> statement-breakpoint
CREATE INDEX "rental_agreements_status_idx" ON "rental_agreements" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rental_availability_vehicle_id_idx" ON "rental_availability" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "rental_availability_listing_id_idx" ON "rental_availability" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "rental_availability_date_idx" ON "rental_availability" USING btree ("date");--> statement-breakpoint
CREATE UNIQUE INDEX "rental_availability_vehicle_date_unique" ON "rental_availability" USING btree ("vehicle_id","date");--> statement-breakpoint
CREATE INDEX "rental_availability_is_available_idx" ON "rental_availability" USING btree ("is_available");--> statement-breakpoint
CREATE INDEX "rental_condition_reports_reservation_id_idx" ON "rental_condition_reports" USING btree ("reservation_id");--> statement-breakpoint
CREATE INDEX "rental_condition_reports_type_idx" ON "rental_condition_reports" USING btree ("type");--> statement-breakpoint
CREATE UNIQUE INDEX "rental_condition_reports_report_number_idx" ON "rental_condition_reports" USING btree ("report_number");--> statement-breakpoint
CREATE INDEX "rental_condition_reports_inspector_id_idx" ON "rental_condition_reports" USING btree ("inspector_id");--> statement-breakpoint
CREATE INDEX "rental_extensions_reservation_id_idx" ON "rental_extensions" USING btree ("reservation_id");--> statement-breakpoint
CREATE INDEX "rental_extensions_requested_by_idx" ON "rental_extensions" USING btree ("requested_by");--> statement-breakpoint
CREATE INDEX "rental_extensions_status_idx" ON "rental_extensions" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "rental_reservations_reservation_number_idx" ON "rental_reservations" USING btree ("reservation_number");--> statement-breakpoint
CREATE INDEX "rental_reservations_vehicle_id_idx" ON "rental_reservations" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "rental_reservations_listing_id_idx" ON "rental_reservations" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "rental_reservations_renter_id_idx" ON "rental_reservations" USING btree ("renter_id");--> statement-breakpoint
CREATE INDEX "rental_reservations_owner_id_idx" ON "rental_reservations" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "rental_reservations_status_idx" ON "rental_reservations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "rental_reservations_start_date_idx" ON "rental_reservations" USING btree ("start_date");--> statement-breakpoint
CREATE INDEX "rental_reservations_end_date_idx" ON "rental_reservations" USING btree ("end_date");--> statement-breakpoint
CREATE INDEX "rental_reservations_chauffeur_id_idx" ON "rental_reservations" USING btree ("chauffeur_id");--> statement-breakpoint
CREATE INDEX "rental_reservations_deleted_at_idx" ON "rental_reservations" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "auction_registrations_auction_id_idx" ON "auction_registrations" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "auction_registrations_user_id_idx" ON "auction_registrations" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "auction_registrations_status_idx" ON "auction_registrations" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "auction_registrations_auction_user_unique" ON "auction_registrations" USING btree ("auction_id","user_id");--> statement-breakpoint
CREATE INDEX "auction_watchers_auction_id_idx" ON "auction_watchers" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "auction_watchers_user_id_idx" ON "auction_watchers" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "auction_watchers_auction_user_unique" ON "auction_watchers" USING btree ("auction_id","user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "auctions_auction_number_idx" ON "auctions" USING btree ("auction_number");--> statement-breakpoint
CREATE INDEX "auctions_organizer_id_idx" ON "auctions" USING btree ("organizer_id");--> statement-breakpoint
CREATE INDEX "auctions_vehicle_id_idx" ON "auctions" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "auctions_listing_id_idx" ON "auctions" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "auctions_type_idx" ON "auctions" USING btree ("type");--> statement-breakpoint
CREATE INDEX "auctions_status_idx" ON "auctions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "auctions_start_at_idx" ON "auctions" USING btree ("start_at");--> statement-breakpoint
CREATE INDEX "auctions_end_at_idx" ON "auctions" USING btree ("end_at");--> statement-breakpoint
CREATE INDEX "auctions_winning_bidder_id_idx" ON "auctions" USING btree ("winning_bidder_id");--> statement-breakpoint
CREATE INDEX "auctions_deleted_at_idx" ON "auctions" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "bid_events_auction_id_idx" ON "bid_events" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "bid_events_bid_id_idx" ON "bid_events" USING btree ("bid_id");--> statement-breakpoint
CREATE INDEX "bid_events_registration_id_idx" ON "bid_events" USING btree ("registration_id");--> statement-breakpoint
CREATE INDEX "bid_events_bidder_id_idx" ON "bid_events" USING btree ("bidder_id");--> statement-breakpoint
CREATE INDEX "bid_events_event_type_idx" ON "bid_events" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "bid_events_created_at_idx" ON "bid_events" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "bids_auction_id_idx" ON "bids" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "bids_registration_id_idx" ON "bids" USING btree ("registration_id");--> statement-breakpoint
CREATE INDEX "bids_bidder_id_idx" ON "bids" USING btree ("bidder_id");--> statement-breakpoint
CREATE INDEX "bids_status_idx" ON "bids" USING btree ("status");--> statement-breakpoint
CREATE INDEX "bids_placed_at_idx" ON "bids" USING btree ("placed_at");--> statement-breakpoint
CREATE INDEX "bids_amount_idx" ON "bids" USING btree ("amount");--> statement-breakpoint
CREATE INDEX "bids_is_winning_idx" ON "bids" USING btree ("is_winning");--> statement-breakpoint
CREATE INDEX "bids_sequence_number_idx" ON "bids" USING btree ("sequence_number");--> statement-breakpoint
CREATE UNIQUE INDEX "bids_idempotency_key_idx" ON "bids" USING btree ("idempotency_key");--> statement-breakpoint
CREATE UNIQUE INDEX "bids_auction_sequence_unique" ON "bids" USING btree ("auction_id","sequence_number");--> statement-breakpoint
CREATE UNIQUE INDEX "lease_contracts_contract_number_idx" ON "lease_contracts" USING btree ("contract_number");--> statement-breakpoint
CREATE INDEX "lease_contracts_lessee_id_idx" ON "lease_contracts" USING btree ("lessee_id");--> statement-breakpoint
CREATE INDEX "lease_contracts_lessor_id_idx" ON "lease_contracts" USING btree ("lessor_id");--> statement-breakpoint
CREATE INDEX "lease_contracts_dealer_id_idx" ON "lease_contracts" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "lease_contracts_vehicle_id_idx" ON "lease_contracts" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "lease_contracts_status_idx" ON "lease_contracts" USING btree ("status");--> statement-breakpoint
CREATE INDEX "lease_contracts_type_idx" ON "lease_contracts" USING btree ("type");--> statement-breakpoint
CREATE INDEX "lease_contracts_start_date_idx" ON "lease_contracts" USING btree ("start_date");--> statement-breakpoint
CREATE INDEX "lease_contracts_end_date_idx" ON "lease_contracts" USING btree ("end_date");--> statement-breakpoint
CREATE INDEX "lease_contracts_deleted_at_idx" ON "lease_contracts" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "lease_payments_contract_id_idx" ON "lease_payments" USING btree ("contract_id");--> statement-breakpoint
CREATE INDEX "lease_payments_due_date_idx" ON "lease_payments" USING btree ("due_date");--> statement-breakpoint
CREATE INDEX "lease_payments_status_idx" ON "lease_payments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "lease_payments_payment_number_idx" ON "lease_payments" USING btree ("payment_number");--> statement-breakpoint
CREATE UNIQUE INDEX "lease_payments_contract_payment_unique" ON "lease_payments" USING btree ("contract_id","payment_number");--> statement-breakpoint
CREATE INDEX "lease_products_dealer_id_idx" ON "lease_products" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "lease_products_type_idx" ON "lease_products" USING btree ("type");--> statement-breakpoint
CREATE INDEX "lease_products_is_active_idx" ON "lease_products" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "lease_products_deleted_at_idx" ON "lease_products" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "trade_in_offers_trade_in_request_id_idx" ON "trade_in_offers" USING btree ("trade_in_request_id");--> statement-breakpoint
CREATE INDEX "trade_in_offers_offered_by_idx" ON "trade_in_offers" USING btree ("offered_by");--> statement-breakpoint
CREATE INDEX "trade_in_offers_status_idx" ON "trade_in_offers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "trade_in_offers_valid_until_idx" ON "trade_in_offers" USING btree ("valid_until");--> statement-breakpoint
CREATE UNIQUE INDEX "trade_in_requests_request_number_idx" ON "trade_in_requests" USING btree ("request_number");--> statement-breakpoint
CREATE INDEX "trade_in_requests_customer_id_idx" ON "trade_in_requests" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "trade_in_requests_dealer_id_idx" ON "trade_in_requests" USING btree ("dealer_id");--> statement-breakpoint
CREATE INDEX "trade_in_requests_desired_vehicle_id_idx" ON "trade_in_requests" USING btree ("desired_vehicle_id");--> statement-breakpoint
CREATE INDEX "trade_in_requests_status_idx" ON "trade_in_requests" USING btree ("status");--> statement-breakpoint
CREATE INDEX "trade_in_requests_type_idx" ON "trade_in_requests" USING btree ("type");--> statement-breakpoint
CREATE INDEX "trade_in_requests_deleted_at_idx" ON "trade_in_requests" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "customs_clearances_shipping_order_id_idx" ON "customs_clearances" USING btree ("shipping_order_id");--> statement-breakpoint
CREATE INDEX "customs_clearances_broker_id_idx" ON "customs_clearances" USING btree ("broker_id");--> statement-breakpoint
CREATE INDEX "customs_clearances_status_idx" ON "customs_clearances" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "import_eligibility_rules_country_category_idx" ON "import_eligibility_rules" USING btree ("destination_country","vehicle_category");--> statement-breakpoint
CREATE INDEX "import_eligibility_rules_destination_country_idx" ON "import_eligibility_rules" USING btree ("destination_country");--> statement-breakpoint
CREATE INDEX "import_eligibility_rules_vehicle_category_idx" ON "import_eligibility_rules" USING btree ("vehicle_category");--> statement-breakpoint
CREATE INDEX "import_eligibility_rules_is_active_idx" ON "import_eligibility_rules" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "landed_cost_calculations_vehicle_id_idx" ON "landed_cost_calculations" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "landed_cost_calculations_destination_country_idx" ON "landed_cost_calculations" USING btree ("destination_country");--> statement-breakpoint
CREATE INDEX "landed_cost_calculations_calculation_date_idx" ON "landed_cost_calculations" USING btree ("calculation_date");--> statement-breakpoint
CREATE INDEX "shipping_documents_shipping_order_id_idx" ON "shipping_documents" USING btree ("shipping_order_id");--> statement-breakpoint
CREATE INDEX "shipping_documents_type_idx" ON "shipping_documents" USING btree ("type");--> statement-breakpoint
CREATE INDEX "shipping_documents_document_number_idx" ON "shipping_documents" USING btree ("document_number");--> statement-breakpoint
CREATE UNIQUE INDEX "shipping_orders_order_number_idx" ON "shipping_orders" USING btree ("order_number");--> statement-breakpoint
CREATE INDEX "shipping_orders_order_id_idx" ON "shipping_orders" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "shipping_orders_vehicle_id_idx" ON "shipping_orders" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "shipping_orders_shipper_id_idx" ON "shipping_orders" USING btree ("shipper_id");--> statement-breakpoint
CREATE INDEX "shipping_orders_consignee_id_idx" ON "shipping_orders" USING btree ("consignee_id");--> statement-breakpoint
CREATE INDEX "shipping_orders_forwarder_id_idx" ON "shipping_orders" USING btree ("forwarder_id");--> statement-breakpoint
CREATE INDEX "shipping_orders_status_idx" ON "shipping_orders" USING btree ("status");--> statement-breakpoint
CREATE INDEX "shipping_orders_mode_idx" ON "shipping_orders" USING btree ("mode");--> statement-breakpoint
CREATE INDEX "shipping_orders_origin_country_idx" ON "shipping_orders" USING btree ("origin_country");--> statement-breakpoint
CREATE INDEX "shipping_orders_destination_country_idx" ON "shipping_orders" USING btree ("destination_country");--> statement-breakpoint
CREATE INDEX "shipping_orders_deleted_at_idx" ON "shipping_orders" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "shipping_quotes_shipping_order_id_idx" ON "shipping_quotes" USING btree ("shipping_order_id");--> statement-breakpoint
CREATE INDEX "shipping_quotes_forwarder_id_idx" ON "shipping_quotes" USING btree ("forwarder_id");--> statement-breakpoint
CREATE INDEX "shipping_quotes_status_idx" ON "shipping_quotes" USING btree ("status");--> statement-breakpoint
CREATE INDEX "shipping_quotes_quote_number_idx" ON "shipping_quotes" USING btree ("quote_number");--> statement-breakpoint
CREATE UNIQUE INDEX "escrow_transactions_escrow_number_idx" ON "escrow_transactions" USING btree ("escrow_number");--> statement-breakpoint
CREATE UNIQUE INDEX "escrow_transactions_order_id_idx" ON "escrow_transactions" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "escrow_transactions_buyer_id_idx" ON "escrow_transactions" USING btree ("buyer_id");--> statement-breakpoint
CREATE INDEX "escrow_transactions_seller_id_idx" ON "escrow_transactions" USING btree ("seller_id");--> statement-breakpoint
CREATE INDEX "escrow_transactions_escrow_agent_id_idx" ON "escrow_transactions" USING btree ("escrow_agent_id");--> statement-breakpoint
CREATE INDEX "escrow_transactions_status_idx" ON "escrow_transactions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "escrow_transactions_created_at_idx" ON "escrow_transactions" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "payment_webhooks_provider_event_id_idx" ON "payment_webhooks" USING btree ("provider","provider_event_id");--> statement-breakpoint
CREATE INDEX "payment_webhooks_event_type_idx" ON "payment_webhooks" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "payment_webhooks_processed_idx" ON "payment_webhooks" USING btree ("processed");--> statement-breakpoint
CREATE INDEX "payment_webhooks_payment_id_idx" ON "payment_webhooks" USING btree ("payment_id");--> statement-breakpoint
CREATE INDEX "payment_webhooks_created_at_idx" ON "payment_webhooks" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "payments_payment_number_idx" ON "payments" USING btree ("payment_number");--> statement-breakpoint
CREATE INDEX "payments_provider_payment_id_idx" ON "payments" USING btree ("provider_payment_id");--> statement-breakpoint
CREATE UNIQUE INDEX "payments_idempotency_key_idx" ON "payments" USING btree ("idempotency_key");--> statement-breakpoint
CREATE INDEX "payments_order_id_idx" ON "payments" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "payments_rental_reservation_id_idx" ON "payments" USING btree ("rental_reservation_id");--> statement-breakpoint
CREATE INDEX "payments_auction_id_idx" ON "payments" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "payments_lease_contract_id_idx" ON "payments" USING btree ("lease_contract_id");--> statement-breakpoint
CREATE INDEX "payments_payer_id_idx" ON "payments" USING btree ("payer_id");--> statement-breakpoint
CREATE INDEX "payments_payee_id_idx" ON "payments" USING btree ("payee_id");--> statement-breakpoint
CREATE INDEX "payments_type_idx" ON "payments" USING btree ("type");--> statement-breakpoint
CREATE INDEX "payments_status_idx" ON "payments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "payments_provider_idx" ON "payments" USING btree ("provider");--> statement-breakpoint
CREATE INDEX "payments_created_at_idx" ON "payments" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "payments_deleted_at_idx" ON "payments" USING btree ("deleted_at");--> statement-breakpoint
CREATE UNIQUE INDEX "payouts_payout_number_idx" ON "payouts" USING btree ("payout_number");--> statement-breakpoint
CREATE INDEX "payouts_recipient_id_idx" ON "payouts" USING btree ("recipient_id");--> statement-breakpoint
CREATE INDEX "payouts_status_idx" ON "payouts" USING btree ("status");--> statement-breakpoint
CREATE INDEX "payouts_provider_payout_id_idx" ON "payouts" USING btree ("provider_payout_id");--> statement-breakpoint
CREATE INDEX "payouts_period_start_idx" ON "payouts" USING btree ("period_start");--> statement-breakpoint
CREATE INDEX "payouts_created_at_idx" ON "payouts" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "refunds_refund_number_idx" ON "refunds" USING btree ("refund_number");--> statement-breakpoint
CREATE INDEX "refunds_payment_id_idx" ON "refunds" USING btree ("payment_id");--> statement-breakpoint
CREATE INDEX "refunds_status_idx" ON "refunds" USING btree ("status");--> statement-breakpoint
CREATE INDEX "refunds_initiated_by_idx" ON "refunds" USING btree ("initiated_by");--> statement-breakpoint
CREATE INDEX "refunds_created_at_idx" ON "refunds" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "verification_records_user_id_idx" ON "verification_records" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_records_vehicle_id_idx" ON "verification_records" USING btree ("vehicle_id");--> statement-breakpoint
CREATE INDEX "verification_records_actor_id_idx" ON "verification_records" USING btree ("actor_id");--> statement-breakpoint
CREATE INDEX "verification_records_type_idx" ON "verification_records" USING btree ("type");--> statement-breakpoint
CREATE INDEX "verification_records_status_idx" ON "verification_records" USING btree ("status");--> statement-breakpoint
CREATE INDEX "verification_records_ai_estimate_idx" ON "verification_records" USING btree ("ai_estimate");--> statement-breakpoint
CREATE INDEX "verification_records_created_at_idx" ON "verification_records" USING btree ("created_at");