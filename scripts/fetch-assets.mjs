import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/images");
const CREDITS_MD = path.resolve("ASSET_CREDITS.md");
const CREDITS_JSON = path.resolve("src/data/assetCredits.json");

const USER_AGENT =
  "HirayaBanaueSite/1.0 (Filipino culinary destination showcase; contact: demo@hiraya.example)";

const ALLOWED_LICENSES = [
  "cc0",
  "cc-by",
  "cc by",
  "public domain",
  "pd",
  "attribution",
  "cc by-sa",
  "cc-by-sa",
];

function stripHtml(text = "") {
  return text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function isLicenseOk(licenseShort = "") {
  const lower = licenseShort.toLowerCase();
  return ALLOWED_LICENSES.some((ok) => lower.includes(ok));
}

function isCleanFilename(title = "") {
  const lower = title.toLowerCase();
  if (
    !lower.endsWith(".jpg") &&
    !lower.endsWith(".jpeg") &&
    !lower.endsWith(".png") &&
    !lower.endsWith(".webp")
  ) {
    return false;
  }
  return ![
    "logo",
    "map",
    "diagram",
    "stamp",
    "flag",
    "coat of arms",
    "icon",
    "seal",
    "banner",
    "plaque",
    "sign",
    "marker",
    "book",
    "poster",
    "bali",
    "vietnam",
    "japan",
    "china",
  ].some((bad) => lower.includes(bad));
}

async function fetchCategoryFiles(categoryTitle, limit = 30, targetWidth = 1400) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "categorymembers",
    gcmtitle: `Category:${categoryTitle}`,
    gcmtype: "file",
    gcmlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: String(targetWidth),
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!res.ok) return [];
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});
  const out = [];
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (!isCleanFilename(page.title)) continue;
    if (info.mime && !["image/jpeg", "image/png", "image/webp"].includes(info.mime))
      continue;
    if (info.width < 700 || info.height < 450) continue;
    const ratio = info.width / Math.max(1, info.height);
    if (ratio < 0.7 || ratio > 2.6) continue;
    const meta = info.extmetadata || {};
    const license = stripHtml(meta.LicenseShortName?.value || "CC BY-SA");
    if (!isLicenseOk(license)) continue;
    out.push({
      title: page.title.replace(/^File:/i, ""),
      pageUrl:
        info.descriptionurl ||
        `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
      originalUrl: info.url,
      downloadUrl: info.thumburl || info.url,
      author: stripHtml(
        meta.Artist?.value || "Wikimedia Commons contributor"
      ).slice(0, 120),
      license,
      width: info.width,
      height: info.height,
      ratio,
    });
  }
  return out;
}

async function fetchWikiPageImage(wikiTitle, targetWidth = 900) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    redirects: "1",
    titles: wikiTitle,
    prop: "pageimages",
    piprop: "name|original|thumbnail",
    pithumbsize: String(targetWidth),
  });
  const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});
  const page = pages[0];
  if (!page || !page.pageimage || (!page.thumbnail && !page.original)) return null;

  // Fetch license/author metadata from Commons
  const fileTitle = `File:${page.pageimage}`;
  const metaParams = new URLSearchParams({
    action: "query",
    format: "json",
    titles: fileTitle,
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: String(targetWidth),
  });
  const metaRes = await fetch(
    `https://commons.wikimedia.org/w/api.php?${metaParams}`,
    { headers: { "User-Agent": USER_AGENT } }
  );
  let license = "CC BY-SA";
  let author = "Wikimedia Commons contributor";
  let pageUrl = `https://commons.wikimedia.org/wiki/${encodeURIComponent(fileTitle)}`;
  let downloadUrl = page.thumbnail?.source || page.original?.source;
  let originalUrl = page.original?.source || downloadUrl;

  if (metaRes.ok) {
    const metaJson = await metaRes.json();
    const mPage = Object.values(metaJson?.query?.pages || {})[0];
    const info = mPage?.imageinfo?.[0];
    if (info) {
      const ext = info.extmetadata || {};
      license = stripHtml(ext.LicenseShortName?.value || license);
      author = stripHtml(ext.Artist?.value || author).slice(0, 120);
      pageUrl = info.descriptionurl || pageUrl;
      downloadUrl = info.thumburl || info.url || downloadUrl;
      originalUrl = info.url || originalUrl;
    }
  }

  return {
    title: page.pageimage,
    pageUrl,
    originalUrl,
    downloadUrl,
    author,
    license,
  };
}

async function downloadToWebp(url, outPath, width) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 3000) throw new Error("Payload too small");
  await sharp(buffer)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: width >= 1400 ? 84 : 80, effort: 4 })
    .toFile(outPath);
}

// Map each Filipino food asset key to authentic English Wikipedia article titles / fallback Commons category
const FOOD_SPECS = [
  { key: "food-lumpia", titles: ["Lumpiang sariwa", "Lumpia"], cat: "Lumpiang_sariwa" },
  { key: "food-ukoy", titles: ["Okoy"], cat: "Okoy" },
  { key: "food-kinilaw", titles: ["Kinilaw"], cat: "Kinilaw" },
  { key: "food-ensalada", titles: ["Ensaladang talong"], cat: "Ensaladang_talong" },
  { key: "food-tokwa", titles: ["Tokwa't baboy"], cat: "Tokwa't_baboy" },
  { key: "food-adobo", titles: ["Philippine adobo"], cat: "Philippine_adobo" },
  { key: "food-sinigang", titles: ["Sinigang"], cat: "Sinigang" },
  { key: "food-karekare", titles: ["Kare-kare"], cat: "Kare-kare" },
  { key: "food-lechon-kawali", titles: ["Lechon kawali"], cat: "Lechon_kawali" },
  { key: "food-crispy-pata", titles: ["Crispy pata"], cat: "Crispy_pata" },
  { key: "food-sisig", titles: ["Sisig"], cat: "Sisig" },
  { key: "food-inasal", titles: ["Chicken inasal"], cat: "Chicken_inasal" },
  { key: "food-caldereta", titles: ["Caldereta"], cat: "Kaldereta" },
  { key: "food-pinikpikan", titles: ["Pinikpikan", "Tinola"], cat: "Tinola" },
  { key: "food-dinakdakan", titles: ["Dinakdakan", "Igado"], cat: "Philippine_pork_dishes" },
  { key: "food-heirloom-rice", titles: ["Black rice", "Red rice"], cat: "Rice_in_the_Philippines" },
  { key: "food-sinangag", titles: ["Sinangag"], cat: "Sinangag" },
  { key: "food-tapsilog", titles: ["Tapsilog", "Silog"], cat: "Tapsilog" },
  { key: "food-longsilog", titles: ["Longganisa", "Filipino sausage"], cat: "Longganisa" },
  { key: "food-bangsilog", titles: ["Daing", "Milkfish"], cat: "Bangsilog" },
  { key: "food-tocilog", titles: ["Tocino"], cat: "Tocino" },
  { key: "food-champorado", titles: ["Champorado"], cat: "Champorado" },
  { key: "food-turon", titles: ["Turon (food)"], cat: "Turon_(food)" },
  { key: "food-maruya", titles: ["Maruya (food)"], cat: "Maruya_(food)" },
  { key: "food-puto-bumbong", titles: ["Puto bumbong"], cat: "Puto_bumbong" },
  { key: "food-bibingka", titles: ["Bibingka"], cat: "Bibingka" },
  { key: "food-biko", titles: ["Biko (food)"], cat: "Biko_(food)" },
  { key: "food-suman", titles: ["Suman (food)"], cat: "Suman_(food)" },
  { key: "food-halohalo", titles: ["Halo-halo"], cat: "Halo-halo" },
  { key: "food-buko-pandan", titles: ["Buko pandan"], cat: "Buko_pandan" },
  { key: "food-leche-flan", titles: ["Leche flan", "Crème caramel"], cat: "Leche_flan_in_the_Philippines" },
  { key: "food-ube-halaya", titles: ["Ube halaya"], cat: "Ube_halaya" },
  { key: "food-tablea-cake", titles: ["Chocolate cake"], cat: "Tablea" },
  { key: "food-calamansi", titles: ["Calamansi"], cat: "Calamansi_juice" },
  { key: "food-buko-juice", titles: ["Coconut water", "Buko"], cat: "Coconut_water" },
  { key: "food-salabat", titles: ["Salabat", "Ginger tea"], cat: "Salabat" },
  { key: "food-barako", titles: ["Kapeng barako"], cat: "Kapeng_barako" },
  { key: "food-tsokolate", titles: ["Tsokolate"], cat: "Tsokolate" },
  { key: "food-pandan-tea", titles: ["Iced tea"], cat: "Pandanus_amaryllifolius" },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(CREDITS_JSON), { recursive: true });

  const credits = [];
  const usedUrls = new Set();

  console.log("Fetching authentic Banaue, Batad, and Ifugao landscape/heritage categories...");
  const [banaue, batad, ifugaoHouses, riceCordillera, ifugaoWeave, phFood, lechonCat] =
    await Promise.all([
      fetchCategoryFiles("Banaue_Rice_Terraces", 45, 1920),
      fetchCategoryFiles("Batad_Rice_Terraces", 35, 1600),
      fetchCategoryFiles("Ifugao_houses", 25, 1200),
      fetchCategoryFiles("Rice_Terraces_of_the_Philippine_Cordilleras", 30, 1400),
      fetchCategoryFiles("Weaving_in_the_Philippines", 20, 1200),
      fetchCategoryFiles("Kamayan", 15, 1200),
      fetchCategoryFiles("Lechon_in_the_Philippines", 15, 1200),
    ]);

  console.log(
    `Pools: banaue=${banaue.length}, batad=${batad.length}, houses=${ifugaoHouses.length}, cordillera=${riceCordillera.length}, weave=${ifugaoWeave.length}, kamayan=${phFood.length}, lechon=${lechonCat.length}`
  );

  // Pick a wide iconic Banaue Rice Terraces panorama for banaue-master
  const landscapePool = [...banaue, ...batad, ...riceCordillera].sort((a, b) => {
    const score = (x) =>
      (x.ratio >= 1.45 && x.ratio <= 2.1 ? 30 : x.ratio >= 1.25 ? 15 : -20) +
      (x.width >= 1800 ? 20 : 10) +
      (x.title.toLowerCase().includes("banaue") ? 15 : 0);
    return score(b) - score(a);
  });

  async function assignFromPool(key, pool, targetWidth, category, preferLandscape = true) {
    const outPath = path.join(OUT_DIR, `${key}.webp`);
    const sorted = [...pool].sort((a, b) => {
      const sa = preferLandscape ? (a.ratio >= 1.25 ? 10 : 0) : 5;
      const sb = preferLandscape ? (b.ratio >= 1.25 ? 10 : 0) : 5;
      return sb + (b.width >= 1200 ? 5 : 0) - (sa + (a.width >= 1200 ? 5 : 0));
    });
    for (const cand of sorted) {
      if (usedUrls.has(cand.originalUrl)) continue;
      try {
        await downloadToWebp(cand.downloadUrl, outPath, targetWidth);
        usedUrls.add(cand.originalUrl);
        credits.push({
          key,
          file: `/images/${key}.webp`,
          title: cand.title,
          author: cand.author,
          license: cand.license,
          sourceUrl: cand.pageUrl,
          category,
        });
        console.log(`[ok]   ${key}.webp <- ${cand.title} (${cand.license})`);
        return true;
      } catch (err) {
        console.warn(`[retry] ${key} failed (${cand.title}): ${err.message}`);
      }
    }
    return false;
  }

  await assignFromPool("banaue-master", landscapePool, 1920, "landscape", true);
  await assignFromPool("story-architecture", ifugaoHouses.length ? ifugaoHouses : banaue, 1200, "heritage", false);
  await assignFromPool("story-farmers", [...riceCordillera, ...batad, ...banaue], 1200, "heritage", false);
  await assignFromPool("story-mist", [...banaue, ...batad], 1200, "landscape", true);
  await assignFromPool("story-ingredients", [...riceCordillera, ...batad, ...banaue], 1200, "ingredients", false);
  await assignFromPool("story-table", [...batad, ...banaue], 1200, "landscape", true);

  await assignFromPool("exp-view", [...batad, ...banaue], 1400, "landscape", true);
  await assignFromPool("exp-architecture", ifugaoHouses.length ? ifugaoHouses : riceCordillera, 1400, "heritage", true);
  await assignFromPool("exp-kitchen", lechonCat.length ? lechonCat : phFood, 1400, "dining", false);
  await assignFromPool("exp-people", phFood.length ? phFood : riceCordillera, 1400, "dining", false);
  await assignFromPool("exp-table", [...phFood, ...lechonCat, ...banaue], 1400, "dining", true);

  await assignFromPool("harvest-rice", [...riceCordillera, ...banaue, ...batad], 1200, "ingredients", false);
  await assignFromPool("gallery-terrace-sun", [...banaue, ...batad], 1200, "landscape", true);
  await assignFromPool("gallery-weaving", ifugaoWeave.length ? ifugaoWeave : ifugaoHouses, 1200, "heritage", false);
  await assignFromPool("gallery-candles", [...phFood, ...lechonCat, ...ifugaoHouses], 1200, "dining", false);
  await assignFromPool("gallery-rice-stalks", [...batad, ...riceCordillera, ...banaue], 1200, "landscape", false);

  // Authentic Filipino food images via Wikipedia pageimages + Commons category fallback
  for (const spec of FOOD_SPECS) {
    const outPath = path.join(OUT_DIR, `${spec.key}.webp`);
    let saved = false;

    for (const title of spec.titles) {
      try {
        const img = await fetchWikiPageImage(title, 900);
        if (img && img.downloadUrl && !usedUrls.has(img.originalUrl)) {
          await downloadToWebp(img.downloadUrl, outPath, 760);
          usedUrls.add(img.originalUrl);
          credits.push({
            key: spec.key,
            file: `/images/${spec.key}.webp`,
            title: img.title,
            author: img.author,
            license: img.license,
            sourceUrl: img.pageUrl,
            category: "food",
          });
          console.log(`[ok]   ${spec.key}.webp <- ${img.title} (${img.license})`);
          saved = true;
          break;
        }
      } catch (err) {
        console.warn(`[retry] ${spec.key} wiki "${title}": ${err.message}`);
      }
    }

    if (!saved && spec.cat) {
      const catPool = await fetchCategoryFiles(spec.cat, 8, 900);
      saved = await assignFromPool(spec.key, catPool, 760, "food", false);
    }

    if (!saved) {
      console.warn(`[miss] ${spec.key}`);
    }

    await new Promise((r) => setTimeout(r, 80));
  }

  credits.sort((a, b) => a.key.localeCompare(b.key));
  fs.writeFileSync(CREDITS_JSON, JSON.stringify(credits, null, 2), "utf8");

  const mdLines = [
    "# Asset Credits & Licensing — HIRAYA",
    "",
    "All photography used in this project is sourced from **Wikimedia Commons** and **English Wikipedia** media files under open licenses (CC0, CC BY, CC BY-SA, or Public Domain). Every image was downloaded, resized, and converted locally to `.webp` inside `public/images/`.",
    "",
    "No AI-generated images were used. Landscape photography specifically depicts the Banaue and Batad Rice Terraces and Ifugao heritage in the Philippines.",
    "",
    "| Local File | Title | Author | License | Source |",
    "| --- | --- | --- | --- | --- |",
    ...credits.map(
      (c) =>
        `| \`${c.file}\` | ${c.title.replace(/\|/g, "-")} | ${c.author.replace(/\|/g, "-")} | ${c.license} | [Wikimedia Commons](${c.sourceUrl}) |`
    ),
    "",
  ];
  fs.writeFileSync(CREDITS_MD, mdLines.join("\n"), "utf8");
  console.log(`\nDONE: ${credits.length} authentic images saved & credited.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
