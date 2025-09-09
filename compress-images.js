// compress-images.js
import fs from "fs";
import path from "path";
import sharp from "sharp";

const inputDir = "./public";   // original images folder
const outputDir = "./public-optimized"; // compressed output folder

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function compressImage(filePath, outPath) {
  return sharp(filePath)
    .webp({ quality: 75 }) // adjust quality (70–80 works well)
    .toFile(outPath)
    .then(() => console.log(`✔ Optimized: ${filePath} → ${outPath}`))
    .catch(err => console.error(`✖ Failed: ${filePath}`, err));
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    const outPath = path.join(outputDir, path.relative(inputDir, fullPath));

    if (fs.statSync(fullPath).isDirectory()) {
      fs.mkdirSync(outPath, { recursive: true });
      walkDir(fullPath);
    } else if (/\.(jpe?g|png)$/i.test(file)) {
      compressImage(fullPath, outPath.replace(/\.(jpe?g|png)$/i, ".webp"));
    }
  });
}

walkDir(inputDir);
