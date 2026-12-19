/**
 * Mock VLM adapter for development, testing, and CI.
 *
 * Returns deterministic, clearly-labelled AI estimates. Never used in
 * production unless VLM_PROVIDER=mock is explicitly set (which itself
 * requires an env var opt-in and logs a warning).
 */

import type {
  VLMAdapter,
  VLMInspectRequest,
  VLMInspectResult,
  VLMServiceStatus,
} from '../types';

const MOCK_MODEL = 'mock-vlm-inspector-v1';

function deterministicSeed(text: string): number {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function confidenceFor(seed: number): number {
  return 0.72 + (seed % 1000) / 5000; // 0.72 .. 0.92
}

export class MockVLMAdapter implements VLMAdapter {
  private readonly requestId = `mock-${crypto.randomUUID()}`;

  async inspect(req: VLMInspectRequest): Promise<VLMInspectResult> {
    const start = Date.now();
    const seed = deterministicSeed(req.vehicleId + req.inspectionType);

    const baseFindings: Array<{
      category: string;
      description: string;
      location?: string;
    }> = [];

    switch (req.inspectionType) {
      case 'damage': {
        baseFindings.push(
          {
            category: 'scratch',
            description: 'Light surface scratch, likely repairable without panel replacement.',
            location: 'front-left-bumper',
          },
          {
            category: 'dent',
            description: 'Minor dent below headlight, no structural damage indicated.',
            location: 'front-left-fender',
          },
        );
        break;
      }
      case 'condition': {
        baseFindings.push(
          {
            category: 'exterior',
            description: 'Overall exterior condition consistent with reported mileage.',
            location: 'full-vehicle',
          },
          {
            category: 'interior',
            description: 'Interior shows normal wear consistent with age.',
            location: 'cabin',
          },
          {
            category: 'tires',
            description: 'Tire tread depth appears within safe limits.',
            location: 'wheels',
          },
        );
        break;
      }
      case 'vin': {
        baseFindings.push({
          category: 'vin',
          description: 'VIN plate visible and legible on driver-side door jamb.',
          location: 'door-jamb',
        });
        break;
      }
      case 'odometer': {
        baseFindings.push({
          category: 'odometer',
          description: 'Odometer reading visible; no signs of tampering detected in this image.',
          location: 'instrument-cluster',
        });
        break;
      }
      case 'general': {
        baseFindings.push({
          category: 'general',
          description: 'Vehicle appears in fair condition; further human inspection recommended.',
          location: 'full-vehicle',
        });
        break;
      }
    }

    const findings = baseFindings.map((f) => ({
      ...f,
      confidence: confidenceFor(seed),
    }));

    const latencyMs = Date.now() - start;

    return {
      type: req.inspectionType,
      observation: `Mock AI analysis of ${req.inspectionType} inspection for vehicle ${req.vehicleId}. ` +
        `This is a simulated response for development and testing only.`,
      findings,
      detectedVin: req.inspectionType === 'vin' ? `1HGCM82633A${String(seed).slice(-6)}` : undefined,
      detectedOdometer: req.inspectionType === 'odometer' ? Math.floor(seed / 100000) * 1000 : undefined,
      reliable: true,
      disclaimer: 'This is a simulated AI-generated estimate for development/testing. ' +
        'It does not constitute a certified inspection and must not be used for ' +
        'ownership transfer, insurance claims, or regulatory purposes.',
      latencyMs,
      provider: 'mock',
      model: MOCK_MODEL,
      requestId: this.requestId,
    };
  }

  async healthCheck(): Promise<VLMServiceStatus> {
    return {
      configured: true,
      provider: 'mock',
      model: MOCK_MODEL,
      reachable: true,
      latencyMs: 2,
      error: undefined,
    };
  }
}
