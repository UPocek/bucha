#!/usr/bin/env node
// Checks one bucha article: structure, languages, links, wiring, risky wording.
// Usage: node .claude/skills/new-article/scripts/check-article.mjs <file name in lib/blog-pages, without .js>
// Exit code 1 if there are problems. Warnings are for a person or Claude to judge.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findClaims } from '../../../check-claims.mjs';

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../bucha');
const LOCALES = ['sr', 'en', 'ru'];
const LOCALE_KEYS = [
    'title',
    'seoTitle',
    'description',
    'keywords',
    'imageAlt',
    'meta',
    'lead',
    'sections',
    'floatingNavTitle',
    'structuredData',
    'blocks',
];
const NAV_TITLE = { sr: 'Pređi na:', en: 'Jump to:', ru: 'Перейти к:' };
const BLOCKS = {
    subtitle: ['text'],
    h3: ['text'],
    paragraph: ['content'],
    strong: ['content'],
    highlight: ['content'],
    focus: ['content'],
    bullets: ['items'],
    ordered: ['items'],
    bulletsBold: ['items'],
    image: ['src', 'alt'],
    link: ['href', 'text'],
};
const problems = [];
const warnings = [];
const bad = (message) => problems.push(message);
const warn = (message) => warnings.push(message);
const read = (relative) =>
    fs.existsSync(path.join(web, relative)) ? fs.readFileSync(path.join(web, relative), 'utf8') : null;
// Article and message files have no imports, so they can be loaded straight from their text.
const load = async (relative) => import(`data:text/javascript;charset=utf-8,${encodeURIComponent(read(relative))}`);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const name = path.basename(process.argv[2] || '', '.js');
const file = `lib/blog-pages/${name}.js`;
if (!name || read(file) === null) {
    console.error(`Article file not found: ${path.join(web, file)}`);
    process.exit(1);
}

const source = read(file);
if (/^\s*import /m.test(source)) {
    console.error('The article file must not import anything.');
    process.exit(1);
}
const [exportName, page] = Object.entries(await load(file)).find(([, value]) => value?.locales) || [];
if (!page) {
    console.error('The article file must export an object with "locales".');
    process.exit(1);
}

// Page level
const route = `pages${page.pathname}.js`;
if (!/^\/uputstva\/[a-z0-9]+(-[a-z0-9]+)*$/.test(page.pathname || ''))
    bad(`pathname "${page.pathname}" must be /uputstva/<lowercase-slug-without-accents>`);
if (!page.id) bad('id is missing');
for (const key of ['datePublished', 'dateModified'])
    if (!/^\d{4}-\d{2}-\d{2}$/.test(page[key] || '')) bad(`${key} must look like 2026-01-31`);
for (const other of fs.readdirSync(path.join(web, 'lib/blog-pages'))) {
    if (other === 'index.js' || other === `${name}.js`) continue;
    const text = read(`lib/blog-pages/${other}`);
    if (text.includes(`id: '${page.id}'`)) bad(`id "${page.id}" is already used in ${other}`);
    if (text.includes(`pathname: '${page.pathname}'`)) bad(`pathname is already used in ${other}`);
}

// Picture
const picture = path.join(web, 'public', page.image || '');
if (!page.image || !fs.existsSync(picture)) bad(`image file is missing: public${page.image}`);
else {
    if (!page.image.endsWith('.webp')) warn(`image is not .webp: ${page.image}`);
    const kb = Math.round(fs.statSync(picture).size / 1024);
    if (kb > 200) warn(`image is ${kb} KB, aim for under 200`);
}
if (!read('lib/og-images.js').includes(`'${page.image}'`)) bad('image is not registered in lib/og-images.js');

// Every language
const allLinks = (node, found = []) => {
    if (Array.isArray(node)) node.forEach((item) => allLinks(item, found));
    else if (node && typeof node === 'object') {
        if (node.href) found.push(node);
        Object.values(node).forEach((value) => allLinks(value, found));
    }
    return found;
};
const allText = (node, found = []) => {
    if (typeof node === 'string') found.push(node);
    else if (Array.isArray(node)) node.forEach((item) => allText(item, found));
    else if (node && typeof node === 'object') {
        for (const [key, value] of Object.entries(node))
            if (!['type', 'href', 'src', '@type', '@context', '@id', 'url', 'image'].includes(key))
                allText(value, found);
    }
    return found;
};
const numbers = (block) =>
    (
        allText(block)
            .join(' ')
            .match(/\d+(?:[.,]\d+)?/g) || []
    )
        .map((n) => n.replace(',', '.'))
        .sort();

const serbianClaims = new Set();
for (const locale of LOCALES) {
    const c = page.locales?.[locale];
    if (!c) {
        bad(`${locale}: language is missing`);
        continue;
    }
    for (const key of LOCALE_KEYS) if (!c[key] || c[key].length === 0) bad(`${locale}: ${key} is missing or empty`);
    for (const key of ['date', 'readTime', 'category']) if (!c.meta?.[key]) bad(`${locale}: meta.${key} is missing`);
    if (c.floatingNavTitle !== NAV_TITLE[locale]) warn(`${locale}: floatingNavTitle should be "${NAV_TITLE[locale]}"`);
    const seoTitle = c.seoTitle || c.title || '';
    if (seoTitle.length > 65)
        warn(`${locale}: seoTitle has ${seoTitle.length} characters, search results cut it at about 60`);
    const length = (c.description || '').length;
    if (length < 110 || length > 170) warn(`${locale}: description has ${length} characters, aim for 120 to 165`);

    const blocks = c.blocks || [];
    const subtitles = blocks.filter((block) => block.type === 'subtitle').map((block) => block.text);
    if (!same(c.sections, subtitles))
        bad(
            `${locale}: sections do not match the subtitle blocks\n      sections:  ${JSON.stringify(c.sections)}\n      subtitles: ${JSON.stringify(subtitles)}`,
        );
    blocks.forEach((block, index) => {
        if (!BLOCKS[block.type])
            return bad(`${locale}: block ${index} has unknown type "${block.type}" and would not be shown`);
        for (const key of BLOCKS[block.type])
            if (!block[key] || block[key].length === 0) bad(`${locale}: block ${index} (${block.type}) has no ${key}`);
        if (block.type === 'bulletsBold' && block.items?.some((item) => !item.title))
            bad(`${locale}: block ${index} (bulletsBold) has an item without a title, so its bold part is not shown`);
        if (block.type === 'ordered' && block.items?.some((item) => typeof item !== 'string'))
            bad(`${locale}: block ${index} (ordered) can only hold plain text`);
        if (block.type === 'image' && !fs.existsSync(path.join(web, 'public', block.src || '')))
            bad(`${locale}: block ${index} picture is missing: public${block.src}`);
    });
    for (const link of allLinks(blocks)) {
        if (/^https?:/.test(link.href)) {
            if (!link.external) bad(`${locale}: link to ${link.href} needs external: true`);
        } else {
            const target = link.href.split(/[?#]/)[0].replace(/\/$/, '');
            if (/^\/(en|ru|sr)(\/|$)/.test(target)) bad(`${locale}: link ${link.href} must not have a language prefix`);
            else if (target && read(`pages${target}.js`) === null && read(`pages${target}/index.js`) === null)
                bad(`${locale}: link goes to a page that does not exist: ${link.href}`);
        }
    }
    if (c.structuredData?.['@context'] !== 'https://schema.org' || !c.structuredData?.['@type'])
        bad(`${locale}: structuredData needs @context "https://schema.org" and @type`);
    if (
        c.structuredData?.['@type'] === 'FAQPage' &&
        !c.structuredData.mainEntity?.every((q) => q.name && q.acceptedAnswer?.text)
    )
        bad(`${locale}: every FAQ question needs a name and an answer`);

    const texts = allText({ ...c, floatingNavTitle: '' });
    const joined = texts.join('\n');
    if (locale === 'sr' && /kombuč|kombuch/i.test(joined.replace(c.keywords || '', '')))
        warn('sr: write "kombuha", not kombuča or kombucha');
    if (locale !== 'ru' && /\p{Script=Cyrillic}/u.test(joined)) bad(`${locale}: contains Cyrillic letters`);
    if (locale === 'ru' && texts.some((text) => text.length > 25 && !/\p{Script=Cyrillic}/u.test(text)))
        bad('ru: some text is not in Russian');
    if (locale === 'en' && /[čćšžđ]/i.test(joined)) warn('en: contains Serbian letters, check for untranslated words');

    // Risky words, part by part. The translations repeat the Serbian ones, so for them only
    // report parts where the Serbian text has none: those may have gained a claim in translation.
    const { title, seoTitle: seo, description, imageAlt, lead, structuredData } = c;
    [title, seo, description, imageAlt, lead, structuredData, ...blocks].forEach((part, index) => {
        const claims = findClaims(allText(part), locale);
        if (locale === 'sr' && claims.length) serbianClaims.add(index);
        if (locale === 'sr' || !serbianClaims.has(index)) claims.forEach((claim) => warn(`${locale}: ${claim}`));
    });
}

// The three languages must tell the same story
const base = page.locales?.sr?.blocks || [];
for (const locale of ['en', 'ru']) {
    const blocks = page.locales?.[locale]?.blocks || [];
    if (
        !same(
            base.map((block) => block.type),
            blocks.map((block) => block.type),
        )
    ) {
        bad(`${locale}: blocks are not in the same order as in sr`);
        continue;
    }
    base.forEach((block, index) => {
        if ((block.items?.length || 0) !== (blocks[index].items?.length || 0))
            bad(`${locale}: block ${index} has a different number of list items than sr`);
        if (
            !same(
                allLinks(block).map((l) => l.href),
                allLinks(blocks[index]).map((l) => l.href),
            )
        )
            bad(`${locale}: block ${index} has different links than sr`);
        const [a, b] = [numbers(block), numbers(blocks[index])];
        if (!same(a, b))
            warn(
                `${locale}: block ${index} has different numbers than sr: ${a.join(' ') || 'none'} / ${b.join(' ') || 'none'}`,
            );
    });
}

// Wiring
const pageFile = read(route);
if (pageFile === null) bad(`page file is missing: ${route}`);
else {
    if (!pageFile.includes(`@/lib/blog-pages/${name}'`))
        bad(`${route} must import the article from '@/lib/blog-pages/${name}'`);
    if (!pageFile.includes('getMessages(locale)')) bad(`${route} must pass getMessages(locale) from getStaticProps`);
}
if ((read('lib/blog-pages/index.js').match(new RegExp(`\\b${exportName}\\b`, 'g')) || []).length < 3)
    bad('article is not in lib/blog-pages/index.js (import, export and blogPages)');
const footer = read('components/footer/Footer.jsx');
const label = footer.match(new RegExp(`href="${page.pathname}"[^{]*\\{t\\('guideLinks\\.(\\w+)'\\)\\}`))?.[1];
if (!label) bad('article is not linked in components/footer/Footer.jsx with a guideLinks label');
else
    for (const locale of LOCALES) {
        const messages = (await load(`messages/${locale}.js`)).default;
        if (!messages?.footer?.guideLinks?.[label]) bad(`messages/${locale}.js has no footer.guideLinks.${label}`);
    }

const words = allText([page.locales.sr?.lead, base]).join(' ').split(/\s+/).length;
console.log(`${file}: ${page.pathname}, about ${words} Serbian words, ${base.length} blocks`);
console.log(
    problems.length
        ? `\nPROBLEMS (${problems.length}), fix these:\n${problems.map((p) => `  - ${p}`).join('\n')}`
        : '\nNo problems.',
);
if (warnings.length)
    console.log(
        `\nLOOK AT THESE (${warnings.length}), fine if you have a reason:\n${warnings.map((w) => `  - ${w}`).join('\n')}`,
    );
process.exit(problems.length ? 1 : 0);
