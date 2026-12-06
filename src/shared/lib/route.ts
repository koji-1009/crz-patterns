// src/shared/lib/route.ts (trailingSlash: "always")
// Builds every site-root target under base (crz: Navigation, references/base-path.md).

// Allowlists. A segment or query key is one path segment, never "." or "..": no "/", "\", "%", ":", or leading ".".
// An element id holds the characters of Astro's heading ids (letters of any script, digits, "_", "-"),
// never ":" or "~", which the hash setter keeps, so no id forms a ":~:" text directive.
const SEGMENT = /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/;
const ID = /^[\p{Alphabetic}\p{M}\p{N}\p{Pc}-]+$/u;

// Returns the string it tested: exec() reads null as "null", which join() would write as "".
function allow(pattern: RegExp, value: string): string {
  const match = pattern.exec(value);
  if (match === null) throw new TypeError(`Not allowed in a target: ${JSON.stringify(value)}`);
  return match[0];
}

// BASE_URL ends in "/" under "always" (/crz-patterns/), so segments resolve under it.
// The origin is a placeholder: only the path, query, and fragment are returned.
const BASE = new URL(import.meta.env.BASE_URL, "http://base.invalid");

/** route(["items", id]), route([]) for the root, { search: { q } }, { hash: "install" }. */
export function route(
  segments: readonly string[],
  options: { search?: Record<string, string>; hash?: string } = {},
): string {
  // Array.from, not map: map skips the holes of a sparse array, which join() would write as "".
  // The last "" ends every page in "/", and [] gives "", which resolves to the root.
  const path = [...Array.from(segments, (segment) => allow(SEGMENT, segment)), ""].join("/");
  const url = new URL(path, BASE);
  // A query value is any text: searchParams escapes it, so it cannot add a parameter or reach the path.
  for (const [key, value] of Object.entries(options.search ?? {})) url.searchParams.append(allow(SEGMENT, key), value);
  if (options.hash !== undefined) url.hash = allow(ID, options.hash);
  return url.pathname + url.search + url.hash;
}

/** A file endpoint, which Astro matches only without "/": file(["extra", "infinite-scroll", "feed", "2.json"]). */
export const file = (segments: readonly string[]): string =>
  new URL(Array.from(segments, (segment) => allow(SEGMENT, segment)).join("/"), BASE).pathname;
