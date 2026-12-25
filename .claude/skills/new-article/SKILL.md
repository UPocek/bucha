---
name: new-article
description: Write a new bucha.rs article (uputstvo, blog post) in Serbian, English and Russian and add it to the website as a draft, with the page, picture, footer link and checks done. Use this whenever someone wants a new text, guide, blog post or "tekst za sajt" for bucha, says "napiši tekst o…", "novi članak", "novo uputstvo", "write an article about…", or picks a topic from an SEO audit to write up, even if they do not say "article". Also use it to rewrite or extend an existing bucha article. Not for social media captions (use social-posts) and not for product pages.
---

# New bucha article

Turns a topic into a finished draft page on the local site, in all three languages. The person asking may not be a programmer, so do the wiring for them and talk to them about the text, not the files.

**This skill only makes drafts.** Pushing to `master` publishes bucha.rs, so leave the changes uncommitted and let the user decide what happens next.

Before writing, read `.claude/bucha-guide.md`. It holds the tone, the vocabulary and the health claim rules, and the rules on claims are the part most likely to go wrong.

Paths below start at the repo root. The website is in the `bucha/` folder inside it.

## 1. Settle the topic

Look at the existing articles in `bucha/lib/blog-pages/` (12 of them) and the two step-by-step guides in `bucha/lib/tutorial-pages.js`. If one already answers the same question, tell the user and suggest extending that one or a narrower angle: two pages on the same question compete with each other in Google. If the existing page makes claims the guide does not allow, say so and offer to correct it, because otherwise the site gives two different answers.

Pick one question a beginner would type into Google, and make the article answer it. Only ask the user something when you cannot choose well yourself. Otherwise choose, and say what you chose at the end.

Health topics ("kombuha i imunitet", "kombuha za mršavljenje") are allowed only as careful information. See the guide.

If the current branch is `master`, create a branch such as `clanak/<slug>` first. If there are uncommitted changes from other work, stay on the current branch, leave those changes alone, and tell the user in step 6 that both sets of changes are now together.

## 2. Collect the facts

Use the facts already on the site first (recipe, storage, prices), so articles do not contradict each other. For anything new, search for reliable sources: universities, food safety agencies, published studies. Other kombucha shops are not evidence.

Keep a list of each new fact with its source for step 6. Leave out what you cannot support. Ordinary kitchen advice (dilute it, use it in a salad dressing) needs no source, but name it in step 6 as advice without one. Do not claim to know our customers ("most often after the first batch") unless the user said so.

## 3. Write the Serbian text

Open one or two existing articles for the shape, for example `bucha/lib/blog-pages/kombucha-storage.js`. Usual size: 320 to 600 words, 4 to 6 sections, 2 to 4 minutes of reading.

- **lead**: two or three sentences that name the reader's worry and already give the short answer. People and search engines both look for it there.
- Explain the answer in the first section, then the details.
- Mix the block types so it can be skimmed: short paragraphs, a list or two, one or two `highlight` blocks for the key rule, one or two `focus` blocks for a tip.
- Link to related bucha articles where a reader would want them (two or three links), but not to pages the guide warns about. Link an outside source in the text where it backs a surprising or health-related fact.
- End with one soft paragraph and a `link` block. Point it to the product that fits the topic, or `/prodaja`. No pressure to buy.
- `structuredData`: usually `FAQPage` with two questions, answered in one or two sentences that also appear in the article.

Then write English and Russian as natural texts with the same blocks in the same order, the same facts and the same links. The site shows the three as one page, so structure has to match exactly.

## 4. Add it to the site

1. `bucha/lib/blog-pages/<english-name>.js`: the article. Copy the shape of an existing one, no imports inside.
   - `id`, `pathname` (`/uputstva/<serbian-slug>`, no accents, same in all languages), `image`, `datePublished`, `dateModified`.
   - In each language: `title`, `seoTitle` (up to about 60 characters), `description` (120 to 165), `keywords`, `imageAlt`, `meta` (`date` like `25. NOVEMBAR 2024.` / `25 NOVEMBER 2024` / `25 НОЯБРЯ 2024`, `readTime`, `category`), `lead`, `sections`, `floatingNavTitle` (`Pređi na:` / `Jump to:` / `Перейти к:`), `structuredData`, `blocks`.
   - `sections` is the table of contents. It must repeat the `subtitle` texts, in order, because the links are matched by position.
   - Items in a `bulletsBold` block use `title` and `text`. Any other name is silently not shown.
2. `bucha/lib/blog-pages/index.js`: add the import, the export and the entry in `blogPages`.
3. `bucha/pages/uputstva/<serbian-slug>.js`: copy a neighbor page. Import the article from its own file, not from the index, or the page downloads every article.
4. Picture: `bucha/public/images/post<next number>/<slug>.webp`, about 1000 px wide and under 200 KB, and register it in `bucha/lib/og-images.js`. The build fails if the registered file is missing.
   - Use the user's photo if they gave one. Otherwise pick a fitting bucha photo from `.claude/skills/social-posts/references/photos.md`, look at it first, and tell the user it is a stand-in they can replace.
   - Landscape (3:2) looks best at the top of the page. A tall photo works, but pushes the text down on a phone, so crop it if the subject allows.
   - Do not download pictures from the web: we would not have the rights.
   - Convert, from the `bucha/` folder: `node -e "require('sharp')(process.argv[1]).rotate().resize({width:1000,withoutEnlargement:true}).webp({quality:80}).toFile(process.argv[2])" <from> <to>`
   - `imageAlt` describes what is in the picture.
5. `bucha/components/footer/Footer.jsx`: a link in the guides list with `t('guideLinks.<key>')`, and that key in `footer.guideLinks` in all three `bucha/messages/{sr,en,ru}.js`. Without it, visitors cannot find the article.

Do not run `npm run build`: it rewrites the tracked sitemap. The sitemap is updated when the site is published.

## 5. Check

Run the checker and fix every problem it reports:

```bash
node .claude/skills/new-article/scripts/check-article.mjs <english-name>
```

It also lists words that often carry a health, sugar, alcohol or organic claim (for English and Russian, only where the Serbian text has none in the same place). Read each one against the guide. If the sentence promises an effect, rewrite it. If it is a plain warning ("trudnice neka pitaju lekara"), it can stay.

Then, from `bucha/`, format the new files with `npx prettier --write <files>` and run `npm run lint` and `npx next build`.

Open the page on the local site (`npm run dev`, or the server that is already running) in all three languages: `/uputstva/<slug>`, `/en/uputstva/<slug>`, `/ru/uputstva/<slug>`. Check that the picture, the table of contents and every block show up. If the table of contents links do not jump to the sections, that is an old bug on all articles (`BlogSubtitle.jsx` puts a `#` in the heading's `id`), not something in your article. Never submit the order form at `/porucivanje`: it creates a real order.

Finally, read the Serbian text once more as a beginner who found it on Google. Cut what they would skip.

## 6. Hand it over

Tell the user, briefly and in their language:

- the title, the one-sentence point of the article, and a link to it on the local site. If you can, leave the local site running and show them the page, because they may not know how to start it
- **facts to check**: anything new on the site, each with its source, and anything only they can confirm
- what you left out because of the claim rules, if anything
- whether the picture is a stand-in
- that nothing is published yet

Offer a set of posts about the article with the `social-posts` skill.
