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

// Trusted-brand grid: preserve all eight legacy URLs and four unique original logos.
const brandBlock = home.slice(home.indexOf('const customerLogoShowcase'), home.indexOf('const customerSectionEyebrow'));
assert.equal([...brandBlock.matchAll(/storage\/v1\/object\/public\/SST%20Our%20customer%20logo\//g)].length, 8);
for (const name of ["suphalak", "dada", "svipa"]) {
  const file = `public/customer-logos/${name}.webp`;
  assert.ok(brandBlock.includes(`/customer-logos/${name}.webp`));
  const bytes = readFileSync(file);
  assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
  assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
}
const additionalBrand = "/customer-logos/sao-thong-talay-dong.png";
assert.ok(brandBlock.includes(additionalBrand));
assert.ok(brandBlock.includes('altTh: "เสาธง ทะเลดอง"'));
const png = readFileSync(`public${additionalBrand}`);
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
const logoPaths = [...brandBlock.matchAll(/src: "([^"]+)"/g)].map((m) => m[1]);
assert.equal(logoPaths.length, 12, "twelve trusted-brand cards");
assert.equal(new Set(logoPaths).size, 12, "unique trusted-brand cards");
assert.ok(!home.includes("customers-logo-track"));
assert.ok(!home.includes("@keyframes customers-pan"));
const brands = home.slice(home.indexOf('id="our-customers"'), home.indexOf('</section>', home.indexOf('id="our-customers"')));
assert.ok(brands.includes("grid-cols-2") && brands.includes("sm:grid-cols-3") && brands.includes("lg:grid-cols-4"), "static wrapping logo grid");
assert.ok(brands.includes("object-contain"));
console.log("PASS: 12 trusted-brand logos, static responsive grid.");

// Homepage POS introduction: eight owner-supplied posters, no old image carousel.
const intro = home.slice(home.indexOf('id="main-services"'), home.indexOf('id="features"'));
const posterShowcase = readFileSync("src/components/sections/PosPosterShowcase.tsx", "utf8");
const posterFiles = [...posterShowcase.matchAll(/file: "([a-z-]+)"/g)].map(m => m[1]);
assert.equal(posterFiles.length, 8);
assert.equal(new Set(posterFiles).size, 8);
for (const name of posterFiles) {
  const bytes = readFileSync(`public/product-showcase/posters/${name}.webp`);
  assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
  assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
  assert.ok(bytes.length < 300_000);
}
assert.ok(intro.includes("<PosPosterShowcase />"));
assert.ok(!intro.includes("/hero-slides/12.jpg"));
assert.ok(!intro.includes("c20-lite-device-cutout.png"));
assert.ok(!home.includes("product-showcase-stage"));
assert.ok(posterShowcase.includes("object-contain"));
assert.ok(posterShowcase.includes("aria-pressed={i === index}"));
assert.ok(posterShowcase.includes("data-poster-prev") && posterShowcase.includes("data-poster-next"));
assert.ok(!posterShowcase.includes("setInterval"));
assert.ok(posterShowcase.includes('pricing: "/packages/pos"'));
assert.ok(posterShowcase.includes('concept: "/contact"') && posterShowcase.includes("conceptNote"));
console.log("PASS: eight new POS posters, manual selection, full image fit, current pricing and concept routes.");
// Poster actions lead to the matching platform or editable contact form,
// with internal source attribution (never changing external first-touch logic).
assert.ok(posterShowcase.includes('poster.file === "windows-retail" ? "#windows" : "#android"'));
assert.ok(posterShowcase.includes('posterActionHref(selected, true)'));
assert.ok(posterShowcase.includes('utm_source: "website"'));
assert.ok(posterShowcase.includes('utm_content: `poster_${poster.file}`'));
assert.ok(posterShowcase.includes('cpi_marketpos_concept'));
assert.ok(posterShowcase.includes('cpipos_contact'));
assert.ok(posterShowcase.includes('#contact-form'));
console.log("PASS: poster platform routes and existing contact/attribution contract.");

// Real installation hero: single active image, responsive sizing, no old device carousel.
const hero = home.slice(home.indexOf('const heroFieldSlides'), home.indexOf('export default function HomePage'));
const heroPhotos = [...hero.matchAll(/src: "(\/home-hero\/field\/[^"]+\.webp)"/g)].map(m => m[1]);
assert.equal(heroPhotos.length, 4);
assert.equal(new Set(heroPhotos).size, 4);
for (const path of heroPhotos) {
  const bytes = readFileSync(`public${path}`);
  assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
  assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
  assert.ok(bytes.length < 200_000, "optimized, redacted field photo");
}
assert.ok(home.includes('src={heroSlide.src}'));
assert.ok(home.includes('aria-pressed={index === heroSlideIndex}'));
assert.ok(home.includes('prefers-reduced-motion: reduce'));
assert.ok(!home.includes('hero-slide-pos-ui.png'));
assert.ok(home.indexOf('id="seo"') < home.indexOf('id="c20-lite-pos"'));
assert.ok(home.indexOf('id="c20-lite-pos"') < home.indexOf('<CorporateShowcase />'));
assert.equal([...home.matchAll(/id="c20-lite-pos"/g)].length, 1);
for (const path of ["public/home-hero/hero-bg-tech-banner.webp", "public/products/c20-lite-bg.webp", "public/products/c20-lite-device-cutout.webp"]) {
  assert.equal(readFileSync(path).subarray(8, 12).toString(), "WEBP");
}
console.log("PASS: four real field photographs, accessible controls, C20 Lite directly under the company introduction, optimized WebP art.");

// Seamless photographic hero: no opaque rectangular image card or footer.
const fieldMarkup = home.slice(home.indexOf('id="hero-fieldwork"'), home.indexOf('id="seo"'));
const globalCss = readFileSync("src/app/globals.css", "utf8");
assert.ok(fieldMarkup.includes('className="hero-field-photo"'));
assert.ok(fieldMarkup.includes('hero-field-photo-crossfade'));
assert.ok(!fieldMarkup.includes('hero-field-caption') && !fieldMarkup.includes('<figcaption'));
assert.ok(!fieldMarkup.includes('hero-field-edge') && !fieldMarkup.includes('hero-field-spark'));
assert.ok(fieldMarkup.includes('alt={heroSlide.caption[lang]}'));
assert.ok(!fieldMarkup.includes('rounded-2xl border') && !fieldMarkup.includes('bg-[#071528]'));
assert.ok(globalCss.includes('-webkit-mask-image: var(--vertical-fade)') && globalCss.includes('-webkit-mask-image: var(--horizontal-fade)'));
assert.ok(globalCss.includes('right: min(0px, calc((1280px - 100vw) / 2))'));
assert.ok(globalCss.includes('@media (prefers-reduced-motion: reduce)'));
assert.equal(heroPhotos[0], "/home-hero/field/tablet-catalog.webp", "bright genuine fieldwork shown first");
assert.ok(!heroPhotos.includes("/home-hero/field/multi-device.webp"), "retire dark multi-device picture from rotating hero");
console.log("PASS: integrated hero photograph, full-bleed layout, nested Safari-compatible edge fades, no visible captions, compact controls and reduced-motion behavior.");

// Owner-supplied service artwork must be preserved uncropped as a full-width strip.
const customBanner = home.slice(home.indexOf('id="custom-installation-banner"'), home.indexOf('id="c20-lite-pos"'));
assert.ok(home.indexOf('id="seo"') < home.indexOf('id="custom-installation-banner"'));
assert.ok(home.indexOf('id="custom-installation-banner"') < home.indexOf('id="c20-lite-pos"'));
assert.equal([...home.matchAll(/id="custom-installation-banner"/g)].length, 1);
const customArtwork = readFileSync("public/home-hero/custom-installation-banner.webp");
assert.equal(customArtwork.subarray(0, 4).toString(), "RIFF");
assert.equal(customArtwork.subarray(8, 12).toString(), "WEBP");
assert.ok(customArtwork.length < 260_000, "compact supplied marketing artwork");
assert.ok(customBanner.includes('src="/home-hero/custom-installation-banner.webp"'));
assert.ok(customBanner.includes('href="/home-hero/custom-installation-banner.webp"'));
assert.ok(customBanner.includes('width={1536}') && customBanner.includes('height={864}'));
assert.ok(customBanner.includes('loading="lazy"') && customBanner.includes('unoptimized'));
assert.ok(customBanner.includes('className="block h-auto w-full"') && !customBanner.includes('object-cover'));
assert.ok(customBanner.includes('target="_blank"') && customBanner.includes('rel="noopener noreferrer"'));
assert.ok(globalCss.includes('.custom-installation-banner::after'));
console.log("PASS: full-width original Custom installation artwork below company intro and before C20 Lite; no crop and accessible full-size link.");
