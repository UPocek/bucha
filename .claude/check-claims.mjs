#!/usr/bin/env node
// Finds words that often carry a health, sugar, alcohol or organic claim (see bucha-guide.md).
// A match can be fine ("nije dokazano da pomaže imunitetu"), so someone has to judge each one.
// Usage: node .claude/check-claims.mjs <text file>
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const RISKY = {
    sr: /(?<!\p{L})(?:probioti\S*|imunite\S*|imunolo\S*|detoks\S*|toksin\S*|leč\S*|leči|izleč\S*|sprečava\S*|prevenc\S*|varenj\S*|probav\S*|crev\S*|metaboli\S*|mršav\S*|antioksid\S*|zdrav(?!stven\S* savet)\S*|bezalkohol\S*|bez alkohola|bez šećera|(?:manje|malo) šećera|organsk(?!\S* kiselin)\S*|eko(?!\p{L})|bio proizvod\S*|lekar\S*|nutricionist\S*|naučno dokazan\S*)/giu,
    en: /(?<!\p{L})(?:probiotic\S*|immun\S*|detox\S*|toxins?|cures?\b|treats?\b|prevents?\b|digest\S*|gut\b|metaboli\S*|weight loss|antioxidant\S*|health\S*|alcohol-free|non-alcoholic|sugar-free|(?:less|low) sugar|organic(?! acid)\S*|doctors?|nutritionists?|scientifically proven)/giu,
    ru: /(?<!\p{L})(?:пробиотик\S*|пробиотич\S*|иммун\S*|детокс\S*|токсин\S*|леч\S*|вылеч\S*|предотвра\S*|пищевар\S*|кишечн\S*|метаболи\S*|похуд\S*|антиоксид\S*|здоров\S*|безалкогол\S*|без алкоголя|без сахара|(?:меньше|мало) сахара|органическ(?!\S* кислот)\S*|врач\S*|диетолог\S*|научно доказан\S*)/giu,
};

// Returns one line per match: the word and the text around it.
export function findClaims(texts, locale) {
    const lines = new Set();
    for (const text of texts)
        for (const match of text.matchAll(RISKY[locale])) {
            const from = Math.max(0, match.index - 45);
            const around = text.slice(from, match.index + match[0].length + 45).replace(/\s+/g, ' ');
            lines.add(`"${match[0]}" in: …${around.trim()}…`);
        }
    return [...lines];
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const text = fs.readFileSync(process.argv[2], 'utf8');
    // Serbian and English share an alphabet, so check every language's words.
    const found = Object.keys(RISKY).flatMap((locale) => findClaims([text], locale));
    console.log(
        found.length
            ? `LOOK AT THESE (${found.length}):\n${[...new Set(found)].map((line) => `  - ${line}`).join('\n')}`
            : 'No risky words found.',
    );
}
