
const fs = require('fs');
const filename = 'translations/index.ts';
console.log(`Repairing ${filename}...`);

try {
    const data = fs.readFileSync(filename, 'utf8');
    const lines = data.split(/\r?\n/);
    console.log(`Original line count: ${lines.length}`);

    // Find trusted_partners in TH section (last occurrence)
    let trustedIndex = -1;
    for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].includes('trusted_partners: {')) {
            trustedIndex = i;
            break;
        }
    }

    if (trustedIndex === -1) {
        throw new Error("Could not find trusted_partners");
    }

    // The closing brace for trusted_partners is usually +2 lines.
    // We scan for it to be safe.
    let closeIndex = -1;
    for (let i = trustedIndex; i < lines.length; i++) {
        if (lines[i].trim().startsWith('}')) {
            closeIndex = i;
            break;
        }
    }

    if (closeIndex === -1) {
        throw new Error("Could not find closing brace for trusted_partners");
    }

    console.log(`Found trusted_partners at ${trustedIndex}. Closing brace at ${closeIndex}.`);
    console.log(`Kept line at closeIndex: ${lines[closeIndex]}`);

    // Slice up to closeIndex + 1 (keep the brace)
    const truncated = lines.slice(0, closeIndex + 1);

    let newContent = truncated.join('\n');
    newContent += '\n        social_proof: {\n';
    newContent += '            subtitle: "ไฮไลท์จากชุมชน",\n';
    newContent += '            title_1: "สดจาก",\n';
    newContent += '            title_2: "ค่ายมวย"\n';
    newContent += '        }\n';
    newContent += '    }\n';
    newContent += '};\n\n';
    newContent += 'export type Language = keyof typeof translations;\n';
    newContent += 'export type TranslationKey = keyof typeof translations.EN.nav | keyof typeof translations.EN.about; // Expand this as we add more sections\n';

    fs.writeFileSync(filename, newContent, 'utf8');
    console.log("Repair complete.");
} catch (err) {
    console.error("Repair failed:", err);
    process.exit(1);
}
