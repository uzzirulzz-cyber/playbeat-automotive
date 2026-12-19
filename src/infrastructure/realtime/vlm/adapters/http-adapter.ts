/**
 * Production VLM HTTP adapter.
 *
 * Talks to any OpenAI-compatible VLM endpoint: Ollama (/v1/chat/completions),
 * vLLM, NVIDIA NIM, OpenAI. Requires VLM_PROVIDER=http plus VLM_BASE_URL.
 *
 * Never pretends the service is operational — healthCheck reports reachability
 * honestly and inspect() throws when unreachable.
 */

import type {
  VLMAdapter,
  VLMInspectRequest,
  VLMInspectResult,
  VLMServiceStatus,
  VLMProvider,
} from '../types';
import { logger } from '../../../observability/logger';

const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: Array<{ type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } }>;
}

interface ChatCompletionResponse {
  id?: string;
  choices?: Array<{
    message?: { content?: string };
    finish_reason?: string;
  }>;
}

export class HttpVLMAdapter implements VLMAdapter {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly model: string;
  private readonly provider: VLMProvider;

  constructor(config: {
    baseUrl: string;
    apiKey?: string;
    model: string;
    provider?: 'ollama' | 'vllm' | 'nim' | 'openai';
  }) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.apiKey = config.apiKey;
    this.model = config.model;
    this.provider = config.provider ?? 'ollama';
  }

  async inspect(req: VLMInspectRequest): Promise<VLMInspectResult> {
    const start = Date.now();
    const requestId = `vlm-${crypto.randomUUID()}`;
    const log = logger.child({ component: 'vlm-http', requestId, vehicleId: req.vehicleId });

    log.info('inspect.start', { inspectionType: req.inspectionType });

    let imageUrl: string;
    if (req.imageBase64) {
      imageUrl = `data:${req.mimeType};base64,${req.imageBase64}`;
    } else {
      imageUrl = req.imageUrl;
    }

    const systemPrompt =
      'You are an automotive inspection assistant. Analyze the vehicle image carefully. ' +
      'Focus only on what is visible. Do not invent details. Return a concise observation ' +
      'plus structured findings in JSON format with fields: findings (array of objects with ' +
      'category, description, confidence 0-1, optional location), detectedVin if a VIN plate ' +
      'is legible, detectedOdometer if readable. Label uncertainty explicitly. Do not ' +
      'certify condition — this is an AI estimate only.';

    const userPrompt = this.buildUserPrompt(req);

    let response: ChatCompletionResponse;
    try {
      response = await this.chatCompletions([
        { role: 'system', content: [{ type: 'text', text: systemPrompt }] },
        {
          role: 'user',
          content: [
            { type: 'text', text: userPrompt },
            { type: 'image_url', image_url: { url: imageUrl } },
          ],
        },
      ]);
    } catch (err) {
      log.error('inspect.request_failed', { error: err instanceof Error ? err.message : String(err) });
      throw new Error(
        `VLM service unavailable: ${err instanceof Error ? err.message : 'unknown error'}`,
      );
    }

    const content = response.choices?.[0]?.message?.content ?? '';
    log.info('inspect.response_received', { contentLength: content.length, latencyMs: Date.now() - start });

    const { type, observation, findings, detectedVin, detectedOdometer, boundingBoxes } =
      this.parseResult(content, req);
    return {
      type,
      observation,
      findings,
      detectedVin,
      detectedOdometer,
      boundingBoxes,
      reliable: findings.every((f) => f.confidence >= 0.6),
      disclaimer: 'This is an AI-generated estimate from a vision-language model. ' +
        'It is not a certified inspection and must not be used alone for ownership transfer, ' +
        'insurance claims, or regulatory compliance. A qualified human inspector must verify ' +
        'all findings before any transaction depends on them.',
      latencyMs: Date.now() - start,
      provider: this.provider,
      model: this.model,
      requestId,
    };
  }

  async healthCheck(): Promise<VLMServiceStatus> {
    const start = Date.now();
    try {
      const res = await fetch(`${this.baseUrl}/models`, {
        method: 'GET',
        headers: this.authHeaders(),
        signal: AbortSignal.timeout(8000),
      });
      const latencyMs = Date.now() - start;

      if (!res.ok) {
        return {
          configured: true,
          provider: this.provider,
          model: this.model,
          reachable: false,
          latencyMs,
          error: `HTTP ${res.status}`,
        };
      }

      const body = (await res.json()) as { data?: Array<{ id?: string }> };
      const available = body.data?.map((m) => m.id).filter(Boolean) ?? [];
      const reachable = available.length > 0 || available.includes(this.model);

      return {
        configured: true,
        provider: this.provider,
        model: this.model,
        reachable,
        latencyMs,
        error: reachable ? undefined : `model '${this.model}' not found among ${available.length} available models`,
      };
    } catch (err) {
      return {
        configured: true,
        provider: this.provider,
        model: this.model,
        reachable: false,
        latencyMs: Date.now() - start,
        error: err instanceof Error ? err.message : 'unreachable',
      };
    }
  }

  private async chatCompletions(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    const body = {
      model: this.model,
      messages,
      temperature: 0.2,
      max_tokens: 1000,
      stream: false,
    };

    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.authHeaders(),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(60000),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`VLM API ${res.status}: ${text.slice(0, 500)}`);
    }

    return (await res.json()) as ChatCompletionResponse;
  }

  private authHeaders(): Record<string, string> {
    if (this.apiKey) return { Authorization: `Bearer ${this.apiKey}` };
    return {};
  }

  private buildUserPrompt(req: VLMInspectRequest): string {
    const parts: string[] = [];
    parts.push(`Inspection type: ${req.inspectionType}.`);
    if (req.context?.make) parts.push(`Make: ${req.context.make}.`);
    if (req.context?.model) parts.push(`Model: ${req.context.model}.`);
    if (req.context?.year) parts.push(`Year: ${req.context.year}.`);
    if (req.context?.reportedDamage) parts.push(`Reported damage: ${req.context.reportedDamage}.`);
    parts.push('Focus your analysis on the requested inspection type.');

    return parts.join(' ');
  }

  private parseResult(
    content: string,
    req: VLMInspectRequest,
  ): {
    type: VLMInspectResult['type'];
    observation: string;
    findings: VLMInspectResult['findings'];
    detectedVin: string | undefined;
    detectedOdometer: number | undefined;
    boundingBoxes: VLMInspectResult['boundingBoxes'];
  } {
    // Try to extract JSON from the response; fall back to plain text parsing.
    let findings: VLMInspectResult['findings'] = [];
    let detectedVin: string | undefined;
    let detectedOdometer: number | undefined;

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        if (Array.isArray(parsed.findings)) {
          findings = parsed.findings.map((f: { category?: unknown; description?: unknown; confidence?: unknown; location?: unknown }) => ({
            category: String(f.category ?? 'general'),
            description: String(f.description ?? ''),
            confidence: Math.min(1, Math.max(0, Number(f.confidence ?? 0.5))),
            location: f.location ? String(f.location) : undefined,
          }));
        }
        if (parsed.detectedVin) detectedVin = String(parsed.detectedVin);
        if (parsed.detectedOdometer !== undefined) detectedOdometer = Number(parsed.detectedOdometer);
      } catch {
        // Fall through to text-only observation.
      }
    }

    if (findings.length === 0) {
      findings = [
        {
          category: 'general',
          description: content.slice(0, 500) || 'No usable output from model.',
          confidence: 0.5,
        },
      ];
    }

    return {
      type: req.inspectionType,
      observation: content,
      findings,
      detectedVin,
      detectedOdometer,
      boundingBoxes: undefined,
    };
  }
}
