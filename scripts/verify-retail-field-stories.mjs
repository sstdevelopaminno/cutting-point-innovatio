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
assert.ok(home.indexOf('id="seo"') < home.indexOf("<CorporateShowcase />"), "company introduction follows banner, above fieldwork");
assert.ok(showcase.includes("featuredRetailPhotos.map"));
assert.ok(showcase.includes("/pos-installations#latest-fieldwork"));
assert.ok(showcase.includes("cpi_partnership"));
assert.ok(data.includes("retailFieldPhotos.slice(0, 3)"));
console.log("PASS: 10 new WebP photos, 3 featured, 15 retained; album and partnership routes present.");

const contactPage = readFileSync("src/app/contact/page.tsx", "utf8");
const contactForm = readFileSync("src/app/contact/ContactPageClient.tsx", "utf8");
assert.ok(album.includes("galleryCopy[lang]"), "localized portfolio content");
assert.ok(album.includes("stories[lang].map"), "localized earlier stories");
assert.ok(album.includes("alt={photo.alt[lang]}"), "localized earlier photo alt text");
assert.ok(album.includes('id="earlier-fieldwork"'));
assert.ok(album.includes('canonical: "/pos-installations"'));
assert.ok(album.includes('twitter: { card: "summary_large_image"'));
assert.ok(showcase.includes("cpi_partnership&utm_content=field_showcase#contact-form"));
assert.ok(contactPage.includes('params.utm_campaign === "cpi_partnership" ? "partnership"'));
assert.ok(contactForm.includes('id="contact-form"'));
assert.ok(contactForm.includes('id="contact-topic"'));
assert.ok(contactForm.includes("message: messagePrefix + formData.message"));
assert.ok(contactForm.includes("2000 - messagePrefix.length"));
assert.ok(contactForm.includes('autoComplete="tel"'));
assert.ok(contactForm.includes('role="alert"'));
console.log("PASS: localized portfolio + preserved contact route and topic contract.");

const navbar = readFileSync("src/components/Navbar.tsx", "utf8");
assert.ok(navbar.includes('className={ctaClass} aria-label='));
assert.ok(!navbar.includes('<span className="hidden md:inline">{cta}</span>'), "top phone CTA is icon-only");
assert.ok(navbar.includes('whitespace-nowrap text-sm font-medium text-slate-100'));
console.log("PASS: company introduction placement and compact top phone CTA.");
