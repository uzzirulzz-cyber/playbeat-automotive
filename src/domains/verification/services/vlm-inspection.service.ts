/**
 * VLM inspection service layer.
 *
 * Orchestrates: adapter health check -> VLM inspect -> persistence as a
 * verification_record flagged as an AI estimate.
 *
 * Trust boundary: this service never certifies anything. It records what the
 * model observed, always labelled as an estimate. Human review is required
 * before any AI finding can influence verification level.
 */

import type {
  VLMAdapter,
  VLMInspectRequest,
  VLMInspectResult,
} from '../../../infrastructure/realtime/vlm/types';
import { getDb } from '../../../infrastructure/database/client';
import { verificationRecords, type VerificationRecord } from '../../../infrastructure/database/schema/12-verification-records';
import { eq, desc } from 'drizzle-orm';
import { createLogger } from '../../../infrastructure/observability/logger';

const log = createLogger({ component: 'vlm-inspection-service' });

export interface VLMInspectionOutcome {
  requestId: string;
  result: VLMInspectResult;
  recordId: string;
  /** Always true — AI output is never a certification. */
  isEstimate: true;
}

export type InspectionType = VLMInspectRequest['inspectionType'];

export interface InspectionRecordDto {
  id: string;
  type: string;
  status: string;
  aiEstimate: boolean;
  observation: string;
  findings: VLMInspectResult['findings'];
  detectedVin: string | null;
  detectedOdometer: number | null;
  reliable: boolean;
  disclaimer: string | null;
  latencyMs: number | null;
  provider: string | null;
  model: string | null;
  createdAt: Date;
}

export class VlmInspectionService {
  constructor(private readonly adapter: VLMAdapter) {}

  async inspectVehicle(
    vehicleId: string,
    imageUrl: string,
    inspectionType: InspectionType,
    actorId: string,
    context?: VLMInspectRequest['context'],
  ): Promise<VLMInspectionOutcome> {
    const requestId = crypto.randomUUID();
    const serviceLog = log.child({ requestId, vehicleId, actorId, inspectionType });

    serviceLog.info('inspection.start');

    // Health-check first: fail fast with an honest error instead of a
    // misleading partial result.
    const health = await this.adapter.healthCheck();
    if (!health.reachable) {
      serviceLog.error('adapter.unreachable', { provider: health.provider, error: health.error });
      throw new Error(
        `VLM inspection service unavailable (${health.provider}): ${health.error ?? 'unreachable'}`,
      );
    }

    const request: VLMInspectRequest = {
      imageUrl,
      vehicleId,
      inspectionType,
      context,
      mimeType: 'image/jpeg',
    };

    const result = await this.adapter.inspect(request);

    serviceLog.info('inspection.complete', {
      reliable: result.reliable,
      findingsCount: result.findings.length,
      latencyMs: result.latencyMs,
    });

    const inserted = await getDb()
      .insert(verificationRecords)
      .values({
        vehicleId,
        actorId,
        type: 'ai_inspection',
        subtype: inspectionType,
        status: 'completed',
        aiEstimate: true,
        aiProvider: result.provider,
        aiModel: result.model,
        observation: result.observation,
        findings: result.findings as unknown as Record<string, unknown>,
        detectedVin: result.detectedVin ?? null,
        detectedOdometer: result.detectedOdometer ?? null,
        reliable: result.reliable,
        disclaimer: result.disclaimer,
        latencyMs: result.latencyMs,
        metadata: { requestId },
      })
      .returning({ id: verificationRecords.id });

    const recordId = inserted[0] ? inserted[0].id : requestId;

    return {
      requestId,
      result,
      recordId,
      isEstimate: true,
    };
  }

  async listInspections(vehicleId: string): Promise<InspectionRecordDto[]> {
    const rows = await getDb()
      .select()
      .from(verificationRecords)
      .where(eq(verificationRecords.vehicleId, vehicleId))
      .orderBy(desc(verificationRecords.createdAt))
      .limit(50);

    return rows.map((row) => ({
      id: row.id,
      type: row.subtype ?? row.type,
      status: row.status,
      aiEstimate: row.aiEstimate,
      observation: row.observation ?? '',
      findings: (row.findings as unknown as VLMInspectResult['findings']) ?? [],
      detectedVin: row.detectedVin,
      detectedOdometer: row.detectedOdometer,
      reliable: row.reliable,
      disclaimer: row.disclaimer,
      latencyMs: row.latencyMs,
      provider: row.aiProvider,
      model: row.aiModel,
      createdAt: row.createdAt,
    }));
  }
}
