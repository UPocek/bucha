# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

bucha.rs is a Serbian kombucha shop: a Next.js storefront in `bucha/` and an AWS order backend in `cloud/`. The two are deployed separately.

## Live systems

- **Checkout uses the live backend, even locally.** `baseUrl` in `bucha/pages/_app.js` is hardcoded to the production API. Submitting the form at `/porucivanje` creates a real order and sends real emails. Never submit it as a test.
- **Pushing to `master` deploys bucha.rs** through Vercel. Work on a branch.
- **`sam deploy` updates the production stack** (`buchars`, `eu-central-1`; see `cloud/samconfig.toml`). Ask before running it.

## Think it through together first

For the ideas below, discuss the approach with the user and agree on it before building anything (no skills, scripts, pages or batches of posts). Remove an idea from this list once it is agreed and built.

- **Post ideas from saved Instagram posts.** The user saves posts and reels on Instagram as inspiration. The idea: go through the saved ones, work out the pattern behind each (hook, structure, format, pacing), and suggest bucha posts that use the same pattern. Borrow the pattern, never the other account's text, pictures or footage. Everything still follows `.claude/bucha-guide.md` and the `social-posts` skill.

## Commands

Website (run in `bucha/`):

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint       # existing code gives style warnings but no errors
npx next build     # check that a production build works
npm run build      # same, and also rewrites the tracked public/sitemap.xml
```

The website has no automated tests. Settings live in `.env.local` and on Vercel, and all are optional: `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` turns on visitor statistics, `NEXT_PUBLIC_POSTHOG_HOST` changes their address (default: PostHog's EU servers), and `NEXT_PUBLIC_GA_ID` loads Google Analytics in production builds.

Backend (run in `cloud/`):

```bash
python3 -m venv .venv && .venv/bin/pip install -r tests/requirements.txt -r process_order/requirements.txt
.venv/bin/python -m pytest tests/unit/test_order_utils.py
.venv/bin/python -m pytest tests/unit/test_order_utils.py::test_normalize_order_product_preserves_unknown_fallback_data
```

`tests/unit/test_handler.py` is a leftover from the SAM template. It imports a `hello_world` module that does not exist, so running all of `tests/unit` fails. Most of `cloud/README.md` is template text too.

## Website architecture

Next.js 16 with the Pages Router, plain JavaScript, Tailwind 4 and shadcn/ui (`components/ui`). Pages are statically generated. `@/` points to `bucha/`.

**Languages.** Serbian (`sr`) is the default and has no URL prefix; English and Russian live under `/en` and `/ru`. URL slugs are Serbian in every language. Locales are defined in `lib/i18n.js`. Text lives in two places:

- Interface text: `messages/{sr,en,ru}.js`, read with `useTranslations`. All three files must have the same keys. Every page passes `getMessages(locale)` from `getStaticProps`.
- Long content: files in `lib/` that hold all three languages side by side (`blog-pages/`, `tutorial-pages.js`, `product-content.js`, `legal-pages.js`).

Pages are thin wrappers that hand this content to a shared component such as `LocalizedBlogPage` or `ProductPage`.

**Styling.** Brand colors and tokens are CSS variables in `styles/globals.css`, used in Tailwind as `text-(--Primary)` or `bg-(--MainAccentColor)`. Prettier (`bucha/.prettierrc`) uses 4 spaces, single quotes and 120 columns.

**Design system.** For anything visual made for bucha (pages, social posts, slides), use the "bucha" design system on claude.ai, https://claude.ai/artifact/4zWfUzm4k1nZf1yt6PPF5m, not the Solarise ones. It was built from this code, so when a color or component changes here, update it there too. If you cannot open it, use `styles/globals.css` and `docs/`.

**Writing.** Any text bucha publishes (articles, captions, product text) follows `.claude/bucha-guide.md`: tone, vocabulary in three languages, and which health claims are not allowed.

**Cart.** `context/CartContext.js` keeps it in `localStorage`. `normalizeCartItem` in `lib/catalog.js` also handles older saved carts that identify products by name.

**Delivery cost.** `lib/shipping.js` holds the courier price and the free delivery limit, used by the order and thank-you pages. A price of `0` means "not known": customers see "Standardna kurirska taksa" instead of an amount.

**Visitor statistics.** `lib/analytics.js` is the only file that talks to PostHog. Without a token nothing loads and no cookie notice is shown. With one:

- Nothing is loaded or sent until the visitor answers the notice (`components/analytics/CookieNotice.jsx`). Accepting allows cookies and recordings, declining leaves an anonymous count.
- `/porucivanje` and `/hvala/[id]` show customers' details, so they are never recorded, and order numbers are removed from every address. Keep `ph-no-capture` on those pages, and add any new page with personal data to `PRIVATE_PAGES`.
- Send events with `track()`, and never pass it anything a customer typed. The order path is `product_added_to_cart`, `checkout_opened`, `checkout_fields_missing`, `order_failed`, `order_placed`.
- The privacy policy in `lib/legal-pages.js` describes all this. If what is collected changes, change it in all three languages.
- Google Analytics does not wait for the notice, so do not turn it on next to PostHog.

### Adding an article

The `new-article` skill does all of this, including a checker script. By hand:

1. Create `lib/blog-pages/<name>.js` with `id`, `pathname`, `image`, dates and `locales.{sr,en,ru}`. Copy the shape of an existing article. The available block types are in `renderBlock` in `components/content/LocalizedBlogPage.jsx`. Also add the article to `lib/blog-pages/index.js`.
2. In each language, `sections` (the table of contents) must match the `subtitle` blocks in number and order, because the links between them are positional.
3. Create `pages/uputstva/<slug>.js`. Import the article from its own file, not from the `lib/blog-pages` index, which would make the page download every article.
4. Register the main image in `lib/og-images.js`.
5. Link it in `components/footer/Footer.jsx` and add its `guideLinks` label to all three message files.

### Adding or changing a product

Product data is duplicated between the website and the backend, and the IDs must match:

- `lib/catalog.js`: ID, slug, route and price
- `lib/product-content.js`: product page text, gallery and `variants`. Pack sizes such as `cottonCover3Pack` are separate catalog products listed as variants of the main one
- `messages/*.js`: display name under `products.names`
- `pages/proizvodi/<slug>.js`, and the listing pages `prodaja` and `setovi` where relevant
- `public/images/products/<imageSlug>.webp`
- `cloud/layers/utils.py`: `PRODUCTS`, used for order emails (needs a backend deploy)
- The S3 bucket `static-resources-buchars`: `<image_slug>.webp`, the picture shown in order emails

To stop selling a product, mark it `discontinued` in `lib/catalog.js`, take it out of the listings and `relatedItems`, and redirect its page in `next.config.js`. Keep its catalog entry, picture and backend entry: confirmation pages of old orders still use them. Ready-made drinks (`hibiscus`, `/kombuha`) were retired this way in December 2026.

### Media

Files in `public/` are served as they are, and `next/image` only optimizes images. Compress videos before adding them: the homepage video plays automatically for every visitor.

## Backend architecture

An AWS SAM app (Python 3.9) defined in `cloud/template.yaml`:

- `POST /api/order` → `process_order`: publishes two SNS messages (a plain email to the shop and a templated confirmation to the customer), then saves the order in DynamoDB.
- `GET /api/order/{id}` → `get_order`: read by the thank-you page `/hvala/[id]`.
- `send_email` and `send_templated_email` receive the SNS messages and send through SES.

`layers/utils.py` is shared by all functions and holds product names, email text in three languages and order normalization. The SES template `BuchaOrderConfirmation` has its source in `cloud/_templates/` and is updated with the AWS CLI, not by `sam deploy`.

`cloud/.aws-sam/` is generated build output that was committed. Do not edit it, and leave it out of searches.
