/**
 * Heritage Recognition Service (frontend client)
 *
 * Sends an image to the backend /api/recognize endpoint, which runs the
 * Google Gemini vision pipeline and cross-checks the answer against the
 * verified monument database.
 *
 * Honesty contract:
 *  - There is NO client-side fake/demo result. If the backend is
 *    unreachable or Gemini is not configured, this service throws a
 *    descriptive error that the Scan page surfaces to the user.
 *  - Reference-image scans download a verified monument photograph and
 *    submit it to the very same real pipeline — the result is whatever
 *    Gemini actually reports, never a hardcoded answer.
 */

import type { RecognitionResult } from '../../types';
import { DEMO_SITES } from '../../data/demo/heritage-sites';

const API_BASE = import.meta.env.VITE_AI_API_URL || 'http://localhost:3001';

export const PROCESSING_STAGES = [
  { id: 'upload',   label: 'Uploading image…',                 duration: 400 },
  { id: 'visual',   label: 'Gemini analysing visual features…', duration: 600 },
  { id: 'matching', label: 'Cross-checking monument database…', duration: 700 },
  { id: 'context',  label: 'Preparing historical context…',     duration: 400 },
];

/** Errors that should be shown verbatim to the user on the Scan page. */
export class RecognitionUnavailableError extends Error {}

// ── Backend call ──────────────────────────────────────────────────────────────
async function callBackend(imageData: Blob | string): Promise<RecognitionResult | null> {
  const formData = new FormData();

  if (imageData instanceof Blob) {
    formData.append('image', imageData, 'capture.jpg');
  } else {
    formData.append('image_base64', imageData);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/recognize`, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(45_000),
    });
  } catch {
    throw new RecognitionUnavailableError(
      'The recognition backend is not reachable. Start it with: cd backend && npm run dev (and set GEMINI_API_KEY in backend/.env).',
    );
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new RecognitionUnavailableError(err.error || `Recognition failed (HTTP ${response.status}).`);
  }

  const data = await response.json();

  // Honest unavailability responses from the backend map to the same error path.
  if (data.matchMethod === 'unavailable') {
    throw new RecognitionUnavailableError(
      data.confidence_reason ||
      data.overview ||
      'AI identification is unavailable on the server.',
    );
  }

  // Normalise into RecognitionResult shape.
  const alternatives: { name: string; confidence: number }[] = Array.isArray(data.alternative_matches)
    ? data.alternative_matches
        .filter((a: unknown): a is { name?: string; confidence?: number } => Boolean(a) && typeof a === 'object')
        .map((a: { name?: string; confidence?: number }) => ({
          name: String(a.name ?? 'Candidate'),
          confidence: Math.round(Number(a.confidence ?? 0) * 100),
        }))
        .filter((a: { name: string }) => a.name && a.name.toLowerCase() !== 'unknown structure')
    : [];

  return {
    siteId:            data.siteId ?? null,
    siteName:          data.siteName ?? 'Unknown structure',
    confidence:        Math.round(Number(data.confidence ?? 0)),
    location:          data.location ?? '',
    period:            data.historical_period ?? '',
    overview:          data.overview ?? null,
    notable_facts:     data.notable_facts ?? [],
    architectural_style: data.architectural_style ?? null,
    builder:           data.builder ?? null,
    cultural_significance: data.cultural_significance ?? null,
    visitor_info:      data.visitor_info ?? null,
    visual_evidence:   data.visual_evidence ?? [],
    alternatives,
    confidence_reason: data.confidence_reason ?? null,
    verified_data:     Boolean(data.verified_data),
    model:             data.model ?? null,
    is_heritage_site:  data.is_heritage_site !== false,
    isDemo:            Boolean(data.isDemo),
    matchMethod:       data.matchMethod ?? 'vision-ai',
    provider:          data.provider ?? 'backend',
  };
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Identify a monument from a camera capture or an uploaded file.
 * Throws RecognitionUnavailableError when the pipeline cannot run honestly.
 */
export async function identifyHeritage(imageData: Blob | string): Promise<RecognitionResult | null> {
  return callBackend(imageData);
}

/**
 * Reference scan: submits a verified monument photograph from the curated
 * dataset to the SAME real Gemini pipeline. Used by the "try a reference
 * photo" tiles on the Scan page — never returns a hardcoded answer.
 */
export async function recognizeFromReferenceImage(siteId: string): Promise<RecognitionResult | null> {
  const site = DEMO_SITES.find((s) => s.id === siteId);
  if (!site?.featured_image) {
    throw new RecognitionUnavailableError('Reference photograph unavailable for this monument.');
  }

  const resp = await fetch(site.featured_image, { signal: AbortSignal.timeout(12_000) });
  if (!resp.ok) {
    throw new RecognitionUnavailableError('Could not load the reference photograph for scanning.');
  }
  const blob = await resp.blob();
  return callBackend(blob);
}

/** Backwards-compatible alias for the previous export name. */
export const recognizeFromDemoImage = recognizeFromReferenceImage;
