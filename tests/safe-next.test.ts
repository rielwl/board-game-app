import { describe, expect, it } from 'vitest';

import { safeNext } from '@/lib/safe-next';

describe('safeNext', () => {
  it.each([
    '/dashboard',
    '/invite/abc_DEF-123',
    '/events/new',
    '/events/e1/offers?sort=name#top',
  ])('keeps %s, a path on this site', (path) => {
    expect(safeNext(path)).toBe(path);
  });

  it.each([
    ['another site', 'https://evil.com/x'],
    ['no scheme', '//evil.com/x'],
    ['a backslash, which browsers read as a slash', '/\\evil.com/x'],
    ['two backslashes', '\\\\evil.com/x'],
    ['a tab, which browsers drop', '/\t/evil.com/x'],
    ['a newline, which browsers drop', '/\n/evil.com/x'],
    ['a dot segment that resolves to a double slash', '/.//evil.com/x'],
    ['a script', 'javascript:alert(1)'],
    ['a relative path', 'events/new'],
    ['nothing', ''],
    ['a missing value', undefined],
    ['a missing form value', null],
  ])('sends %s to the dashboard', (_label, value) => {
    expect(safeNext(value)).toBe('/dashboard');
  });

  it('uses the first value when the address repeats next', () => {
    expect(safeNext(['/library', '//evil.com'])).toBe('/library');
    expect(safeNext(['//evil.com', '/library'])).toBe('/dashboard');
  });
});
