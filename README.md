# Boardwalk

Boardwalk is a storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is built for marketplaces, where independent sellers list products, ship their own orders and get paid, and it requires the **Seller Desk** app, which holds the sellers.

![Boardwalk on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: `app/`, built from this folder (not in git); never edit it by hand

## What's inside

Its own sections:

- `market_header`, `market_footer`: the header in words, with search across every shop, and the footer
- `boutique_row`, `opening_line`: the home page's opening: tall photos of four shops, then what the store is in one sentence
- `fresh_picks`: five products, one of them large
- `one_look`: one photo and the products in it, from several shops, added to the cart together
- `department_index`, `department_header`: the departments, and the head of a department's page
- `market_grid`: products as photos in rows, with filters, sorting and pages on department, shop and search pages
- `market_product`, `seller_more`: the product page with who sells it, then more from the same shop and from others
- `seller_header`, `seller_about`, `sellers_directory`: a shop's page and the list of shops
- `sell_terms`, `how_it_goes`: what selling costs, worked out, and numbered steps
- `market_cart`, `market_suggest`: the cart sorted by shop, for the page and the drawer, and search suggestions
- `desk_bar`: the line above the seller area
- `lost_page`, `cookie_bar`: the not-found page and the cookie banner

`listing_facts` is a block: a product's attributes as a short table.

Page layouts of its own: `collection.seller` (a shop's page), `collection.sellers` (the directory), `page.sell` (Sell with us), `page.contact` and `app.seller_desk.seller` (the seller area).

## What it reads from Seller Desk

Data: `sellers`, `seller`, `sold_by` and `sell`. Form: `message_seller`. Block: `seller_area`, at `/seller`. Each product also carries its seller's name in the `sold_by` attribute, which is what cards, filters and the cart use, so a shop that is missing from the app's list still shows its name. Without the app's answer the pages still render, with the name alone.

When the app has no shop to show for a product that names one (it is suspended, closed or not open yet), the product page leaves the seller out.

## Working on it

```
npm install
swell theme check          # what Wave refuses, and why
node tools/stamp.mjs       # copy tools/ into the sections that use it
swell theme build          # writes app/
```

**Shared code.** A section can't import another file, so the product card and the list of shops live once in `tools/` and `tools/stamp.mjs` copies them into each section that uses them, between marks such as `// card` and `// end of card`. Change them in `tools/`: anything else between the marks is lost at the next copy. `node tools/stamp.mjs --check` fails when a copy differs.

**The demo.** `demo/catalog.mjs` is a made-up marketplace, Esplanade: twelve boutiques and a hundred products. `node demo/import.mjs` writes it to the store's test environment and keeps a list of what it made in `demo/ledger-esplanade.json`; `node demo/import.mjs --remove` deletes exactly those. Another store than the default is named with `--store` and `--front` (`demo/store.mjs`). `node demo/preview.mjs` pushes the built theme to the preview storefront with the demo's name, words and departments; it changes a copy, never the theme. The photos in `demo/photos` were made with AI from the prompts in `demo/photo-prompts.mjs`; the rest come from the demos of Swell's other themes and aren't in this repo.

How a section is written and what the checks refuse is in [`AGENTS.md`](AGENTS.md) and in the theme core's own `AGENTS.md`.

## License

MIT (`LICENSE`).
