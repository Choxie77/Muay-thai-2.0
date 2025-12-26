
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const directories = [
    'public/images',
    'public/images/Trusted-partners',
    'images'
];

async function convertImages() {
    for (const dir of directories) {
        const absoluteDir = path.resolve(__dirname, dir);
        if (!fs.existsSync(absoluteDir)) {
            console.log(`Directory not found: ${absoluteDir}`);
            continue;
        }

        console.log(`Scanning ${absoluteDir}...`);
        const files = fs.readdirSync(absoluteDir);

        for (const file of files) {
            if (file.match(/\.(png|jpg|jpeg)$/i)) {
                const filePath = path.join(absoluteDir, file);
                const name = path.parse(file).name;
                const webpPath = path.join(absoluteDir, `${name}.webp`);

                if (fs.existsSync(webpPath)) {
                    // console.log(`Skipping ${file}, WebP already exists.`);
                    // continue;
                    // Force overwrite to ensure optimization
                }

                try {
                    const originalSize = fs.statSync(filePath).size;

                    await sharp(filePath)
                        .webp({ quality: 80 })
                        .toFile(webpPath);

                    const newSize = fs.statSync(webpPath).size;
                    const savings = 100 - ((newSize / originalSize) * 100);

                    console.log(`Converted ${file}: ${(originalSize / 1024).toFixed(0)}KB -> ${(newSize / 1024).toFixed(0)}KB (${savings.toFixed(1)}% saved)`);
                } catch (err) {
                    console.error(`Failed to convert ${file}:`, err);
                }
            }
        }
    }
}

convertImages();
