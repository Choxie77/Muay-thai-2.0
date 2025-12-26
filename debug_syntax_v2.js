
const fs = require('fs');
const filename = 'translations/index.ts';

try {
    const content = fs.readFileSync(filename, 'utf8');
    const lines = content.split('\n');

    console.log(`Analyzing ${lines.length} lines for odd quote counts...`);

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trimEnd(); // ignore trailing CR/spaces

        // Remove comments for checking (simple check)
        const commentIndex = line.indexOf('//');
        if (commentIndex !== -1) {
            // Be careful not to cut comment inside a string
            // This is sophisticated, let's keep it simple: assume comments are at end
            // But if we have "http://..." it breaks. 
            // Better to parse char by char.
        }

        let inSingle = false;
        let inDouble = false;
        let inBacktick = false;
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

            if (char === "'" && !inDouble && !inBacktick) {
                inSingle = !inSingle;
            } else if (char === '"' && !inSingle && !inBacktick) {
                inDouble = !inDouble;
            } else if (char === '`' && !inSingle && !inDouble) {
                inBacktick = !inBacktick;
            } else if (char === '/' && line[j + 1] === '/' && !inSingle && !inDouble && !inBacktick) {
                // Comment start
                break;
            }
        }

        if (inSingle) console.log(`Line ${i + 1} has unclosed Single quote: ${line}`);
        if (inDouble) console.log(`Line ${i + 1} has unclosed Double quote: ${line}`);
        if (inBacktick) console.log(`Line ${i + 1} has unclosed Backtick: ${line}`);
    }
} catch (e) {
    console.error(e);
}
