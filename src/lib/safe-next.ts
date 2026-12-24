const FALLBACK = '/dashboard';

/** Never contacted. It only gives relative paths something to resolve against. */
const PLACEHOLDER_ORIGIN = 'http://this-site.invalid';

/**
 * Where to send someone after signing in, from an untrusted `?next=` value.
 *
 * Only paths on this site are allowed; anything else goes to the dashboard.
 * The value is resolved by the same URL rules a browser uses instead of being
 * matched by prefix, because browsers read `\` as `/` and drop tabs and
 * newlines: `/\evil.com` and `/<tab>/evil.com` both mean `//evil.com`.
 */
export function safeNext(value: unknown): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== 'string' || !raw.startsWith('/')) return FALLBACK;

  let url: URL;
  try {
    url = new URL(raw, PLACEHOLDER_ORIGIN);
  } catch {
    return FALLBACK;
  }
  if (url.origin !== PLACEHOLDER_ORIGIN) return FALLBACK;

  // Resolving can itself produce a leading `//`, as in `/.//evil.com`.
  const path = `${url.pathname}${url.search}${url.hash}`;
  return path.startsWith('//') ? FALLBACK : path;
}
