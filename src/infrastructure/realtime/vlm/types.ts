/**
 * VLM (Vision-Language Model) inspection adapter interface.
 *
 * Used by the verification domain to analyze uploaded vehicle photos for
 * damage, condition, odometer readings, and VIN plate legibility.
 *
 * Important: AI output is labelled an estimate and NEVER replaces human
 * inspection certification. See THREAT-MODEL.md for the trust boundary.
 */

export type VLMProvider = 'ollama' | 'vllm' | 'nim' | 'openai' | 'http' | 'mock';

export interface VLMInspectRequest {
  imageUrl: string;
  imageBase64?: string; // size-limited; preferred for privacy
  mimeType: string;
  vehicleId: string;
  inspectionType: 'damage' | 'condition' | 'vin' | 'odometer' | 'general';
  context?: {
    make?: string;
    model?: string;
    year?: number;
    reportedDamage?: string;
  };
}

export interface VLMInspectResult {
  type: 'damage' | 'condition' | 'vin' | 'odometer' | 'general';
  /** Provider-transcribed text (what the model saw). */
  observation: string;
  /** Structured findings extracted from the observation. */
  findings: Array<{
    category: string;
    description: string;
    confidence: number; // 0-1, model-reported confidence
    location?: string; // e.g. "front-left-bumper", "driver-side-door"
  }>;
  /** VIN if detected by OCR (odometer/vin inspections). */
  detectedVin?: string;
  /** Odometer reading if detected (odometer inspection). */
  detectedOdometer?: number;
  /** Bounding boxes for damage regions (normalized 0-1). */
  boundingBoxes?: Array<{
    x: number; y: number; width: number; height: number;
    label: string;
  }>;
  /** Whether the model is confident enough to act on. */
  reliable: boolean;
  /** Human-readable disclaimer. */
  disclaimer: string;
  /** Latency in ms for observability. */
  latencyMs: number;
  provider: string;
  model: string;
  requestId: string;
}

export interface VLMServiceStatus {
  configured: boolean;
  provider: VLMProvider;
  model: string | null;
  reachable: boolean;
  latencyMs?: number;
  error?: string;
}

/**
 * Contract: any VLM adapter must implement inspect() and healthCheck().
 * Never pretend an unavailable external service is operational.
 */
export interface VLMAdapter {
  inspect(req: VLMInspectRequest): Promise<VLMInspectResult>;
  healthCheck(): Promise<VLMServiceStatus>;
}
