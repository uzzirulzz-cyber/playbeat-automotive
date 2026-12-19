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

// =============================================================================
// ENUMS
// =============================================================================

export const vehicleCategoryEnum = pgEnum('vehicle_category', [
  'passenger_automobile',
  'motorcycle',
  'commercial_vehicle',
  'recreational_vehicle',
  'automotive_component',
]);

export const bodyTypeEnum = pgEnum('body_type', [
  // Passenger
  'sedan',
  'coupe',
  'convertible',
  'hatchback',
  'wagon',
  'suv',
  'crossover',
  'pickup',
  'van',
  'minivan',
  'limousine',
  'roadster',
  'grand_tourer',
  'supercar',
  'hypercar',
  'off_road',
  'armored',
  'chauffeur',
  'classic',
  'vintage',
  'collector',
  'modified',
  // Motorcycle
  'super_sport',
  'naked',
  'adventure',
  'touring',
  'cruiser',
  'cafe_racer',
  'scrambler',
  'enduro',
  'motocross',
  'dirt_bike',
  'scooter',
  'maxi_scooter',
  'moped',
  'classic_motorcycle',
  'vintage_motorcycle',
  'custom_motorcycle',
  'racing_motorcycle',
  'three_wheel',
  'trike',
  // Commercial
  'light_commercial',
  'heavy_duty_truck',
  'tractor_unit',
  'semi_trailer',
  'cargo_truck',
  'refrigerated_truck',
  'tanker',
  'dump_truck',
  'concrete_mixer',
  'bus',
  'coach',
  'minibus',
  'delivery_van',
  'ambulance',
  'fire_engine',
  'recovery_vehicle',
  'construction_vehicle',
  'agricultural_vehicle',
  'tractor',
  'specialized_industrial',
  // Recreational
  'atv',
  'utv',
  'quad_bike',
  'golf_cart',
  'snowmobile',
  'motorhome',
  'campervan',
  'caravan',
  'off_road_recreational',
  'competition_vehicle',
  'track_car',
  'racing_kart',
]);

export const fuelTypeEnum = pgEnum('fuel_type', [
  'gasoline',
  'diesel',
  'electric',
  'hybrid',
  'plug_in_hybrid',
  'hydrogen',
  'cng',
  'lpg',
  'ethanol',
  'biodiesel',
  'flex_fuel',
]);

export const transmissionTypeEnum = pgEnum('transmission_type', [
  'manual',
  'automatic',
  'cvt',
  'dual_clutch',
  'automated_manual',
  'single_speed', // Electric
  'semi_automatic',
]);

export const drivetrainEnum = pgEnum('drivetrain', [
  'fwd',
  'rwd',
  'awd',
  '4wd',
  'front_engine_rwd',
  'front_engine_fwd',
  'mid_engine_rwd',
  'rear_engine_rwd',
]);

export const engineConfigEnum = pgEnum('engine_config', [
  'inline_2',
  'inline_3',
  'inline_4',
  'inline_5',
  'inline_6',
  'v4',
  'v6',
  'v8',
  'v10',
  'v12',
  'v16',
  'flat_2',
  'flat_4',
  'flat_6',
  'flat_8',
  'flat_12',
  'rotary',
  'electric',
  'twin_electric',
  'triple_electric',
  'quad_electric',
]);

export const vehicleConditionEnum = pgEnum('vehicle_condition', [
  'new',
  'used',
  'certified_pre_owned',
  'restored',
  'classic',
  'vintage',
  'damaged',
  'salvage',
  'non_running',
  'for_parts',
]);

export const registrationStatusEnum = pgEnum('registration_status', [
  'registered',
  'unregistered',
  'export_only',
  'race_only',
  'show_only',
  'expired',
  'suspended',
]);

export const marketRegionEnum = pgEnum('market_region', [
  'global',
  'north_america',
  'south_america',
  'europe',
  'middle_east',
  'africa',
  'asia_pacific',
  'china',
  'japan',
  'korea',
  'india',
  'australia',
  'new_zealand',
  'gcc',
  'asean',
  'eu',
  'efta',
  'nafta',
  'usmca',
]);

// =============================================================================
// MANUFACTURERS TABLE
// =============================================================================

export const manufacturers = pgTable(
  'manufacturers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 100 }).notNull().unique(),
    displayName: varchar('display_name', { length: 100 }),
    shortName: varchar('short_name', { length: 20 }),
    country: varchar('country', { length: 100 }).notNull(),
    foundedYear: integer('founded_year'),
    headquarters: varchar('headquarters', { length: 200 }),
    website: varchar('website', { length: 255 }),
    logoUrl: varchar('logo_url', { length: 500 }),
    logoDarkUrl: varchar('logo_dark_url', { length: 500 }),
    description: text('description'),
    isActive: boolean('is_active').default(true).notNull(),
    isVerified: boolean('is_verified').default(false).notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    marketRegions: marketRegionEnum('market_regions').array().default(['global']).notNull(),
    parentManufacturerId: uuid('parent_manufacturer_id'),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    nameIdx: uniqueIndex('manufacturers_name_idx').on(table.name),
    countryIdx: index('manufacturers_country_idx').on(table.country),
    isActiveIdx: index('manufacturers_is_active_idx').on(table.isActive),
    parentIdx: index('manufacturers_parent_idx').on(table.parentManufacturerId),
    deletedAtIdx: index('manufacturers_deleted_at_idx').on(table.deletedAt),
  })
);

// =============================================================================
// VEHICLE MODELS TABLE
// =============================================================================

export const vehicleModels = pgTable(
  'vehicle_models',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    manufacturerId: uuid('manufacturer_id')
      .notNull()
      .references(() => manufacturers.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    displayName: varchar('display_name', { length: 100 }),
    category: vehicleCategoryEnum('category').notNull(),
    description: text('description'),
    startYear: integer('start_year').notNull(),
    endYear: integer('end_year'),
    isActive: boolean('is_active').default(true).notNull(),
    marketRegions: marketRegionEnum('market_regions').array().default(['global']).notNull(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    manufacturerIdIdx: index('vehicle_models_manufacturer_id_idx').on(table.manufacturerId),
    nameIdx: index('vehicle_models_name_idx').on(table.name),
    categoryIdx: index('vehicle_models_category_idx').on(table.category),
    startYearIdx: index('vehicle_models_start_year_idx').on(table.startYear),
    isActiveIdx: index('vehicle_models_is_active_idx').on(table.isActive),
    deletedAtIdx: index('vehicle_models_deleted_at_idx').on(table.deletedAt),
    manufacturerNameUnique: uniqueIndex('vehicle_models_manufacturer_name_unique').on(
      table.manufacturerId,
      table.name
    ),
  })
);

// =============================================================================
// VEHICLE GENERATIONS TABLE
// =============================================================================

export const vehicleGenerations = pgTable(
  'vehicle_generations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    modelId: uuid('model_id')
      .notNull()
      .references(() => vehicleModels.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    code: varchar('code', { length: 50 }),
    startYear: integer('start_year').notNull(),
    endYear: integer('end_year'),
    description: text('description'),
    chassisCode: varchar('chassis_code', { length: 50 }),
    platformCode: varchar('platform_code', { length: 50 }),
    isActive: boolean('is_active').default(true).notNull(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    modelIdIdx: index('vehicle_generations_model_id_idx').on(table.modelId),
    nameIdx: index('vehicle_generations_name_idx').on(table.name),
    codeIdx: index('vehicle_generations_code_idx').on(table.code),
    chassisCodeIdx: index('vehicle_generations_chassis_code_idx').on(table.chassisCode),
    isActiveIdx: index('vehicle_generations_is_active_idx').on(table.isActive),
    deletedAtIdx: index('vehicle_generations_deleted_at_idx').on(table.deletedAt),
    modelCodeUnique: uniqueIndex('vehicle_generations_model_code_unique').on(
      table.modelId,
      table.code
    ),
  })
);

// =============================================================================
// VEHICLE TRIMS TABLE
// =============================================================================

export const vehicleTrims = pgTable(
  'vehicle_trims',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    generationId: uuid('generation_id')
      .notNull()
      .references(() => vehicleGenerations.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    code: varchar('code', { length: 50 }),
    bodyType: bodyTypeEnum('body_type').notNull(),
    doors: integer('doors'),
    seats: integer('seats').notNull(),
    // Engine specs
    engineDisplacement: decimal('engine_displacement', { precision: 5, scale: 2 }), // Liters
    engineConfig: engineConfigEnum('engine_config'),
    cylinders: integer('cylinders'),
    horsepower: integer('horsepower'),
    torque: integer('torque'), // Nm
    torqueRpm: integer('torque_rpm'),
    horsepowerRpm: integer('horsepower_rpm'),
    redline: integer('redline'),
    compressionRatio: decimal('compression_ratio', { precision: 4, scale: 2 }),
    // Fuel
    fuelType: fuelTypeEnum('fuel_type').notNull(),
    fuelCapacity: decimal('fuel_capacity', { precision: 5, scale: 2 }), // Liters
    fuelConsumptionCity: decimal('fuel_consumption_city', { precision: 4, scale: 1 }), // L/100km
    fuelConsumptionHighway: decimal('fuel_consumption_highway', { precision: 4, scale: 1 }),
    fuelConsumptionCombined: decimal('fuel_consumption_combined', { precision: 4, scale: 1 }),
    co2Emissions: integer('co2_emissions'), // g/km
    emissionsStandard: varchar('emissions_standard', { length: 20 }), // Euro 6, EPA Tier 3, etc.
    // Electric
    batteryCapacity: decimal('battery_capacity', { precision: 6, scale: 1 }), // kWh
    electricRange: integer('electric_range'), // km (WLTP/EPA)
    chargingAcPower: decimal('charging_ac_power', { precision: 5, scale: 1 }), // kW
    chargingDcPower: decimal('charging_dc_power', { precision: 6, scale: 1 }), // kW
    chargingTimeAc: integer('charging_time_ac'), // minutes 0-100%
    chargingTimeDc: integer('charging_time_dc'), // minutes 10-80%
    // Transmission & Drivetrain
    transmission: transmissionTypeEnum('transmission').notNull(),
    gears: integer('gears'),
    drivetrain: drivetrainEnum('drivetrain').notNull(),
    // Performance
    acceleration0to100: decimal('acceleration_0_to_100', { precision: 4, scale: 2 }), // seconds
    acceleration0to60: decimal('acceleration_0_to_60', { precision: 4, scale: 2 }), // seconds
    topSpeed: integer('top_speed'), // km/h
    quarterMile: decimal('quarter_mile', { precision: 5, scale: 2 }), // seconds
    // Dimensions
    length: decimal('length', { precision: 6, scale: 1 }), // mm
    width: decimal('width', { precision: 6, scale: 1 }), // mm
    height: decimal('height', { precision: 6, scale: 1 }), // mm
    wheelbase: decimal('wheelbase', { precision: 6, scale: 1 }), // mm
    frontTrack: decimal('front_track', { precision: 6, scale: 1 }), // mm
    rearTrack: decimal('rear_track', { precision: 6, scale: 1 }), // mm
    groundClearance: decimal('ground_clearance', { precision: 5, scale: 1 }), // mm
    curbWeight: integer('curb_weight'), // kg
    grossWeight: integer('gross_weight'), // kg
    maxPayload: integer('max_payload'), // kg
    maxTowingCapacity: integer('max_towing_capacity'), // kg
    // Wheels & Tires
    wheelSizeFront: varchar('wheel_size_front', { length: 50 }),
    wheelSizeRear: varchar('wheel_size_rear', { length: 50 }),
    tireSizeFront: varchar('tire_size_front', { length: 50 }),
    tireSizeRear: varchar('tire_size_rear', { length: 50 }),
    // Colors
    availableExteriorColors: jsonb('available_exterior_colors').$type<string[]>().default([]),
    availableInteriorColors: jsonb('available_interior_colors').$type<string[]>().default([]),
    // Features
    standardFeatures: jsonb('standard_features').$type<string[]>().default([]),
    optionalFeatures: jsonb('optional_features').$type<string[]>().default([]),
    safetyFeatures: jsonb('safety_features').$type<string[]>().default([]),
    // Metadata
    isActive: boolean('is_active').default(true).notNull(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    generationIdIdx: index('vehicle_trims_generation_id_idx').on(table.generationId),
    nameIdx: index('vehicle_trims_name_idx').on(table.name),
    codeIdx: index('vehicle_trims_code_idx').on(table.code),
    bodyTypeIdx: index('vehicle_trims_body_type_idx').on(table.bodyType),
    fuelTypeIdx: index('vehicle_trims_fuel_type_idx').on(table.fuelType),
    isActiveIdx: index('vehicle_trims_is_active_idx').on(table.isActive),
    deletedAtIdx: index('vehicle_trims_deleted_at_idx').on(table.deletedAt),
    generationCodeUnique: uniqueIndex('vehicle_trims_generation_code_unique').on(
      table.generationId,
      table.code
    ),
  })
);

// =============================================================================
// VEHICLE ATTRIBUTES TABLE (Flexible key-value for category-specific specs)
// =============================================================================

export const vehicleAttributeTypeEnum = pgEnum('vehicle_attribute_type', [
  'string',
  'number',
  'boolean',
  'decimal',
  'json',
  'enum',
]);

export const vehicleAttributes = pgTable(
  'vehicle_attributes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    trimId: uuid('trim_id')
      .notNull()
      .references(() => vehicleTrims.id, { onDelete: 'cascade' }),
    key: varchar('key', { length: 100 }).notNull(),
    label: varchar('label', { length: 200 }).notNull(),
    type: vehicleAttributeTypeEnum('type').notNull(),
    value: jsonb('value').notNull(),
    unit: varchar('unit', { length: 50 }),
    description: text('description'),
    displayOrder: integer('display_order').default(0).notNull(),
    isVisible: boolean('is_visible').default(true).notNull(),
    isFilterable: boolean('is_filterable').default(false).notNull(),
    isComparable: boolean('is_comparable').default(false).notNull(),
    enumOptions: jsonb('enum_options').$type<string[]>().default([]),
    validationRules: jsonb('validation_rules').$type<Record<string, unknown>>().default({}),
    metadata: jsonb('metadata').$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    trimIdIdx: index('vehicle_attributes_trim_id_idx').on(table.trimId),
    keyIdx: index('vehicle_attributes_key_idx').on(table.key),
    isFilterableIdx: index('vehicle_attributes_is_filterable_idx').on(table.isFilterable),
    trimKeyUnique: uniqueIndex('vehicle_attributes_trim_key_unique').on(table.trimId, table.key),
  })
);

// =============================================================================
// RELATIONS
// =============================================================================

export const manufacturersRelations = relations(manufacturers, ({ many, one }) => ({
  models: many(vehicleModels),
  parentManufacturer: one(manufacturers, {
    fields: [manufacturers.parentManufacturerId],
    references: [manufacturers.id],
    relationName: 'subBrands',
  }),
  subBrands: many(manufacturers, { relationName: 'subBrands' }),
}));

export const vehicleModelsRelations = relations(vehicleModels, ({ one, many }) => ({
  manufacturer: one(manufacturers, {
    fields: [vehicleModels.manufacturerId],
    references: [manufacturers.id],
  }),
  generations: many(vehicleGenerations),
}));

export const vehicleGenerationsRelations = relations(vehicleGenerations, ({ one, many }) => ({
  model: one(vehicleModels, {
    fields: [vehicleGenerations.modelId],
    references: [vehicleModels.id],
  }),
  trims: many(vehicleTrims),
}));

export const vehicleTrimsRelations = relations(vehicleTrims, ({ one, many }) => ({
  generation: one(vehicleGenerations, {
    fields: [vehicleTrims.generationId],
    references: [vehicleGenerations.id],
  }),
  attributes: many(vehicleAttributes),
}));

export const vehicleAttributesRelations = relations(vehicleAttributes, ({ one }) => ({
  trim: one(vehicleTrims, {
    fields: [vehicleAttributes.trimId],
    references: [vehicleTrims.id],
  }),
}));

// =============================================================================
// ZOD SCHEMAS
// =============================================================================

export const insertManufacturerSchema = createInsertSchema(manufacturers);
export const selectManufacturerSchema = createSelectSchema(manufacturers);
export type Manufacturer = z.infer<typeof selectManufacturerSchema>;
export type NewManufacturer = z.infer<typeof insertManufacturerSchema>;

export const insertVehicleModelSchema = createInsertSchema(vehicleModels);
export const selectVehicleModelSchema = createSelectSchema(vehicleModels);
export type VehicleModel = z.infer<typeof selectVehicleModelSchema>;
export type NewVehicleModel = z.infer<typeof insertVehicleModelSchema>;

export const insertVehicleGenerationSchema = createInsertSchema(vehicleGenerations);
export const selectVehicleGenerationSchema = createSelectSchema(vehicleGenerations);
export type VehicleGeneration = z.infer<typeof selectVehicleGenerationSchema>;
export type NewVehicleGeneration = z.infer<typeof insertVehicleGenerationSchema>;

export const insertVehicleTrimSchema = createInsertSchema(vehicleTrims);
export const selectVehicleTrimSchema = createSelectSchema(vehicleTrims);
export type VehicleTrim = z.infer<typeof selectVehicleTrimSchema>;
export type NewVehicleTrim = z.infer<typeof insertVehicleTrimSchema>;

export const insertVehicleAttributeSchema = createInsertSchema(vehicleAttributes);
export const selectVehicleAttributeSchema = createSelectSchema(vehicleAttributes);
export type VehicleAttribute = z.infer<typeof selectVehicleAttributeSchema>;
export type NewVehicleAttribute = z.infer<typeof insertVehicleAttributeSchema>;