import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function getColor() {
  try {
    const targetFile = path.join(__dirname, 'public', 'logo.webp');
    const { dominant } = await sharp(targetFile).stats();
    console.log(`logo.webp RGB: ${dominant.r}, ${dominant.g}, ${dominant.b}`);
    const hex = '#' + (1 << 24 | dominant.r << 16 | dominant.g << 8 | dominant.b).toString(16).slice(1);
    console.log(`logo.webp HEX: ${hex}`);
  } catch (error) {
    console.error("Error on logo.webp:", error.message);
  }
}

getColor();
