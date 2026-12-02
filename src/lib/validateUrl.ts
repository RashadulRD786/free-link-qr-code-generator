export type UrlResult =
  | { ok: true; url: string }
  | { ok: false; reason: 'empty' | 'invalid' | 'protocol' }

/**
 * Normalises user input into an http(s) URL.
 * - "example.com" -> "https://example.com"
 * - rejects javascript:, data:, etc.
 */
export function normalizeUrl(input: string): UrlResult {
  const raw = input.trim()
  if (!raw) return { ok: false, reason: 'empty' }

  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw)
  // "localhost:3000" / "host:8080" look like schemes but are host:port
  const looksLikeHostPort = /^[^/\s:]+:\d+(\/|$)/.test(raw)

  if (hasScheme && !looksLikeHostPort && !/^https?:\/\//i.test(raw)) {
    return { ok: false, reason: 'protocol' }
  }

  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
  if (/\s/.test(candidate)) return { ok: false, reason: 'invalid' }

  let parsed: URL
  try {
    parsed = new URL(candidate)
  } catch {
    return { ok: false, reason: 'invalid' }
  }

  const host = parsed.hostname
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[')
  if (host !== 'localhost' && !isIp && !/^[^.]+(\.[^.]+)+$/.test(host)) {
    return { ok: false, reason: 'invalid' }
  }

  return { ok: true, url: parsed.href }
}

export const reasonMessage: Record<'empty' | 'invalid' | 'protocol', string> = {
  empty: '',
  invalid: "That doesn't look like a valid link. Try something like example.com",
  protocol: 'Only http:// and https:// links are supported.',
}
