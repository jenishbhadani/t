const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const tempDir = path.join(__dirname, 'temp_icons');

// Run powershell script to generate high quality PNGs
console.log('Generating PNG icons via PowerShell System.Drawing...');
execSync('powershell -ExecutionPolicy Bypass -File scripts/generate-favicons.ps1', {
  cwd: rootDir,
  stdio: 'inherit'
});

// Function to construct standard multi-size ICO file with PNG data
function buildIco(pngPaths) {
  const images = pngPaths.map(filePath => {
    const data = fs.readFileSync(filePath);
    const width = data.readUInt32BE(16);
    const height = data.readUInt32BE(20);
    return { width, height, data };
  });

  const headerLen = 6;
  const dirEntryLen = 16;
  let offset = headerLen + dirEntryLen * images.length;

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // 1 = ICO
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(img.data.length, 8); // Size
    entry.writeUInt32LE(offset, 12); // Offset
    entries.push(entry);
    offset += img.data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map(img => img.data)]);
}

// Build favicon.ico with 16, 32, 48, 64, 256
const icoBuffer = buildIco([
  path.join(tempDir, 'icon-16.png'),
  path.join(tempDir, 'icon-32.png'),
  path.join(tempDir, 'icon-48.png'),
  path.join(tempDir, 'icon-64.png'),
  path.join(tempDir, 'icon-256.png'),
]);

// Write favicon.ico to app and public
const appFavicon = path.join(rootDir, 'app', 'favicon.ico');
const pubFavicon = path.join(rootDir, 'public', 'favicon.ico');
fs.writeFileSync(appFavicon, icoBuffer);
fs.writeFileSync(pubFavicon, icoBuffer);
console.log(`Saved favicon.ico (${icoBuffer.length} bytes) to app/ and public/`);

// Copy app/icon.png and app/apple-icon.png
fs.copyFileSync(path.join(tempDir, 'icon-32.png'), path.join(rootDir, 'app', 'icon.png'));
fs.copyFileSync(path.join(tempDir, 'icon-180.png'), path.join(rootDir, 'app', 'apple-icon.png'));
console.log('Saved app/icon.png and app/apple-icon.png');

// Copy public assets
fs.copyFileSync(path.join(tempDir, 'icon-32.png'), path.join(rootDir, 'public', 'icon.png'));
fs.copyFileSync(path.join(tempDir, 'icon-32.png'), path.join(rootDir, 'public', 'icon-32x32.png'));
fs.copyFileSync(path.join(tempDir, 'icon-180.png'), path.join(rootDir, 'public', 'apple-touch-icon.png'));
fs.copyFileSync(path.join(tempDir, 'icon-192.png'), path.join(rootDir, 'public', 'icon-192x192.png'));
fs.copyFileSync(path.join(tempDir, 'icon-512.png'), path.join(rootDir, 'public', 'icon-512x512.png'));
console.log('Saved icons to public/ directory');

// Clean up tempDir
fs.rmSync(tempDir, { recursive: true, force: true });
console.log('Cleaned up temporary icon files.');
console.log('Done!');
