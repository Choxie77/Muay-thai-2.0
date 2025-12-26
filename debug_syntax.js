
const fs = require('fs');
const filename = 'translations/index.ts';

try {
    const lines = fs.readFileSync(filename, 'utf8').split('\n');

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let inString = false;
        let quoteChar = null;
        let escaped = false;

        for (let j = 0; j < line.length; j++) {
            const char = line[j];

            if (escaped) {
                escaped = false;
                continue;
            }

            if (char === '\\') {
                escaped = true;
                continue;
            }

            if (inString) {
                if (char === quoteChar) {
                    inString = false;
                    quoteChar = null;
                }
            } else {
                if (char === '"' || char === "'" || char === '`') {
                    inString = true;
                    quoteChar = char;
                }
            }
        }

        if (inString && quoteChar !== '`') {
            // Template literals can span lines, others usually don't in this context unless multiline string syntax is used, 
            // but here we expect single line strings for properties.
            // However, verify if it's a valid multiline string (backslash at end).
            // But usually JSON-like structures in TS use single/double quotes on one line.
            console.log(`Potential unclosed string at line ${i + 1}: ${line}`);
            // console.log(`Open quote: ${quoteChar}`);
        }
    }
} catch (e) {
    console.error(e);
}
