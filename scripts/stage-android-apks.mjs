// Stage immutable signed APKs into Next.js public/ *before* the production build.
// The website/CDN serves these bytes; customer downloads do not visit GitHub.
import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, rename, rm, stat, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const root = fileURLToPath(new URL("../", import.meta.url));
const { assets } = JSON.parse(await readFile(new URL("./android-apk-assets.json", import.meta.url), "utf8"));
const dir = join(root, "public", "downloads", "apk");

function validate(asset) {
  const { fileName, sha256, size, url, releaseAssetId } = asset;
  if (!/^CpIPOS-[A-Za-z0-9.-]+\.apk$/.test(fileName) ||
      !/^[0-9a-f]{64}$/.test(sha256) ||
      !Number.isSafeInteger(size) || size < 1_000_000 || size > 30_000_000 ||
      (asset.source !== "verified-git" && (!Number.isSafeInteger(releaseAssetId) || releaseAssetId <= 0))) {
    throw new Error("Invalid pinned APK metadata: " + fileName);
  }
  // Only explicitly pinned, independently verified signed QA artifacts may use this immutable Git source.
  // Do not expand this exception to unpinned URLs or mutable branches.
  if (asset.source === "verified-git") {
    if ((fileName !== "CpIPOS-Android-POS-1.0.31.apk" || asset.channel !== "qa-tablet" ||
        asset.sourceCommit !== "fe513451ddde41bb89c88d74e4beed49e05df7be" || asset.artifactId !== 15978763293 ||
        url !== "https://raw.githubusercontent.com/sstdevelopaminno/CpIPOS/fe513451ddde41bb89c88d74e4beed49e05df7be/distribution/android/CpIPOS-Android-POS-1.0.31.apk" || sha256 !== "432afd1badb329cec329f2d5038f6f5d9fde33253de262cd4175099aba63148b" || size !== 6605705) &&
        (fileName !== "CpIPOS-Android-POS-1.0.32.apk" || asset.channel !== "qa-tablet" || asset.sourceCommit !== "8cf519ab1784eafac24743f250469580aff463ab" || asset.artifactId !== 15985353152 || url !== "https://raw.githubusercontent.com/sstdevelopaminno/CpIPOS/8cf519ab1784eafac24743f250469580aff463ab/distribution/android/CpIPOS-Android-POS-1.0.32.apk" || sha256 !== "dc1471141fb050622d580792026486e976db283e1fc42992b10f71ec9c98b0b2" || size !== 6606575) &&
        (fileName !== "CpIPOS-Android-POS-1.0.33.apk" || asset.channel !== "qa-tablet" || asset.sourceCommit !== "3dfe82cece527150f1f807768c0c77dd80ac0b6c" || asset.artifactId !== 16651201857 || url !== "https://raw.githubusercontent.com/sstdevelopaminno/CpIPOS/3dfe82cece527150f1f807768c0c77dd80ac0b6c/distribution/android/CpIPOS-Android-POS-1.0.33.apk" || sha256 !== "5659403d79cac136d63f7ba63f24111852923ef3a46c92b35417d3dda23e936e" || size !== 6607678)) {
      throw new Error("Unapproved verified Git installer");
    }
    return;
  }
  const from = new URL(url);
  if (from.protocol !== "https:" || from.hostname !== "github.com" ||
      !from.pathname.startsWith("/sstdevelopaminno/CpIPOS/releases/download/") ||
      !from.pathname.endsWith("/" + fileName)) {
    throw new Error("Unapproved release source: " + url);
  }
}

async function integrity(path, asset) {
  try {
    const info = await stat(path);
    if (info.size !== asset.size) return false;
    const hash = createHash("sha256");
    for await (const chunk of createReadStream(path)) hash.update(chunk);
    return hash.digest("hex") === asset.sha256;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function stage(asset) {
  validate(asset);
  const target = join(dir, asset.fileName);
  if (await integrity(target, asset)) {
    console.log("[APK CDN] Reusing verified " + asset.fileName);
    return;
  }

  const apiUrl = "https://api.github.com/repos/sstdevelopaminno/CpIPOS/releases/assets/" + asset.releaseAssetId;
  // Prefer GitHub's release-asset API: browser_download_url can return 504
  // from some build networks even though the public asset itself exists.
  const sources = asset.source === "verified-git" ? [asset.url] : [apiUrl, asset.url];
  let failure;
  for (const source of sources) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const temp = target + "." + process.pid + "." + attempt + ".tmp";
      try {
        const response = await fetch(source, {
          redirect: "follow",
          headers: {
            Accept: "application/octet-stream",
            "User-Agent": "CpIPOS-Site-Verified-APK-Deployment",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          signal: AbortSignal.timeout(90000)
        });
        if (!response.ok || !response.body) {
          throw new Error("GitHub HTTP " + response.status + " for " + asset.fileName);
        }
        const suppliedLength = response.headers.get("content-length");
        if (suppliedLength && Number(suppliedLength) !== asset.size) {
          throw new Error("Unexpected release response length: " + suppliedLength);
        }
        await pipeline(Readable.fromWeb(response.body), createWriteStream(temp, { flags: "wx" }));
        if (!(await integrity(temp, asset))) {
          throw new Error("APK hash or size mismatch (fail closed): " + asset.fileName);
        }
        await rename(temp, target);
        console.log("[APK CDN] Verified and staged " + asset.fileName + " (" + asset.size + " bytes) via " + (source === apiUrl ? "GitHub API" : asset.source === "verified-git" ? "pinned verified Git" : "GitHub Releases"));
        return;
      } catch (error) {
        failure = error;
        console.error("[APK CDN] Attempt " + attempt + " via " + (source === apiUrl ? "GitHub API" : asset.source === "verified-git" ? "pinned verified Git" : "GitHub Releases") + " failed for " + asset.fileName + ": " + error.message);
        if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
      } finally {
        await rm(temp, { force: true });
      }
    }
  }
  throw new Error("Refusing to deploy unverified APK " + asset.fileName + ": " + failure.message);
}

await mkdir(dir, { recursive: true });
for (const asset of assets) await stage(asset);
console.log("[APK CDN] All " + assets.length + " APKs verified; ready for static deployment.");
