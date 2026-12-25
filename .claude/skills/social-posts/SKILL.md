---
name: social-posts
description: Write ready-to-paste social media posts for bucha (bucha.rs kombucha) for Instagram, Facebook, stories, reels, YouTube, TikTok or X, with the caption, the text for the graphic, which existing photo to use, alt text and hashtags. Use this whenever someone wants a bucha post, caption, "objava", "opis za Instagram", "tekst za stori", reel idea, content plan or a week of posts, or wants to announce a product, a restock or a new article on social media, even if they only say "smisli nešto za Instagram". Not for website articles (use new-article) and not for Solarise.
---

# bucha social posts

Writes drafts the user can copy, paste and post themselves.

**Never post, schedule or upload anything.** Connected tools such as HubSpot belong to Solarise, a different company, so do not use them here at all.

Read `.claude/bucha-guide.md` first (repo root). It holds the tone, vocabulary, facts and health claim rules. Captions and hashtags count as advertising, and "zdravo piće" is the most tempting mistake in this topic.

## What to write

Without other instructions: one Instagram post in Serbian that also works on Facebook. Write English or Russian only when asked. For several posts or a plan, mix the kinds below so they do not all sell, and give each one a day. Look at the calendar first: a holiday or the season is often the best hook, and it affects delivery. Most of our photos are from summer, so in winter choose an indoor one, a close-up without a background, or say in the caption that it is a summer photo.

- **Teach**: one small answer ("Šta je SCOBY?", "Zašto je kombuha mutna?"). Take facts from the articles in `bucha/lib/blog-pages/` and link the article.
- **Show**: the jar on day 3, pouring, a flavor idea, the team.
- **Ask**: a question people can answer in one word.
- **Sell**: one product, what it is for, the price from `bucha/lib/catalog.js`, where to order. At most one in four.

Do not invent things that sound real: customer messages, a story about Ivana that nobody told you, a sale, a restock, a giveaway. If a post needs a real detail, leave a visible gap such as `[koji ukus ste probali?]` and point it out.

If the user asks for a claim the guide does not allow ("organska", "bez alkohola", "za imunitet"), write the best post you can without it, say in the first line of your answer what is missing, and give the reason in one short sentence for each claim. "Organska" can be added if they have a certificate. Health claims cannot, so do not offer that.

## How bucha sounds on social media

The old posts (September 2023) are short and friendly, and end with a question or the site:

- "Šta još želite da znate o Kombuhi? 🤔"
- "Pripremite svoju Kombuhu u svom domu. Igrajte se i zabavite kreirajući svoje sopstveno piće uz ovaj mali set!"
- Graphics: "Šta je SCOBY?" on the first slide, two or three sentences on the second. "Scoby ili čajna gljiva je glavni glumac u Kombuha predstavi."

Keep that warmth and directness. Do not copy their weak spots: "flašu zabave i zdravlja" and "dosta manje šećera" are claims we cannot make, five stars on our own text looks like a customer review, and the same closing line on every post gets ignored.

**Caption**

- The first line has to work alone, because Instagram hides the rest: a question, a small surprise, or the answer itself. Up to about 100 characters.
- Then two to five short sentences, or a short list for steps or ingredients. Say one thing per post.
- One clear ending: a question, or one place to go. Links in Instagram captions cannot be clicked, so write "bucha.rs, link je u opisu profila" there. On Facebook, put the full link instead.
- 1 to 3 emoji. 3 to 5 hashtags at the end, specific and mostly Serbian: `#kombuha #kombuhasrbija #scoby #cajnagljiva #fermentacija #domacakombuha #bucha`. No health hashtags (`#zdravlje`, `#probiotik`, `#detox`).

**Picture**

Choose from `references/photos.md`. Open the photo before you recommend it, to be sure the caption matches what is in it. Instagram may refuse `.webp` files, so mention that they should save those as JPG. Prefer bucha's own photos to stock ones. If nothing fits, describe in one sentence the photo they should take with a phone. A shared Google Drive folder called "Bucha" has more originals and video clips (`Slike`, `Videi`, `Postovi`). Look there if you have access and the repo has nothing suitable.

If they want a finished graphic, make it with the bucha design system linked in `CLAUDE.md`. Otherwise give only the words for it.

## Other formats

- **Story**: up to about 15 words per screen, one sticker idea (poll, question, link).
- **Reel, TikTok, YouTube Short**: 15 to 30 seconds. Give a shot list with the on-screen text for each shot, the hook in the first two seconds, then the caption. Only plan shots two people with a phone and a jar can film.
- **X**: under 280 characters including the link, no hashtags or one.

## Format of the answer

Use this for each post, so the user can copy the caption block as it is:

````markdown
### 1. <short name of the post> · <channel>, <day, if there are several posts>

**Slika:** <file path, and why it fits in a few words>
**Tekst na slici:** <words for the graphic, or "bez teksta">

**Opis:**

```
<caption with emoji, line breaks and hashtags, ready to paste>
```

**Za Fejsbuk:** <a second block with the whole caption, full link, no hashtags; only when Facebook was asked for>

**Alt tekst:** <one sentence that describes the picture>
**Link:** <full address on www.bucha.rs, if there is one>
````

Write the labels in the language the user is writing in. For four or more posts, also save them to `drafts/social/<today's date, YYYY-MM-DD>-<topic>.md` in the repo root. Leave the file uncommitted.

## Check before you hand it over

1. Put the captions in a file in a temporary folder and run `node .claude/check-claims.mjs <file>`. Rewrite anything that promises an effect. A warning can stay ("trudnice neka prvo pitaju lekara").
2. Compare every price, number and product name with the repo, and check that every link goes to a page that exists in `bucha/pages/`. Read the page you link to. If it makes claims the guide does not allow, tell the user, because the post sends people there. The hibiscus product page does, but still link to it when you sell the hibiscus kombucha. Do not link `priprema-kombuhe` from a post about mold until its advice is corrected.
3. Read the captions aloud in your head. If one could belong to any drinks brand, make it more specific to brewing in a jar at home.

After the posts, add a few short lines: gaps to fill in or facts to confirm (for a sales post, that the product is in stock), problems on linked pages, and that nothing has been posted.
