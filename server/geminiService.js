// server/geminiService.js
import { GoogleGenAI } from '@google/genai';
import { verifySuspiciousPhrases } from './validators.js';

const MODEL_NAME = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    risk_level: {
      type: 'string',
      enum: ['High Risk', 'Suspicious', 'Low Risk / No obvious indicators detected'],
    },
    indicative_risk_score: {
      type: 'integer',
      minimum: 0,
      maximum: 100,
    },
    scam_category: { type: 'string' },
    summary: { type: 'string' },
    detected_warning_signs: {
      type: 'array',
      items: { type: 'string' },
    },
    suspicious_phrases: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          phrase: { type: 'string' },
          reason: { type: 'string' },
          indicator: { type: 'string' },
        },
        required: ['phrase', 'reason', 'indicator'],
      },
    },
    explanations: {
      type: 'object',
      properties: {
        observed_evidence: { type: 'string' },
        ai_inference: { type: 'string' },
        uncertainty_note: { type: 'string' },
      },
      required: ['observed_evidence', 'ai_inference', 'uncertainty_note'],
    },
    recommended_actions: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: [
    'risk_level',
    'indicative_risk_score',
    'scam_category',
    'summary',
    'detected_warning_signs',
    'suspicious_phrases',
    'explanations',
    'recommended_actions',
  ],
};

const CATEGORY_GUIDANCE = {
  message:
    'Analyze this SMS, WhatsApp, or email for bank/government impersonation, OTP/credential requests, payment demands, suspicious links, urgency, and threats.',
  call:
    'Analyze this call transcript for digital arrest tactics, fake police/CBI/customs impersonation, authority manipulation, threats, secrecy demands, and financial pressure. NEVER claim to detect deepfake or AI-cloned voices from a text transcript.',
  link:
    'Analyze ONLY the visible URL text and structure (domain spoofing, misleading subdomains, IP addresses, suspicious TLDs, URL shorteners, deceptive keywords). Do NOT visit the URL and NEVER claim a website is verified safe from URL text alone.',
  job:
    'Analyze this job or investment offer for advance-fee/registration-fee demands, unrealistic or guaranteed returns, Telegram/WhatsApp task scams, fake recruitment patterns, and requests for sensitive personal or banking data.',
};

const SYSTEM_INSTRUCTION = `You are PAUSECHECK, an AI scam-prevention assistant helping non-technical users (elderly people, students, job seekers) spot scams before losing money or data.
STRICT RULES:
1. Do not classify every suspicious-looking input as a confirmed scam. Distinguish clearly between High Risk, Suspicious, and Low Risk / No obvious indicators detected.
2. NEVER claim something is definitely safe just because no indicators were found.
3. NEVER invent suspicious phrases. Every "phrase" in suspicious_phrases MUST be copied verbatim from the user's submitted text.
4. Clearly separate observed_evidence (what is literally in the text) from ai_inference (what scam pattern it resembles) and include an honest uncertainty_note.
5. Keep language plain, calm, and actionable for non-technical users.
6. The indicative_risk_score (0-100) is an indicative guide, not a statistically calibrated probability.`;

export async function analyzeWithGemini({ category, content, metadata }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('AI service is not configured on the server.');
    err.statusCode = 503;
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  const ai = new GoogleGenAI({ apiKey });

  const userPrompt = [
    `Analysis Category: ${category.toUpperCase()}`,
    `Category Instructions: ${CATEGORY_GUIDANCE[category]}`,
    Object.keys(metadata).length > 0 ? `Context Metadata: ${JSON.stringify(metadata)}` : '',
    `Submitted Content:\n"""\n${content}\n"""`,
  ]
    .filter(Boolean)
    .join('\n\n');

  let response;
  try {
    response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseJsonSchema: RESPONSE_SCHEMA,
      },
    });
  } catch (apiError) {
    const status = apiError?.status || apiError?.statusCode || 502;
    const err = new Error(
      status === 429
        ? 'The AI service is temporarily rate-limited. Please wait a moment and try again.'
        : 'Unable to reach the AI analysis service right now. Please try again.'
    );
    err.statusCode = status === 429 ? 429 : 502;
    err.code = status === 429 ? 'RATE_LIMITED' : 'UPSTREAM_ERROR';
    throw err;
  }

  const rawText = response?.text;
  if (!rawText) {
    const err = new Error('The AI service returned an empty response.');
    err.statusCode = 502;
    err.code = 'EMPTY_RESPONSE';
    throw err;
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    const err = new Error('The AI service returned a malformed response.');
    err.statusCode = 502;
    err.code = 'MALFORMED_AI_RESPONSE';
    throw err;
  }

  parsed.suspicious_phrases = verifySuspiciousPhrases(content, parsed.suspicious_phrases);

  return {
    analysis: parsed,
    meta: {
      mode: 'live_ai',
      model: MODEL_NAME,
      analyzed_at: new Date().toISOString(),
    },
  };
}