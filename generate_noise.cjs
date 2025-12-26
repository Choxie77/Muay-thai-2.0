
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const width = 512;
const height = 512;
const channels = 4; // RGBA

// Create random noise buffer
const buffer = Buffer.alloc(width * height * channels);

for (let i = 0; i < width * height; i++) {
    const val = Math.floor(Math.random() * 255);
    const offset = i * channels;
    buffer[offset] = val;     // R
    buffer[offset + 1] = val; // G
    buffer[offset + 2] = val; // B
    buffer[offset + 3] = 30;  // Alpha (low opacity)
}

sharp(buffer, {
    raw: {
        width: width,
        height: height,
        channels: channels
    }
})
    .png()
    .toFile(path.resolve(__dirname, 'public/images/noise.png'))
    .then(() => {
        console.log('Noise image generated: public/images/noise.png');
        // Also convert to webp for consistency
        return sharp(path.resolve(__dirname, 'public/images/noise.png'))
            .webp({ quality: 80 })
            .toFile(path.resolve(__dirname, 'public/images/noise.webp'));
    })
    .then(() => {
        console.log('Noise image converted to WebP: public/images/noise.webp');
    })
    .catch(err => {
        console.error('Error generating noise:', err);
    });
