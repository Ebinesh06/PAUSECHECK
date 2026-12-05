export const VALID_CATEGORIES = ['message', 'call', 'link', 'job'];
export const MAX_CONTENT_LENGTH = 8000;
export const MIN_CONTENT_LENGTH = 5;

export function validateAnalyzeRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { category, content, metadata } = body;

  if (!VALID_CATEGORIES.includes(category)) {
    return {
      valid: false,
      error: `Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}.`,
    };
  }

  if (typeof content !== 'string') {
    return { valid: false, error: 'Content must be a string.' };
  }

  const trimmed = content.trim();
  if (trimmed.length < MIN_CONTENT_LENGTH) {
    return {
      valid: false,
      error: `Content is too short. Please provide at least ${MIN_CONTENT_LENGTH} characters.`,
    };
  }

  if (trimmed.length > MAX_CONTENT_LENGTH) {
    return {
      valid: false,
      error: `Content exceeds the maximum allowed length of ${MAX_CONTENT_LENGTH} characters.`,
    };
  }

  if (
    metadata !== undefined &&
    (typeof metadata !== 'object' || metadata === null || Array.isArray(metadata))
  ) {
    return { valid: false, error: 'Metadata must be a plain object if provided.' };
  }

  return {
    valid: true,
    data: {
      category,
      content: trimmed,
      metadata: metadata || {},
    },
  };
}

/**
 * Verifies every AI-cited suspicious phrase exists verbatim
 * in the original user submission (case-insensitive substring match).
 */
export function verifySuspiciousPhrases(originalContent, phrases = []) {
  if (!Array.isArray(phrases)) return [];
  const normalizedSource = originalContent.toLowerCase();

  return phrases
    .filter((item) => item && typeof item.phrase === 'string' && item.phrase.trim().length > 0)
    .map((item) => {
      const cleaned = item.phrase.trim();
      return {
        phrase: cleaned,
        reason: String(item.reason || ''),
        indicator: String(item.indicator || 'Suspicious pattern'),
        verified_in_input: normalizedSource.includes(cleaned.toLowerCase()),
      };
    })
    .filter((item) => item.verified_in_input);
}