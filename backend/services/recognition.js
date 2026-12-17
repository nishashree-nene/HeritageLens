/**
 * Monument recognition service — Google Gemini vision only.
 *
 * Pipeline (per request):
 *   1. Pre-check      → is a Gemini API key configured?
 *   2. Gemini vision  → closed-set + open-set identification
 *                       (grounded with our curated monument database)
 *   3. Verification   → cross-check the AI answer against the verified
 *                       HERITAGE_DB; authoritative data replaces any
 *                       AI-generated history for matched monuments
 *   4. Confidence gate→ low-confidence / non-heritage images return an
 *                       honest "uncertain" result instead of a guess
 *
 * There is NO random demo fallback: if AI is unavailable the endpoint
 * returns an explicit "unavailable" result the frontend surfaces as an
 * error. OpenAI support has been removed — Gemini is the only provider.
 */

import { HERITAGE_DB } from '../data/heritageDb.js';

// ── Configuration ─────────────────────────────────────────────────────────────

const GEMINI_MODELS = (process.env.GEMINI_MODEL
  ? [process.env.GEMINI_MODEL]
  : ['gemini-2.0-flash', 'gemini-1.5-flash']);

const REQUEST_TIMEOUT_MS = 30_000;

/** Minimum AI confidence to report an unidentified (open-set) monument. */
const OPEN_SET_MIN_CONFIDENCE = 0.45;
/** Overall cap — we never claim 100 % certainty from a single photo. */
const MAX_REPORTED_CONFIDENCE = 0.97;

// ── Known-monument grounding tables ──────────────────────────────────────────

const SITE_ALIASES = {
  'site-001': ['st thomas mount', 'parangimalai', 'parangi malai', 'st thomas church', 'our lady of expectation'],
  'site-002': ['shore temple', 'mahabalipuram', 'mamallapuram', 'pancha rathas', 'five rathas', 'arjuna penance', 'descent of the ganges', 'krishna butter ball', 'tiger cave'],
  'site-003': ['gingee', 'gingi fort', 'senji fort', 'jinji fort', 'rajagiri', 'krishnagiri', 'troy of the east', 'kalyana mahal'],
  'site-004': ['kalam memorial', 'abdul kalam memorial', 'apj abdul kalam', 'kalam national memorial', 'agni missile replica'],
  'site-005': ['wallajah mosque', 'walajah mosque', 'triplicane big mosque', 'big mosque chennai', 'nawab of arcot mosque'],
};

/** Generic filler tokens ignored during name matching. */
const STOP_TOKENS = new Set([
  'the', 'of', 'and', 'at', 'in', 'a', 'an', 'fort', 'temple', 'mosque', 'church', 'memorial',
  'big', 'national', 'dr', 'st', 'saint', 'near', 'chennai', 'tamil', 'nadu', 'india',
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP_TOKENS.has(t));
}

/**
 * Score how strongly a candidate site matches the AI-reported name/location.
 * Returns { siteId, score } — score ranges 0..1.
 */
function matchAgainstDatabase(name, location) {
  const nameTokens = new Set(tokenize(name));
  const locationTokens = new Set(tokenize(location));
  let best = { siteId: null, score: 0 };

  for (const site of HERITAGE_DB) {
    const aliasList = [
      site.name,
      site.location,
      ...(SITE_ALIASES[site.id] || []),
    ];
    let siteScore = 0;

    for (const alias of aliasList) {
      const aliasTokens = tokenize(alias);
      if (aliasTokens.length === 0) continue;

      let hits = 0;
      for (const token of aliasTokens) {
        // Direct token hit, or stem match (e.g. "mahabalipur" ~ "mahabalipuram")
        if (nameTokens.has(token) || locationTokens.has(token)) {
          hits++;
          continue;
        }
        const stem = token.slice(0, Math.max(4, token.length - 2));
        for (const nt of nameTokens) {
          if (nt.startsWith(stem)) {
            hits++;
            break;
          }
        }
      }
      const ratio = hits / aliasTokens.length;
      if (ratio > siteScore) siteScore = ratio;
    }

    // Require a meaningful overlap, and prefer distinctive alias hits
    if (siteScore >= 0.5 && siteScore > best.score) {
      best = { siteId: site.id, score: siteScore };
    }
  }
  return best;
}

// ── Gemini prompt (closed-set + open-set, evidence-based) ────────────────────

function buildIdentificationPrompt() {
  const knownList = HERITAGE_DB.map((s) => {
    const aliases = (SITE_ALIASES[s.id] || []).slice(0, 3).join(', ');
    return `- ${s.name} (id: ${s.id}) — ${s.location}. Also known as: ${aliases || s.name}.`;
  }).join('\n');

  return `You are the vision engine of HeritageLens, an expert heritage-monument identification system for Indian monuments.

KNOWN MONUMENTS IN OUR VERIFIED DATABASE:
${knownList}

TASK — analyse the photograph and answer in two layers:

1) CLOSED-SET CHECK: decide whether the image shows one of the known monuments listed above. Match ONLY on visible architectural/visual evidence you can actually point to (tower shape, material, coastline, minarets, hilltop setting, inscriptions, sculpture style). Do NOT match merely because both are "a temple in Tamil Nadu".

2) OPEN-SET IDENTIFICATION: if it is clearly a heritage monument but NOT one of the known ones, identify it if you genuinely recognise it. Otherwise say so honestly.

Calibration rules for "confidence" (a number 0.00-1.00):
- 0.90-0.97  you can name it AND cite multiple unambiguous visual features
- 0.70-0.89  strong architectural match, some features partly occluded
- 0.45-0.69  plausible monument type/region but identity not certain
- below 0.45 you cannot responsibly identify it — set is_heritage_site=false

Honesty rules:
- NEVER invent dates, dynasties, measurements, or names. Use null for any field you are unsure about.
- If the photo shows no monument/heritage structure, set is_heritage_site=false with a confidence below 0.30.
- Every claim in "visual_evidence" must describe something actually visible in the image.

Return ONLY this JSON object (no markdown fences):
{
  "name": "monument name, or 'Unknown structure'",
  "location": "city, state, country — or null",
  "historical_period": "or null",
  "architectural_style": "or null",
  "builder": "or null",
  "construction_date": "or null",
  "overview": "2-3 sentences, only verified knowledge — or null",
  "notable_facts": ["only verified facts"],
  "cultural_significance": "or null",
  "visitor_info": "or null",
  "visual_evidence": ["visible feature 1", "visible feature 2", "visible feature 3"],
  "confidence": 0.0,
  "confidence_reason": "one sentence on why this confidence level",
  "is_heritage_site": true,
  "matched_known_id": "site-001..site-005 or null",
  "alternative_matches": [{ "name": "candidate", "confidence": 0.0 }]
}`;
}

// ── Gemini call with model fallback + timeout ────────────────────────────────

async function callGemini(imageBuffer, mimeType, model) {
  const apiKey = process.env.GEMINI_API_KEY;
  const body = {
    contents: [{
      parts: [
        { inlineData: { mimeType, data: imageBuffer.toString('base64') } },
        { text: buildIdentificationPrompt() },
      ],
    }],
    generationConfig: { responseMimeType: 'application/json', temperature: 0.1, maxOutputTokens: 1024 },
  };

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini (${model}) API error ${res.status}: ${errText.slice(0, 300)}`);
  }

  const data = await res.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error(`Gemini (${model}) returned an empty response`);

  // Strip accidental markdown fences before parsing.
  const cleaned = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  return JSON.parse(cleaned);
}

async function recognizeWithGemini(imageBuffer, mimeType) {
  const errors = [];
  for (const model of GEMINI_MODELS) {
    try {
      const parsed = await callGemini(imageBuffer, mimeType, model);
      return verifyAndFormat(parsed, model);
    } catch (err) {
      errors.push(err.message);
    }
  }
  throw new Error(`All Gemini models failed: ${errors.join(' | ')}`);
}

// ── Verification + formatting (anti-hallucination layer) ─────────────────────

function clampConfidence(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(MAX_REPORTED_CONFIDENCE, Math.max(0, n));
}

function verifyAndFormat(parsed, model) {
  const aiName = parsed.name || 'Unknown structure';
  const aiLocation = parsed.location || '';
  const aiConfidence = clampConfidence(parsed.confidence);

  // 1) Cross-check the AI answer against the verified database.
  const dbMatch = matchAgainstDatabase(aiName, aiLocation);

  let siteId = null;
  let verifiedData = false;
  let matchMethod = 'vision-ai';
  let finalConfidence = aiConfidence;
  let name = aiName;
  let period = parsed.historical_period ?? null;
  let style = parsed.architectural_style ?? null;
  let builder = parsed.builder ?? null;
  let constructionDate = parsed.construction_date ?? null;
  let overview = parsed.overview ?? null;
  let facts = Array.isArray(parsed.notable_facts) ? parsed.notable_facts.filter(Boolean) : [];
  let significance = parsed.cultural_significance ?? null;
  let visitorInfo = parsed.visitor_info ?? null;
  let location = aiLocation || 'Unknown location';
  let isHeritageSite = parsed.is_heritage_site !== false;

  if (dbMatch.siteId) {
    // 2) Authoritative database fields REPLACE AI-generated history so a
    //    hallucinated date or builder can never reach the user.
    const site = HERITAGE_DB.find((s) => s.id === dbMatch.siteId);
    siteId = site.id;
    name = site.name;
    location = site.location;
    period = site.period;
    style = site.style;
    builder = site.builder;
    constructionDate = site.date;
    overview = site.overview;
    facts = site.facts;
    significance = site.significance;
    visitorInfo = site.visitor_info;
    verifiedData = true;
    matchMethod = 'vision+db';

    // 3) Blend confidences: strong when both the vision model and the
    //    database cross-check agree on identity.
    finalConfidence = clampConfidence(
      Math.max(aiConfidence, 0.72) * (0.65 + 0.35 * Math.min(1, dbMatch.score * 1.4))
    );
  } else if (aiConfidence < OPEN_SET_MIN_CONFIDENCE) {
    // Open-set result below the honesty threshold → explicit uncertainty.
    return {
      siteId: null,
      siteName: 'Uncertain identification',
      location: '',
      historical_period: null,
      architectural_style: null,
      builder: null,
      construction_date: null,
      overview: parsed.confidence_reason || null,
      notable_facts: [],
      cultural_significance: null,
      visitor_info: null,
      visual_evidence: Array.isArray(parsed.visual_evidence) ? parsed.visual_evidence.filter(Boolean) : [],
      confidence: Math.round(aiConfidence * 100),
      confidence_reason: parsed.confidence_reason || 'Insufficient visual evidence to identify the monument.',
      is_heritage_site: false,
      alternative_matches: Array.isArray(parsed.alternative_matches) ? parsed.alternative_matches : [],
      isDemo: false,
      verified_data: false,
      provider: 'gemini',
      model,
      matchMethod: 'vision-ai',
    };
  }

  return {
    siteId,
    siteName: name,
    location,
    historical_period: period,
    architectural_style: style,
    builder,
    construction_date: constructionDate,
    overview,
    notable_facts: facts,
    cultural_significance: significance,
    visitor_info: visitorInfo,
    visual_evidence: Array.isArray(parsed.visual_evidence) ? parsed.visual_evidence.filter(Boolean) : [],
    confidence: Math.round(finalConfidence * 100),
    confidence_reason: parsed.confidence_reason || null,
    is_heritage_site: isHeritageSite,
    alternative_matches: Array.isArray(parsed.alternative_matches) ? parsed.alternative_matches : [],
    isDemo: false,
    verified_data: verifiedData,
    provider: 'gemini',
    model,
    matchMethod,
  };
}

// ── Explicit unavailability (replaces the old random demo result) ────────────

function unavailableResult(reason) {
  return {
    siteId: null,
    siteName: 'Recognition unavailable',
    location: '',
    historical_period: null,
    architectural_style: null,
    builder: null,
    construction_date: null,
    overview: reason,
    notable_facts: [],
    cultural_significance: null,
    visitor_info: null,
    visual_evidence: [],
    confidence: 0,
    confidence_reason: reason,
    is_heritage_site: false,
    alternative_matches: [],
    isDemo: true,
    verified_data: false,
    provider: 'unconfigured',
    model: null,
    matchMethod: 'unavailable',
  };
}

// ── Public entrypoint ─────────────────────────────────────────────────────────

export function isRecognitionConfigured() {
  return Boolean(process.env.GEMINI_API_KEY);
}

export async function identifyMonument(imageBuffer, mimeType = 'image/jpeg') {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('[recognition] GEMINI_API_KEY not set — returning honest unavailable result');
    return unavailableResult(
      'AI identification is not configured on this server. Add a GEMINI_API_KEY in backend/.env to enable monument recognition.'
    );
  }

  try {
    return await recognizeWithGemini(imageBuffer, mimeType);
  } catch (err) {
    console.error('[recognition] Gemini failed:', err.message);
    return unavailableResult(
      'The Gemini vision service could not be reached. Check the backend logs, your API key, and network access, then try again.'
    );
  }
}
