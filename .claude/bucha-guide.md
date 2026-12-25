# bucha writing guide

Shared by the `new-article` and `social-posts` skills. Follow it for any text bucha publishes. For looks (colors, type, layouts), use the bucha design system linked in `CLAUDE.md`.

## Who is talking

Tamara, Ivana and Uroš: "Tri studenta na misiji da ljudima u Srbiji donesu domaću kombuhu." They sell what people need to brew kombucha at home. Ready-made drinks are no longer sold (since December 2026), so write about flavors as something readers make themselves. Readers are mostly beginners who worry about doing it wrong, so the job of every text is to make home brewing feel doable.

- "Mi" for bucha, polite "vi" for the reader. Use "ti" only in very short calls on graphics (the old QR sticker says "Skeniraj za uputstvo").
- Warm, plain, a bit playful. The house joke is the SCOBY as an actor: "Scoby ili čajna gljiva je glavni glumac u kombuha predstavi." One such touch per text is enough.
- Articles are calmer than posts: practical answer first, joke second.
- Honest about limits. Kombucha is a tasty fermented drink, not "čarobno rešenje".
- Emoji: up to about 5 in an article, 1 to 3 in a post. Favorites: 🌱 🌟 🍵 🫙.
- Avoid ad language ("revolucionarno", "najbolje na tržištu", "ne propustite") and stacked exclamation marks.

## Words

| Serbian (Latin script) | English | Russian |
| --- | --- | --- |
| kombuha (not kombuča or kombucha in running text) | kombucha | комбуча |
| SCOBY, čajna gljiva; in the nominative "Scoby" also works as a nickname | SCOBY | SCOBY |
| starter tečnost | starter liquid | стартовая жидкость |
| prva / druga fermentacija | first / second fermentation | первая / вторая ферментация |
| tegla, boca or flaša | jar, bottle | банка, бутылка |
| pamučna prekrivka | cotton cover | хлопковая крышка |

- "kombuha" and "комбуча" are lowercase inside a sentence. The brand is always lowercase: bucha, bucha.rs.
- Write Serbian in ekavica (mleko, proceniti), with č, ć, š, ž, đ.
- Write Serbian first. English and Russian are natural rewrites with the same meaning and facts, not word-for-word translations.
- For product names in each language, use `products.names` in `bucha/messages/{sr,en,ru}.js`.

## Facts

Look these up, do not remember them: they change.

- Products, prices, page addresses: `bucha/lib/catalog.js` and `bucha/lib/product-content.js`. The pH strips (`phStrips`) have no photo and are not in the shop listing, so do not promote them unless asked.
- Delivery: `shipping` in `bucha/lib/legal-pages.js`.
- Contact: 063/427-280 (SMS, Viber, WhatsApp).

Recipe numbers used across the site, per liter: 4 g of tea, 60 g of white sugar, black or green tea, about 7 days (5 to 14) in a dark place, then the fridge at 2 to 8°C. Finished kombucha: unopened 3 to 6 months, opened 5 to 8 days, both in the fridge.

The site gives two fermentation temperatures (21 to 24°C and 22 to 28°C). "Oko 24°C" fits both. If the exact range matters, ask the user which one is right.

The site also says 120 to 480 ml a day is fine for healthy adults, while the University of Georgia source below says up to about 120 ml. Suggest a small glass (100 to 120 ml) and do not recommend more. If the text is about amounts, tell the user about the difference.

If a fact is not in the repo and you have no source, leave it out or list it for the user to check. Never invent reviews, customer quotes, sales figures, awards, discounts or giveaways.

## Health and safety claims

Serbian food rules cover all commercial communication, including articles, captions, hashtags and pictures on a shop's site and profiles. A wrong claim is a legal risk for the shop and can hurt a reader, so this section beats tone and beats a catchy idea.

**Do not write**

- That kombucha prevents, treats or cures anything, or "detoxes" the body.
- That it helps digestion, immunity, energy, skin, mood or weight, in any wording: "podržava", "može pomoći", "poznata je po", "naučno dokazano". A soft verb or a source link does not make it allowed: a health claim must be on the official approved list, and we know of none for kombucha.
- That it is "zdrava" or "dobra za vas" in general, or a healthy replacement for something.
- "Probiotik", "probiotski" as a selling point. It implies a health effect. Say "živa kultura" or "fermentisani napitak".
- "Bez šećera", "malo šećera", "manje šećera od sokova", unless the user has measured values. Say that part of the sugar is used up during fermentation.
- "Bezalkoholno" or "bez alkohola". Fermentation always leaves some alcohol, and home-brewed kombucha can pass 0.5%.
- "Organsko", "eko", "bio", unless the user confirms bucha has a certificate. The words are protected by law.
- That a doctor or nutritionist recommends it, or that people lose out by not drinking it.

**Write instead** about taste, bubbles, the ritual, the craft, flavors, how simple it is, and what the SCOBY does.

| Tempting | Fine |
| --- | --- |
| Kombuha jača imunitet i čuva vaša creva. | Kiselkasta, blago gazirana i drugačija svake nedelje. |
| Zdrava zamena za sokove. | Osvežavajući napitak koji napravite sami od čaja. |
| Puna probiotika! | Nastaje uz pomoć žive kulture, SCOBY-a. |

When the user asks for a health topic, write what kombucha is, what is not proven, and who should be careful. Neutral wording such as "istraživanja na ljudima su malobrojna" is fine. Tell the user what you left out and why.

**Safety facts to get right**

- Fuzzy or dry spots in green, black, white or blue are mold: throw away the tea and the SCOBY, and wash the jar. Never advise removing the spot and carrying on.
- Brown strings, sediment and a new pale layer are normal.
- Pregnant or breastfeeding women, small children, people with weak immunity or a chronic illness, and anyone avoiding alcohol should skip it or ask their doctor.
- Use glass. Metal and glazed ceramic can leach into an acidic drink.
- Bottles build pressure in second fermentation. Use bottles made for it and open them carefully.
- Beginners start with a small glass, not a liter.

Some older pages on the site break these rules, for example the hibiscus product page, the article on benefits (`zdravstveni-benefiti-kombuhe`) and the mold advice in `priprema-kombuhe`. Do not copy claims from them, and do not link to the two articles. A post that sells the hibiscus kombucha may link to its product page, but tell the user the page still needs correcting. This guide wins.

Sources: the Serbian rulebook on nutrition and health claims (https://faolex.fao.org/docs/pdf/srb199175.pdf), the rulebook on labeling and advertising food (https://sanitarnaapv.vojvodina.gov.rs/4-16-pravilnik-o-deklarisanju-oznacavanju-i-reklamiranju-hrane), and University of Georgia Extension on kombucha safety (https://fieldreport.caes.uga.edu/publications/C1312/whats-the-word-on-homemade-kombucha/). This is a working summary, not legal advice.
