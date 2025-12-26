
const fs = require('fs');
const filename = 'translations/index.ts';

try {
    const content = fs.readFileSync(filename, 'utf8');
    const lines = content.split(/\r?\n/);

    console.log(`Analyzing ${lines.length} lines for odd quote counts...`);

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i]; // keep original for printing
        let checkLine = line; // line to check

        let inSingle = false;
        let inDouble = false;
        let inBacktick = false;
        let escaped = false;

        for (let j = 0; j < checkLine.length; j++) {
            const char = checkLine[j];

            if (escaped) {
                escaped = false;
                continue;
            }

            if (char === '\\') {
                escaped = true;
                continue;
            }

            if (char === "'" && !inDouble && !inBacktick) {
                inSingle = !inSingle;
            } else if (char === '"' && !inSingle && !inBacktick) {
                inDouble = !inDouble;
            } else if (char === '`' && !inSingle && !inDouble) {
                inBacktick = !inBacktick;
            } else if (char === '/' && checkLine[j + 1] === '/' && !inSingle && !inDouble && !inBacktick) {
                // Comment start, stop parsing valid code
                break;
            }
        }

        if (inSingle) console.log(`Line ${i + 1} has unclosed Single quote: ${line.trim()}`);
        if (inDouble) console.log(`Line ${i + 1} has unclosed Double quote: ${line.trim()}`);
        if (inBacktick) console.log(`Line ${i + 1} has unclosed Backtick: ${line.trim()}`);
    }
} catch (e) {
    console.error(e);
}
