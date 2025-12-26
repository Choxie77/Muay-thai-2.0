
import codecs
import os

filename = 'translations/index.ts'
print(f"Repairing {filename}...")

try:
    with codecs.open(filename, 'r', 'utf-8') as f:
        lines = f.readlines()
        print(f"Original line count: {len(lines)}")
        
    # We want to keep lines up to 2245 (inclusive).
    # Line 2245 is "        }," which closes trusted_partners.
    # In 0-based index, this is index 2244.
    # So we slice lines[:2245].
    
    truncated = lines[:2245]
    print(f"Truncated line count: {len(truncated)}")
    print(f"Last line kept: lines[{len(truncated)-1}] = {truncated[-1]}")

    with codecs.open(filename, 'w', 'utf-8') as f:
        f.writelines(truncated)
        # Ensure we have a newline after the last kept line if missing
        if not truncated[-1].endswith('\n'):
            f.write('\n')
            
        f.write('        social_proof: {\n')
        f.write('            subtitle: "ไฮไลท์จากชุมชน",\n')
        f.write('            title_1: "สดจาก",\n')
        f.write('            title_2: "ค่ายมวย"\n')
        f.write('        }\n')
        f.write('    }\n')
        f.write('};\n\n')
        f.write('export type Language = keyof typeof translations;\n')
        f.write('export type TranslationKey = keyof typeof translations.EN.nav | keyof typeof translations.EN.about; // Expand this as we add more sections\n')
        
    print("Repair complete.")
    
except Exception as e:
    print(f"Error: {e}")
