# VLM Vehicle Inspection Integration

This document describes the VLM (Vision-Language Model) vehicle inspection
feature integrated into the automotive marketplace trust & verification system.

## What it does

Allows verified inspectors (or sellers during listing creation) to upload
vehicle photos and receive an AI-generated analysis covering:

- Damage detection (scratches, dents, panel condition)
- Condition assessment (exterior, interior, tires)
- VIN plate OCR / legibility check
- Odometer reading extraction
- General vehicle condition notes

## Trust boundary (read first)

The VLM output is **always labelled an estimate**. It never replaces human
inspection certification, and verification badges are never granted based on
AI findings alone.

Per the master engineering prompt:

- AI-generated valuations and inspection estimates must be labelled as
  estimates, explain their data basis, and never be represented as certified
  appraisals or inspections.
- AI must never autonomously approve identity documents, transfer vehicle
  ownership, release payments, or finalize regulated transactions.
- Verification badges are granted only after actual verification workflows
  succeed (human review of documents, registration, inspection certificates).

Every inspection result is persisted as a `verification_record` with
`ai_estimate = true` and carries a disclaimer stating it is not a certified
inspection.

## Architecture

```
src/infrastructure/realtime/vlm/
├── types.ts              # VLMInspectRequest / VLMInspectResult / VLMAdapter
├── factory.ts            # Adapter selection from VLM_PROVIDER
└── adapters/
    ├── mock-adapter.ts   # Deterministic stub (dev/test/CI)
    └── http-adapter.ts   # OpenAI-compatible HTTP client (production)
```

```
src/domains/verification/services/vlm-inspection.service.ts   # Orchestration
src/app/api/verification/inspect/route.ts                      # POST /api/verification/inspect
src/app/api/vlm/health/route.ts                                # GET /api/vlm/health
```

## Providers

| Provider | `VLM_PROVIDER` | Use case |
|----------|----------------|----------|
| mock | `mock` | Development, testing, CI. Returns deterministic, clearly-simulated results. |
| http | `http` | Production. Any OpenAI-compatible endpoint (Ollama, vLLM, NVIDIA NIM, OpenAI). |

### Self-hosted with NVIDIA Model-Optimizer

For GPU-equipped infrastructure, use [NVIDIA Model-Optimizer](https://github.com/NVIDIA/Model-Optimizer)
to quantize a VLM, serve it via vLLM or TensorRT-LLM on your own hardware, then
set `VLM_BASE_URL` to the local endpoint. This keeps vehicle inspection data
on-premises and avoids third-party API keys for sensitive vehicle imagery.

## Environment variables

```bash
# Provider selection
VLM_PROVIDER=mock           # or 'http'

# http provider (required when VLM_PROVIDER=http)
VLM_BASE_URL=http://localhost:11434/v1   # Ollama example
VLM_API_KEY=                                            # optional, depending on provider
VLM_MODEL=llama-3.2-vision:11b
```

See `.env.example` for the full list with comments.

## API

### POST /api/verification/inspect

**Auth:** required (Better Auth session).

**Body:**

```json
{
  "vehicleId": "uuid",
  "imageUrl": "https://storage.example.com/...",
  "inspectionType": "damage",     // damage | condition | vin | odometer | general
  "context": {
    "make": "Toyota",
    "model": "Camry",
    "year": 2021,
    "reportedDamage": "front bumper scratch"
  }
}
```

**Response:**

```json
{
  "requestId": "uuid",
  "recordId": "uuid",
  "result": {
    "type": "damage",
    "observation": "...",
    "findings": [
      { "category": "scratch", "description": "...", "confidence": 0.84, "location": "front-left-bumper" }
    ],
    "detectedVin": null,
    "detectedOdometer": null,
    "reliable": true,
    "disclaimer": "...",
    "latencyMs": 1240,
    "provider": "mock",
    "model": "mock-vlm-inspector-v1",
    "requestId": "uuid"
  },
  "isEstimate": true
}
```

### GET /api/vlm/health

Reports whether the configured VLM adapter is reachable. **Never pretends
an unavailable external service is operational.**

```json
{ "configured": true, "provider": "mock", "model": "mock-vlm-inspector-v1", "reachable": true, "latencyMs": 2 }
```

## Testing

- `MockVLMAdapter` returns deterministic results keyed by `vehicleId` +
  `inspectionType` — same input always yields the same output.
- Tests live at `src/infrastructure/realtime/vlm/adapters/mock-adapter.test.ts`.
- `npm run test` runs all unit tests including VLM adapter tests.

## Rate limiting

The inspect route applies an in-memory limit of 10 requests per minute per
authenticated user. Multi-instance deployments should swap this for
Upstash Redis-backed rate limiting.

## Deployment notes

- The `mock` provider logs a warning if used in `NODE_ENV=production`.
- The `http` provider throws an honest error when unreachable — the API
  never falls back silently to simulated results.
- Vehicle images should be uploaded through the signed-upload flow
  (`/api/uploads/sign`) so image URLs are temporary and access-controlled.
- VLM prompts instruct the model not to invent details or certify condition.
