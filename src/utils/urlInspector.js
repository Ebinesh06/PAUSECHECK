/**
 * Offline static URL anatomy inspector.
 * Never opens, fetches, or visits submitted URLs.
 */
export function inspectUrlLocally(rawInput) {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    const parts = host.split('.').filter(Boolean);
    const tld = parts.length > 1 ? `.${parts[parts.length - 1]}` : '';
    const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
    const shorteners = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'rb.gy'];
    const isShortener = shorteners.includes(host);
    const riskyTlds = ['.xyz', '.top', '.club', '.buzz', '.click', '.tk', '.ml', '.ga', '.cf'];
    const hasRiskyTld = riskyTlds.includes(tld);
    const hasHttpOnly = parsed.protocol === 'http:';
    const hasManySubdomains = parts.length >= 4;

    let registrableDomain = host;
    let subdomains = 'None';
    if (!isIp && parts.length >= 2) {
      const lastTwo = parts.slice(-2).join('.');
      const isCompoundTld = /^(co|gov|org|net|ac|edu)\.[a-z]{2}$/.test(lastTwo) && parts.length >= 3;
      const domainCount = isCompoundTld ? 3 : 2;
      registrableDomain = parts.slice(-domainCount).join('.');
      subdomains = parts.length > domainCount ? parts.slice(0, -domainCount).join('.') : 'None';
    }

    const flags = [];
    if (hasHttpOnly) flags.push('Uses unencrypted HTTP instead of HTTPS');
    if (isIp) flags.push('Uses a raw IP address instead of a domain name');
    if (isShortener) flags.push('URL shortener hides the true destination');
    if (hasRiskyTld) flags.push(`Uncommon top-level domain (${tld}) frequently seen in phishing`);
    if (hasManySubdomains) flags.push('Multiple subdomains (can be used to mimic trusted brands)');

    return {
      valid: true,
      protocol: parsed.protocol.replace(':', '').toUpperCase(),
      hostname: host,
      subdomains,
      registrableDomain,
      path: `${parsed.pathname}${parsed.search}` || '/',
      tld,
      flags,
    };
  } catch {
    return { valid: false };
  }
}
