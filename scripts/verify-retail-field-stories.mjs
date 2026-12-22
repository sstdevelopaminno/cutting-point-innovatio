import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const data = readFileSync("src/lib/retail-field-stories.ts", "utf8");
const names = [...data.matchAll(/retailPhoto\("([^"]+)"/g)].map((match) => match[1]);
assert.equal(names.length, 10, "ten new owner-authorized field photos");
assert.equal(new Set(names).size, names.length, "unique photo paths");
for (const name of names) {
  const file = `public/pos-installations/retail-field/${name}.webp`;
  assert.ok(existsSync(file), `missing photo: ${name}`);
  const bytes = readFileSync(file);
  assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
  assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
  assert.ok(statSync(file).size < 350_000, `unexpectedly heavy photo: ${name}`);
}
const album = readFileSync("src/app/pos-installations/page.tsx", "utf8");
const home = readFileSync("src/components/HomePage.tsx", "utf8");
const showcase = readFileSync("src/components/sections/CorporateShowcase.tsx", "utf8");
assert.equal([...album.matchAll(/src: "\/pos-installations\/field-\d+\.webp"/g)].length, 15, "preserve existing album");
assert.ok(album.includes('id="latest-fieldwork"'));
assert.ok(album.includes("retailFieldPhotos.map"));
assert.ok(home.includes("<CorporateShowcase />"));
assert.ok(home.indexOf("<CorporateShowcase />") < home.indexOf('id="seo"'));
assert.ok(showcase.includes("featuredRetailPhotos.map"));
assert.ok(showcase.includes("/pos-installations#latest-fieldwork"));
assert.ok(showcase.includes("cpi_partnership"));
assert.ok(data.includes("retailFieldPhotos.slice(0, 3)"));
console.log("PASS: 10 new WebP photos, 3 featured, 15 retained; album and partnership routes present.");
