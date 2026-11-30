import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "Luxeurs-Images-and-Videos");
const OUT_PRODUCTS = path.join(ROOT, "public", "products");
const OUT_BANNERS = path.join(ROOT, "public", "banners");
const OUT_DATA = path.join(ROOT, "src", "data");

const IMAGE_RE = /\.(jpe?g|png|webp)$/i;
const SKIP_RE = /size.?chart|screenshot|logo/i;

const curated = {
  newArrivals: [
    "sabrina-khaddar-co-ord",
    "serafina-khaddar-co-ord",
    "berry-khaddar-co-ord",
    "senorita-khaddar-co-ord",
    "rosey-khaddar-co-ord",
    "lyon-khaddar-co-ord",
    "sugarplum-herringbone-co-ord",
    "sway-khaddar-co-ord",
    "dahlia-embroidered-3pc-lawn-dress",
    "daphne-schiffli-3pc-lawn-dress",
    "daydream-embroidered-3pc-lawn-dress",
    "eclipse-embroidered-3pc-lawn-dress",
  ],
  bestSellers: [
    "dried-rose-embroidered-2pc-dress",
    "lenora-embroidered-2pc",
    "raven-embroidered-lawn-2pc-dress",
    "cinnamon-embroidered-3pc-lawn-dress",
    "coconut-emb-lawn-2pc-dress",
    "zephyr-embroidered-lawn-2pc-dress",
    "kitty-embroidered-2pc-dress",
    "sierra-embroidered-3pc-lawn-dress",
  ],
  designersChoice: [
    "viola-khaddar-3pc",
    "zeenat-rawsilk-formal-dress",
    "janaan-kaftaan",
    "moon-embroidered-3pc-lawn-dress",
  ],
  heroPicks: ["ayra-embroidered-3pc", "grace-embroidered-3pc"],
};

const slugify = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const titleFromSlug = (slug) =>
  slug
    .split("-")
    .map((w) => (w.length <= 2 ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ");

const hash = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
};

const palette = [
  { name: "Ivory", hex: "#EFE7D8" },
  { name: "Oxblood", hex: "#6E1F2A" },
  { name: "Rosewood", hex: "#A2565A" },
  { name: "Sage", hex: "#8C9276" },
  { name: "Ink", hex: "#23211F" },
  { name: "Camel", hex: "#B78D62" },
  { name: "Dusk", hex: "#7C6E86" },
  { name: "Coral", hex: "#C97A66" },
];

const fabricFrom = (name) => {
  const n = name.toLowerCase();
  if (n.includes("khaddar")) return "Khaddar";
  if (n.includes("schiffli")) return "Schiffli Lawn";
  if (n.includes("rawsilk") || n.includes("raw silk")) return "Raw Silk";
  if (n.includes("charmeuse")) return "Charmeuse Silk";
  if (n.includes("organza")) return "Organza";
  if (n.includes("chiffon")) return "Chiffon";
  if (n.includes("lawn")) return "Embroidered Lawn";
  if (n.includes("silk")) return "Silk";
  return "Premium Fabric";
};

const piecesFrom = (name) => {
  const n = name.toLowerCase();
  if (n.includes("stole") || n.includes("dupatta")) return "Accessory";
  if (n.includes("handbag") || n.includes("tote")) return "Accessory";
  if (n.includes("saree")) return "Saree";
  if (n.includes("kaftaan") || n.includes("kaftan")) return "1 Piece";
  if (n.includes("3pc") || n.includes("3 pc") || n.includes("3-piece")) return "3 Piece";
  if (n.includes("2pc") || n.includes("2 pc")) return "2 Piece";
  if (n.includes("co-ord") || n.includes("coord")) return "2 Piece";
  return "2 Piece";
};

const basePrice = (name) => {
  const n = name.toLowerCase();
  if (n.includes("handbag") || n.includes("tote")) return 3990;
  if (n.includes("stole")) return 2490;
  if (n.includes("dupatta")) return 2990;
  if (n.includes("saree")) return 12990;
  if (n.includes("kaftaan") || n.includes("kaftan")) return 8490;
  if (n.includes("formal") || n.includes("rawsilk") || n.includes("raw silk") || n.includes("chiffon") || n.includes("organza"))
    return 9490;
  if (n.includes("khaddar")) return 5990;
  if (n.includes("co-ord") || n.includes("coord")) return 5990;
  if (n.includes("3pc") || n.includes("3 pc")) return 6990;
  if (n.includes("2pc") || n.includes("2 pc")) return 5490;
  return 5990;
};

const collectionsFor = (name, slug, price, compareAt) => {
  const n = name.toLowerCase();
  const tags = new Set();
  const isAccessory = /stole|dupatta|handbag|tote/.test(n);
  if (/handbag|tote/.test(n)) tags.add("handbags");
  else if (/stole|dupatta/.test(n)) tags.add("orhni");
  else if (/kaftaan|kaftan/.test(n)) {
    tags.add("festive-wear");
    tags.add("kaftaan");
  } else if (/formal|saree|rawsilk|raw silk|chiffon|organza/.test(n)) tags.add("festive-wear");
  else if (/khaddar/.test(n)) {
    tags.add("winters");
    tags.add("pret-wear");
  } else tags.add("pret-wear");

  if (!isAccessory) {
    if (/co-ord|coord|2pc|2 pc/.test(n)) tags.add("co-ord-sets");
    else if (/3pc|3 pc/.test(n)) tags.add("luxe-pret-3pc");
    else tags.add("luxe-pret-3pc");
  }
  if (curated.newArrivals.includes(slug)) tags.add("new-arrivals");
  if (compareAt) tags.add("sale");
  return [...tags];
};

const describe = (name, fabric, pieces) => {
  const n = name.toLowerCase();
  if (/stole|dupatta/.test(n))
    return `A feather-light finishing layer in ${fabric.toLowerCase()}, edged with a hand-finished border. Drapes beautifully over a plain kurta or an evening silhouette.`;
  if (/handbag|tote/.test(n))
    return `A structured everyday companion, cut from textured canvas and finished with our signature hardware. Roomy enough for the day, refined enough for the evening.`;
  if (/kaftaan|kaftan/.test(n))
    return `A fluid, floor-skimming kaftan in ${fabric.toLowerCase()} with delicate thread work along the neckline. Designed to move with you — equal parts ease and occasion.`;
  if (/saree/.test(n))
    return `A pre-stitched saree in soft ${fabric.toLowerCase()}, finished with a hand-embroidered pallu. Draped in seconds, remembered for much longer.`;
  if (/formal/.test(n))
    return `An occasion piece in ${fabric.toLowerCase()}, worked with tonal embroidery and a softly structured silhouette. Made to be photographed, made to be kept.`;
  if (/khaddar/.test(n))
    return `Warm ${fabric.toLowerCase()} tailored into a clean, wearable silhouette with fine embroidery at the neckline and cuffs. Your winter uniform, elevated.`;
  return `An embroidered ${pieces.toLowerCase()} in ${fabric.toLowerCase()}, cut for an easy, flattering line. Finished by hand and designed to layer through the season.`;
};

async function main() {
  fs.rmSync(OUT_PRODUCTS, { recursive: true, force: true });
  fs.rmSync(OUT_BANNERS, { recursive: true, force: true });
  fs.mkdirSync(OUT_PRODUCTS, { recursive: true });
  fs.mkdirSync(OUT_BANNERS, { recursive: true });
  fs.mkdirSync(OUT_DATA, { recursive: true });

  const entries = fs
    .readdirSync(SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "_Homepage-Banners")
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  const products = [];
  let totalBytes = 0;

  for (const [index, folder] of entries.entries()) {
    const slug = slugify(folder);
    const dir = path.join(SRC, folder);
    const images = fs
      .readdirSync(dir)
      .filter((f) => IMAGE_RE.test(f) && !SKIP_RE.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .slice(0, 5);

    if (!images.length) continue;

    const outDir = path.join(OUT_PRODUCTS, slug);
    fs.mkdirSync(outDir, { recursive: true });

    const imagePaths = [];
    for (const [i, file] of images.entries()) {
      const dest = path.join(outDir, `${i + 1}.webp`);
      try {
        const info = await sharp(path.join(dir, file))
          .rotate()
          .resize({ width: 1100, height: 1500, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 78, effort: 4 })
          .toFile(dest);
        totalBytes += info.size;
        imagePaths.push(`/products/${slug}/${i + 1}.webp`);
      } catch (err) {
        console.warn("skip image", file, err.message);
      }
    }
    if (!imagePaths.length) continue;

    const name = folder.replace(/\s+/g, " ").trim();
    const h = hash(slug);
    const price = basePrice(name);
    const onSale = index % 4 === 0 || curated.bestSellers.includes(slug);
    const compareAt = onSale ? price + (index % 3 === 0 ? 1500 : 1000) : null;
    const rating = Number((4.4 + ((h % 6) / 10)).toFixed(1));
    const reviews = 18 + (h % 160);
    const fabric = fabricFrom(name);
    const pieces = piecesFrom(name);

    products.push({
      id: `lx-${String(index + 1).padStart(3, "0")}`,
      name,
      slug,
      price,
      compareAt,
      rating,
      reviews,
      fabric,
      pieces,
      colors: [palette[h % palette.length], palette[(h >>> 3) % palette.length]].filter(
        (c, i, arr) => arr.findIndex((x) => x.name === c.name) === i,
      ),
      collections: collectionsFor(name, slug, price, compareAt),
      images: imagePaths,
      description: describe(name, fabric, pieces),
      sizes: /stole|dupatta|handbag|tote/i.test(name) ? ["One Size"] : ["XS", "S", "M", "L", "XL"],
      newArrival: curated.newArrivals.includes(slug),
      bestSeller: curated.bestSellers.includes(slug),
      designersChoice: curated.designersChoice.includes(slug),
      lowStock: h % 7 === 0,
    });
  }

  // Banners
  const bannerDir = path.join(SRC, "_Homepage-Banners");
  const banners = [];
  if (fs.existsSync(bannerDir)) {
    const files = fs.readdirSync(bannerDir).filter((f) => IMAGE_RE.test(f)).sort();
    for (const [i, file] of files.entries()) {
      const dest = path.join(OUT_BANNERS, `banner-${i + 1}.webp`);
      const info = await sharp(path.join(bannerDir, file))
        .rotate()
        .resize({ width: 1800, height: 2400, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(dest);
      totalBytes += info.size;
      banners.push(`/banners/banner-${i + 1}.webp`);
    }
  }

  const categoryTiles = {
    winters: products.find((p) => /khaddar/i.test(p.name))?.images[0],
    "luxe-pret-3pc": products.find((p) => /3pc/i.test(p.name) && /lawn/i.test(p.name))?.images[0],
    "co-ord-sets": products.find((p) => /co-ord/i.test(p.name))?.images[0],
    "festive-wear": products.find((p) => /rawsilk|raw silk/i.test(p.name))?.images[0],
    kaftaan: products.find((p) => /kaftaan/i.test(p.name))?.images[0],
    orhni: products.find((p) => /stole/i.test(p.name))?.images[0],
    handbags: products.find((p) => /handbag|tote/i.test(p.name))?.images[0],
  };

  const payload = { generatedAt: new Date().toISOString(), products, banners, categoryTiles };
  fs.writeFileSync(path.join(OUT_DATA, "catalog.json"), JSON.stringify(payload, null, 2));

  console.log(`products: ${products.length}`);
  console.log(`images: ${products.reduce((n, p) => n + p.images.length, 0)}`);
  console.log(`optimized size: ${(totalBytes / 1024 / 1024).toFixed(1)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
