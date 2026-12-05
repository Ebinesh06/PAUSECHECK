/**
 * Calls the local Express backend /api/analyze endpoint.
 * Zero client-side Gemini keys or automatic fallback.
 */
export async function requestBackendAnalysis({ category, content, metadata }) {
  let response;
  try {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ category, content, metadata }),
    });
  } catch {
    throw new Error(
      'Unable to reach the PAUSECHECK analysis server. Make sure the backend is running locally on port 3001.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        'The analysis endpoint (/api/analyze) was not found. Make sure the Express backend is running locally on port 3001.'
      );
    }
    if (response.status === 429) {
      throw new Error(
        payload?.error || 'The AI service is temporarily busy. Please wait a moment and try again.'
      );
    }
    throw new Error(
      payload?.error ||
        `The server returned an error (HTTP ${response.status}). Please try again.`
    );
  }

  if (!payload || typeof payload !== 'object' || !payload.analysis) {
    throw new Error('The server returned an unexpected response format.');
  }

  return {
    analysis: payload.analysis,
    meta: payload.meta || { mode: 'unknown', model: 'unknown' },
  };
}
