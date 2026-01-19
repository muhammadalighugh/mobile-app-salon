const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

console.log('🎨 Creating beauty salon icons...\n');

// Colors for beauty salon theme
const colors = {
  primary: '#D4AF37', // Gold
  secondary: '#FF6B8B', // Pink
  accent: '#9D7BD8', // Purple
  background: '#FFFFFF',
  text: '#333333'
};

// Function to draw beauty icon (mirror + brush)
function drawBeautyIcon(ctx, size) {
  // Clear canvas with transparent background
  ctx.clearRect(0, 0, size, size);
  
  // Draw circular background with gradient
  const gradient = ctx.createRadialGradient(
    size/2, size/2, 0,
    size/2, size/2, size/2
  );
  gradient.addColorStop(0, '#FFF8E1');
  gradient.addColorStop(1, '#FFECB3');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2 - 10, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw outer gold circle
  ctx.strokeStyle = colors.primary;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2 - 14, 0, Math.PI * 2);
  ctx.stroke();
  
  // Draw mirror handle (bottom)
  ctx.fillStyle = colors.primary;
  ctx.beginPath();
  ctx.roundRect(size/2 - 15, size/2 + 50, 30, 80, 15);
  ctx.fill();
  
  // Draw mirror oval
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(size/2, size/2 - 20, 60, 80, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw mirror border
  ctx.strokeStyle = colors.primary;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(size/2, size/2 - 20, 60, 80, 0, 0, Math.PI * 2);
  ctx.stroke();
  
  // Draw mirror reflection
  ctx.fillStyle = 'rgba(212, 175, 55, 0.1)';
  ctx.beginPath();
  ctx.ellipse(size/2, size/2 - 25, 40, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw makeup brush (right side)
  // Brush handle
  ctx.fillStyle = colors.secondary;
  ctx.beginPath();
  ctx.roundRect(size/2 + 70, size/2 - 40, 15, 60, 7);
  ctx.fill();
  
  // Brush head
  ctx.fillStyle = colors.accent;
  ctx.beginPath();
  ctx.ellipse(size/2 + 77, size/2 - 65, 20, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Brush bristles
  ctx.fillStyle = colors.accent;
  for (let i = 0; i < 10; i++) {
    const x = size/2 + 77 + Math.cos(i * 0.3) * 15;
    const y = size/2 - 65 + Math.sin(i * 0.3) * 25;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Draw lipstick (left side)
  // Lipstick tube
  ctx.fillStyle = '#FF4081';
  ctx.beginPath();
  ctx.roundRect(size/2 - 85, size/2 - 20, 20, 60, 10);
  ctx.fill();
  
  // Lipstick tip
  ctx.fillStyle = '#D81B60';
  ctx.beginPath();
  ctx.ellipse(size/2 - 75, size/2 - 30, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw crown/diamond (top)
  ctx.fillStyle = colors.primary;
  ctx.beginPath();
  ctx.moveTo(size/2, size/2 - 120);
  ctx.lineTo(size/2 - 20, size/2 - 90);
  ctx.lineTo(size/2 - 10, size/2 - 90);
  ctx.lineTo(size/2, size/2 - 110);
  ctx.lineTo(size/2 + 10, size/2 - 90);
  ctx.lineTo(size/2 + 20, size/2 - 90);
  ctx.closePath();
  ctx.fill();
  
  // Add sparkle effects
  ctx.fillStyle = '#FFFFFF';
  const sparkles = [
    [size/2 - 40, size/2 - 60],
    [size/2 + 30, size/2],
    [size/2 - 60, size/2 + 20]
  ];
  
  sparkles.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fillStyle = colors.primary;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
  });
  
  // Add app name (small)
  ctx.fillStyle = colors.text;
  ctx.font = 'bold 40px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText('BEAUTY', size/2, size - 40);
  
  ctx.font = 'bold 36px Arial';
  ctx.fillText('SALON', size/2, size - 5);
}

// Function to draw splash screen
function drawSplashScreen(ctx, width, height) {
  // Clear with background color
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  
  // Draw decorative background
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#FFF8E1');
  gradient.addColorStop(1, '#FFECB3');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Draw large icon in center
  const centerX = width / 2;
  const centerY = height / 2;
  const iconSize = Math.min(width, height) * 0.4;
  
  // Draw circular background
  ctx.fillStyle = colors.primary;
  ctx.beginPath();
  ctx.arc(centerX, centerY - 50, iconSize/2 + 20, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw white circle
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(centerX, centerY - 50, iconSize/2, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw mirror
  ctx.strokeStyle = colors.primary;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(centerX, centerY - 70, iconSize/3, iconSize/2.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  
  // Draw brush
  ctx.fillStyle = colors.secondary;
  ctx.beginPath();
  ctx.roundRect(centerX + iconSize/3, centerY - 90, 15, 60, 7);
  ctx.fill();
  
  // Draw lipstick
  ctx.fillStyle = '#FF4081';
  ctx.beginPath();
  ctx.roundRect(centerX - iconSize/3 - 15, centerY - 50, 15, 60, 7);
  ctx.fill();
  
  // Draw app name
  ctx.fillStyle = colors.text;
  ctx.font = 'bold 72px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Beauty Salon', centerX, centerY + 150);
  
  // Draw tagline
  ctx.fillStyle = colors.text;
  ctx.font = 'normal 32px Arial';
  ctx.fillText('Book. Glam. Shine.', centerX, centerY + 200);
  
  // Draw decorative elements
  ctx.fillStyle = colors.primary;
  for (let i = 0; i < 5; i++) {
    const x = 100 + i * 200;
    const y = height - 100;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Create main icon (1024x1024)
console.log('Creating main icon (1024x1024)...');
const iconCanvas = createCanvas(1024, 1024);
const iconCtx = iconCanvas.getContext('2d');
drawBeautyIcon(iconCtx, 1024);

const iconBuffer = iconCanvas.toBuffer('image/png');
fs.writeFileSync(path.join(assetsDir, 'icon.png'), iconBuffer);
console.log('✓ Main icon created: assets/icon.png');

// Create adaptive icon (1024x1024)
console.log('Creating adaptive icon (1024x1024)...');
const adaptiveCanvas = createCanvas(1024, 1024);
const adaptiveCtx = adaptiveCanvas.getContext('2d');
drawBeautyIcon(adaptiveCtx, 1024);

const adaptiveBuffer = adaptiveCanvas.toBuffer('image/png');
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.png'), adaptiveBuffer);
console.log('✓ Adaptive icon created: assets/adaptive-icon.png');

// Create splash screen (1242x2436)
console.log('Creating splash screen (1242x2436)...');
const splashCanvas = createCanvas(1242, 2436);
const splashCtx = splashCanvas.getContext('2d');
drawSplashScreen(splashCtx, 1242, 2436);

const splashBuffer = splashCanvas.toBuffer('image/png');
fs.writeFileSync(path.join(assetsDir, 'splash.png'), splashBuffer);
console.log('✓ Splash screen created: assets/splash.png');

// Create favicon (16x16)
console.log('Creating favicon (16x16)...');
const faviconCanvas = createCanvas(16, 16);
const faviconCtx = faviconCanvas.getContext('2d');

// Simple favicon design
faviconCtx.fillStyle = colors.primary;
faviconCtx.fillRect(0, 0, 16, 16);
faviconCtx.fillStyle = '#FFFFFF';
faviconCtx.font = 'bold 10px Arial';
faviconCtx.textAlign = 'center';
faviconCtx.textBaseline = 'middle';
faviconCtx.fillText('B', 8, 8);

const faviconBuffer = faviconCanvas.toBuffer('image/png');
fs.writeFileSync(path.join(assetsDir, 'favicon.png'), faviconBuffer);
console.log('✓ Favicon created: assets/favicon.png');

console.log('\n✨ All beauty salon icons created successfully!');
console.log('\nNext steps:');
console.log('1. Run: npx expo start -c');
console.log('2. Create development build to see icons:');
console.log('   eas build --platform android --profile development');