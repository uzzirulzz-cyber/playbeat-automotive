import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MockVLMAdapter } from './mock-adapter';
import type { VLMInspectRequest } from '../types';

describe('MockVLMAdapter', () => {
  let adapter: MockVLMAdapter;

  beforeEach(() => {
    adapter = new MockVLMAdapter();
  });

  it('healthCheck reports reachable with mock model', async () => {
    const status = await adapter.healthCheck();
    expect(status.configured).toBe(true);
    expect(status.provider).toBe('mock');
    expect(status.reachable).toBe(true);
    expect(status.model).toBe('mock-vlm-inspector-v1');
  });

  it('inspect returns structured findings for damage type', async () => {
    const req: VLMInspectRequest = {
      imageUrl: 'https://example.com/damage.jpg',
      vehicleId: 'veh-123',
      inspectionType: 'damage',
      mimeType: 'image/jpeg',
    };

    const result = await adapter.inspect(req);

    expect(result.type).toBe('damage');
    expect(result.provider).toBe('mock');
    expect(result.model).toBe('mock-vlm-inspector-v1');
    expect(result.findings.length).toBeGreaterThan(0);
    expect(result.findings[0]?.confidence).toBeGreaterThanOrEqual(0.7);
    expect(result.findings[0]?.confidence).toBeLessThanOrEqual(1.0);
    expect(result.disclaimer).toContain('simulated');
    expect(result.reliable).toBe(true);
    expect(result.latencyMs).toBeGreaterThanOrEqual(0);
  });

  it('inspect returns VIN detection for vin type', async () => {
    const req: VLMInspectRequest = {
      imageUrl: 'https://example.com/vin.jpg',
      vehicleId: 'veh-123',
      inspectionType: 'vin',
      mimeType: 'image/jpeg',
    };

    const result = await adapter.inspect(req);

    expect(result.type).toBe('vin');
    expect(result.detectedVin).toBeDefined();
    expect(result.detectedVin?.length).toBe(17);
    expect(typeof result.detectedVin).toBe('string');
  });

  it('inspect returns odometer detection for odometer type', async () => {
    const req: VLMInspectRequest = {
      imageUrl: 'https://example.com/odometer.jpg',
      vehicleId: 'veh-123',
      inspectionType: 'odometer',
      mimeType: 'image/jpeg',
    };

    const result = await adapter.inspect(req);

    expect(result.type).toBe('odometer');
    expect(typeof result.detectedOdometer).toBe('number');
    expect(result.detectedOdometer).toBeGreaterThanOrEqual(0);
  });

  it('deterministic results for same vehicle+type', async () => {
    const req: VLMInspectRequest = {
      imageUrl: 'https://example.com/test.jpg',
      vehicleId: 'veh-deterministic',
      inspectionType: 'damage',
      mimeType: 'image/jpeg',
    };

    const r1 = await adapter.inspect(req);
    const r2 = await adapter.inspect(req);

    expect(r1.findings).toEqual(r2.findings);
    expect(r1.detectedVin).toEqual(r2.detectedVin);
    expect(r1.detectedOdometer).toEqual(r2.detectedOdometer);
  });

  it('includes requestId for traceability', async () => {
    const req: VLMInspectRequest = {
      imageUrl: 'https://example.com/test.jpg',
      vehicleId: 'veh-123',
      inspectionType: 'general',
      mimeType: 'image/jpeg',
    };

    const result = await adapter.inspect(req);
    expect(result.requestId).toMatch(/^mock-/);
  });
});
