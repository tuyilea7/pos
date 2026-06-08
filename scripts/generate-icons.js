// Simple icon generator using Canvas (for Node.js)
// This creates placeholder icons until you can use the HTML generator

const fs = require('fs');
const path = require('path');

// Create simple SVG icons
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const maskableSizes = [192, 512];

function createSVGIcon(size, isMaskable = false) {
  const padding = isMaskable ? size * 0.1 : 0;
  const innerSize = size - (padding * 2);
  const fontSize = innerSize * 0.5;
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#78350f;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#grad)" rx="${isMaskable ? 0 : size * 0.15}"/>
  <text x="50%" y="50%" font-size="${fontSize}" text-anchor="middle" dominant-baseline="middle" fill="white">🍺</text>
  ${size >= 192 ? `<text x="50%" y="85%" font-size="${size * 0.12}" font-weight="bold" text-anchor="middle" fill="white">BAR POS</text>` : ''}
</svg>`;
}

// Create public directory if it doesn't exist
const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

console.log('🍺 Generating Bar POS icons...\n');

// Generate regular icons
sizes.forEach(size => {
  const svg = createSVGIcon(size, false);
  const filename = `icon-${size}x${size}.png`;
  const svgFilename = `icon-${size}x${size}.svg`;
  const filepath = path.join(publicDir, svgFilename);
  
  fs.writeFileSync(filepath, svg);
  console.log(`✅ Created ${svgFilename}`);
});

// Generate maskable icons
maskableSizes.forEach(size => {
  const svg = createSVGIcon(size, true);
  const svgFilename = `icon-maskable-${size}x${size}.svg`;
  const filepath = path.join(publicDir, svgFilename);
  
  fs.writeFileSync(filepath, svg);
  console.log(`✅ Created ${svgFilename} (maskable)`);
});

console.log('\n✨ Icon generation complete!');
console.log('📝 Note: SVG icons created. For PNG icons, please use the HTML generator at:');
console.log('   http://localhost:3000/generate-icons.html\n');
