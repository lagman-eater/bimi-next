import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const folderArg = process.argv[2];

if (!folderArg) {
  console.error("Usage: node scripts/optimize-images-folder.mjs <folder>");
  process.exit(1);
}

const inputDir = path.isAbsolute(folderArg)
  ? folderArg
  : path.join(process.cwd(), folderArg);

const outputDir = path.join(inputDir, "optimized");

const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

await fs.mkdir(outputDir, { recursive: true });

const files = await fs.readdir(inputDir);

for (const file of files) {
  const inputPath = path.join(inputDir, file);
  const stat = await fs.stat(inputPath);

  if (!stat.isFile()) continue;

  const ext = path.extname(file).toLowerCase();

  if (!allowedExtensions.includes(ext)) continue;

  const fileNameWithoutExt = path.basename(file, path.extname(file));
  const outputPath = path.join(outputDir, `${fileNameWithoutExt}.webp`);

  await sharp(inputPath)
    .rotate()
    .resize({
      width: 900,
      height: 1200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .toColorspace("srgb")
    .webp({
      quality: 86,
      effort: 6,
    })
    .toFile(outputPath);

  console.log(`Optimized: ${file} -> optimized/${fileNameWithoutExt}.webp`);
}

console.log("Images optimization completed.");