/**
 * Development seed script.
 *
 * Populates the database with minimal reference data so a fresh clone can
 * run the application and core tests without production credentials.
 */

import { getDb, resetDbForTests } from '../src/infrastructure/database/client';
import {
  manufacturers,
  vehicleModels,
  vehicleGenerations,
  vehicleTrims,
} from '../src/infrastructure/database/schema/02-automotive-catalog';
import { eq } from 'drizzle-orm';

const db = getDb();

async function seed() {
  console.log('🌱 Seeding development data...');

  // Manufacturers
  const mfrs = await db.insert(manufacturers).values([
    {
      name: 'Toyota',
      displayName: 'Toyota',
      country: 'JP',
      foundedYear: 1937,
      headquarters: 'Toyota City, Japan',
      website: 'https://www.toyota.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'toyota' },
    },
    {
      name: 'BMW',
      displayName: 'BMW',
      country: 'DE',
      foundedYear: 1916,
      headquarters: 'Munich, Germany',
      website: 'https://www.bmw.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'bmw' },
    },
    {
      name: 'Mercedes-Benz',
      displayName: 'Mercedes-Benz',
      country: 'DE',
      foundedYear: 1926,
      headquarters: 'Stuttgart, Germany',
      website: 'https://www.mercedes-benz.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'mercedes' },
    },
    {
      name: 'Porsche',
      displayName: 'Porsche',
      country: 'DE',
      foundedYear: 1931,
      headquarters: 'Stuttgart, Germany',
      website: 'https://www.porsche.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'porsche' },
    },
    {
      name: 'Ferrari',
      displayName: 'Ferrari',
      country: 'IT',
      foundedYear: 1939,
      headquarters: 'Maranello, Italy',
      website: 'https://www.ferrari.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'ferrari' },
    },
    {
      name: 'Lamborghini',
      displayName: 'Lamborghini',
      country: 'IT',
      foundedYear: 1963,
      headquarters: 'Sant\'Agata Bolognese, Italy',
      website: 'https://www.lamborghini.com',
      isActive: true,
      isVerified: true,
      marketRegions: ['global'],
      metadata: { alias: 'lamborghini' },
    },
  ]).returning().execute();

  console.log(`  ✓ ${mfrs.length} manufacturers`);

  // Models
  const toyota = mfrs.find((m) => m.name === 'Toyota');
  const bmw = mfrs.find((m) => m.name === 'BMW');
  const mercedes = mfrs.find((m) => m.name === 'Mercedes-Benz');
  const porsche = mfrs.find((m) => m.name === 'Porsche');

  const models = await db.insert(vehicleModels).values([
    { manufacturerId: toyota!.id, name: 'Camry', displayName: 'Toyota Camry', category: 'passenger_automobile', startYear: 1982, isActive: true, marketRegions: ['global'] },
    { manufacturerId: toyota!.id, name: 'Supra', displayName: 'Toyota Supra', category: 'passenger_automobile', startYear: 1978, isActive: true, marketRegions: ['global'] },
    { manufacturerId: bmw!.id, name: 'M3', displayName: 'BMW M3', category: 'passenger_automobile', startYear: 1986, isActive: true, marketRegions: ['global'] },
    { manufacturerId: bmw!.id, name: 'M5', displayName: 'BMW M5', category: 'passenger_automobile', startYear: 1984, isActive: true, marketRegions: ['global'] },
    { manufacturerId: mercedes!.id, name: 'E-Class', displayName: 'Mercedes-Benz E-Class', category: 'passenger_automobile', startYear: 1953, isActive: true, marketRegions: ['global'] },
    { manufacturerId: mercedes!.id, name: 'S-Class', displayName: 'Mercedes-Benz S-Class', category: 'passenger_automobile', startYear: 1972, isActive: true, marketRegions: ['global'] },
    { manufacturerId: porsche!.id, name: '911', displayName: 'Porsche 911', category: 'passenger_automobile', startYear: 1964, isActive: true, marketRegions: ['global'] },
    { manufacturerId: porsche!.id, name: 'Cayman', displayName: 'Porsche Cayman', category: 'passenger_automobile', startYear: 2005, isActive: true, marketRegions: ['global'] },
  ]).returning().execute();

  console.log(`  ✓ ${models.length} vehicle models`);

  // Generations
  const camry = models.find((m) => m.name === 'Camry');
  const m3 = models.find((m) => m.name === 'M3');
  const porsche911 = models.find((m) => m.name === '911');

  const generations = await db.insert(vehicleGenerations).values([
    { modelId: camry!.id, name: 'XV70', code: 'XV70', startYear: 2017, isActive: true, chassisCode: 'XV70', platformCode: 'TNGA-K' },
    { modelId: m3!.id, name: 'G80', code: 'G80', startYear: 2020, isActive: true, chassisCode: 'G80', platformCode: 'CLAR' },
    { modelId: porsche911!.id, name: '992', code: '992', startYear: 2019, isActive: true, chassisCode: '992', platformCode: 'MSB' },
  ]).returning().execute();

  console.log(`  ✓ ${generations.length} generations`);

  // Trims
  const xv70 = generations.find((g) => g.code === 'XV70');
  const g80 = generations.find((g) => g.code === 'G80');
  const porsche992 = generations.find((g) => g.code === '992');

  await db.insert(vehicleTrims).values([
    {
      generationId: xv70!.id,
      name: 'XSE',
      code: 'XSE',
      bodyType: 'sedan',
      doors: 4,
      seats: 5,
      engineDisplacement: '2.5',
      engineConfig: 'inline_4',
      cylinders: 4,
      horsepower: 203,
      torque: 184,
      torqueRpm: 5000,
      horsepowerRpm: 6600,
      compressionRatio: '14.0',
      fuelType: 'gasoline',
      fuelCapacity: '60.6',
      fuelConsumptionCombined: '7.6',
      co2Emissions: 173,
      transmission: 'automatic',
      gears: 8,
      drivetrain: 'fwd',
      acceleration0to100: '8.4',
      topSpeed: 200,
      length: '4885',
      width: '1840',
      height: '1445',
      wheelbase: '2825',
      curbWeight: 1550,
      availableExteriorColors: ['Super White', 'Midnight Black', 'Blueprint', 'Ruby Flare Pearl'],
      availableInteriorColors: ['Black', 'Macadamia'],
      isActive: true,
    },
    {
      generationId: g80!.id,
      name: 'Competition',
      code: 'COMP',
      bodyType: 'sedan',
      doors: 4,
      seats: 5,
      engineDisplacement: '3.0',
      engineConfig: 'inline_6',
      cylinders: 6,
      horsepower: 503,
      torque: 650,
      torqueRpm: 2750,
      horsepowerRpm: 6250,
      compressionRatio: '10.2',
      fuelType: 'gasoline',
      fuelCapacity: '59',
      fuelConsumptionCombined: '10.2',
      co2Emissions: 232,
      transmission: 'automatic',
      gears: 8,
      drivetrain: 'awd',
      acceleration0to100: '3.9',
      topSpeed: 290,
      length: '4794',
      width: '1903',
      height: '1436',
      wheelbase: '2857',
      curbWeight: 1865,
      availableExteriorColors: ['Isle of Man Green', 'Toronto Red', 'Frozen Pure Grey'],
      availableInteriorColors: ['Black Merino', 'Silverstone Merino'],
      isActive: true,
    },
    {
      generationId: porsche992!.id,
      name: 'Carrera S',
      code: 'CARRERA_S',
      bodyType: 'coupe',
      doors: 2,
      seats: 4,
      engineDisplacement: '3.0',
      engineConfig: 'flat_6',
      cylinders: 6,
      horsepower: 443,
      torque: 530,
      torqueRpm: 2300,
      horsepowerRpm: 6500,
      compressionRatio: '10.1',
      fuelType: 'gasoline',
      fuelCapacity: '64',
      fuelConsumptionCombined: '10.8',
      co2Emissions: 245,
      transmission: 'dual_clutch',
      gears: 8,
      drivetrain: 'rwd',
      acceleration0to100: '3.7',
      topSpeed: 308,
      length: '4535',
      width: '1852',
      height: '1300',
      wheelbase: '2450',
      curbWeight: 1530,
      availableExteriorColors: ['GT Silver Metallic', 'Racing Yellow', 'Gentian Blue Metallic'],
      availableInteriorColors: ['Black', 'Bordeaux Red', 'Chalk'],
      isActive: true,
    },
  ]).returning().execute();

  console.log('  ✓ Trims seeded');
  console.log('✅ Seeding complete.');
}

if (require.main === module) {
  seed()
    .catch((err) => {
      console.error('Seeding failed:', err);
      process.exit(1);
    })
    .finally(() => {
      process.exit(0);
    });
}
