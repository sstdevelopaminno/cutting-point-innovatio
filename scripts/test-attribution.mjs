import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
const source = readFileSync(new URL("../src/lib/ga.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const { firstTouchAttribution: first, captureFirstTouchAttribution: capture } = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
const facebook = { utm_source: "facebook", utm_medium: "organic_social", utm_campaign: "dec2026" };
const line = { utm_source: "line_oa", utm_campaign: "trial" };
for (const utm_source of ["seo", "website", "company_website", "laos_landing", "SEO"]) {
  assert.deepEqual(first({}, { utm_source }), {});
  assert.deepEqual(first(facebook, { utm_source }), facebook);
  assert.deepEqual(first({ utm_source }, line), line);
}
assert.deepEqual(first(facebook, line), facebook);
assert.deepEqual(first({}, line), line);
assert.deepEqual(first(null, { utm_source: "bad@email.com" }), {});
assert.deepEqual(first([], { utm_campaign: "orphan" }), {});
assert.deepEqual(first({}, {}), {});
assert.deepEqual(first({ utm_source: "facebook" }, line), { utm_source: "facebook" });
globalThis.window = { location: { search: "?utm_source=facebook&utm_campaign=dec2026" }, sessionStorage: { getItem() { throw Error("blocked"); }, setItem() { throw Error("blocked"); } } };
assert.deepEqual(capture(), { utm_source: "facebook", utm_campaign: "dec2026" });
window.location.search = "?utm_source=seo&utm_campaign=internal";
assert.deepEqual(capture(), { utm_source: "facebook", utm_campaign: "dec2026" });
delete globalThis.window;
console.log("Attribution regression PASS");
