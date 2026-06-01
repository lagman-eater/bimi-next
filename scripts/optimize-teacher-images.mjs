import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = path.join(
  process.cwd(),
  "public",
  "images",
  "institute",
  "administration",
  "teachers"
);

const outputDir = path.join(inputDir, "optimized");

const allowedExtensions = [".jpg", ".jpeg", ".png"];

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

console.log("Teacher images optimization completed.");