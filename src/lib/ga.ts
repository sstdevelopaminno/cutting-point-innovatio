export type GaEventParams = Record<string, string | number | boolean | null | undefined>;

export function trackGaEvent(eventName: string, params?: GaEventParams) {
  if (typeof window === "undefined") {
    return;
  }
  const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void })
    .gtag;
  if (!gtag) {
    return;
  }
  gtag("event", eventName, params ?? {});
}

const attributionKey = "cpinno_marketing_attribution";
const internalSources = new Set(["seo", "website", "company_website", "laos_landing"]);
let inMemoryAttribution: Record<string, string> = {};
const attributionParams = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export function sanitizeAttribution(input: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return result;
  for (const key of attributionParams) {
    const raw = (input as Record<string, unknown>)[key];
    if (typeof raw === "string" && /^[A-Za-z0-9][A-Za-z0-9._~-]{0,119}$/.test(raw.trim())) result[key] = raw.trim();
  }
  return result;
}
export function firstTouchAttribution(stored: unknown, current: unknown): Record<string, string> {
  const previous = sanitizeAttribution(stored);
  const incoming = sanitizeAttribution(current);
  // Keep a complete campaign together; never combine fields from different touches.
  const external = (value: Record<string, string>) => Boolean(value.utm_source && !internalSources.has(value.utm_source.toLowerCase()));
  return external(previous) ? previous : external(incoming) ? incoming : {};
}
export function captureFirstTouchAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  let stored: unknown = {};
  try { stored = JSON.parse(window.sessionStorage.getItem(attributionKey) || "{}"); } catch { /* best effort */ }
  const params = new URLSearchParams(window.location.search);
  const current = Object.fromEntries(attributionParams.map(key => [key, params.get(key)]));
  const result = firstTouchAttribution(firstTouchAttribution(stored, inMemoryAttribution), current);
  inMemoryAttribution = result;
  try { if (result.utm_source) window.sessionStorage.setItem(attributionKey, JSON.stringify(result)); } catch { /* best effort */ }
  return result;
}
