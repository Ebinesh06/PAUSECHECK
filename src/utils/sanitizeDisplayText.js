/**
 * Removes stray SVG/XML markup artifacts or inline SVG blocks if returned inside
 * AI-generated text fields, without altering legitimate plain text or numbers.
 */
export function cleanDisplayText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(
      /<\/?(svg|path|g|rect|circle|ellipse|line|polyline|polygon|text|tspan|defs|symbol|use|clipPath|mask)\b[^>]*>/gi,
      ' '
    )
    .replace(/\s{2,}/g, ' ')
    .trim();
}
