# Writing a Wave theme on @swell/wave-theme-core

Rules for AI coding tools (and people) writing a theme for Wave, Swell's storefront app. Every Wave theme, Swell's own included, is the core in this package plus the theme's own files. `swell theme check` runs the same checks Swell's themes pass. Fix every error it reports before you push, and fix the warnings too unless the rule below says when one is fine.

## Repo layout

```
swell.json        the theme app: "type": "theme", "theme": {"storefront": {"app": "wave"}}, a semver "version"
package.json      devDependencies: {"@swell/wave-theme-core": "^1.2.0"}
theme/            the theme's OWN files only
  sections/<type>.tsx   its own sections
  blocks/<type>.tsx     its own blocks
  templates/<page>.json page templates; any it leaves out come from the core; also the optional overlay
                        templates cart-drawer, cart-added, cookie-banner and search-suggest (below)
  groups/<id>.json      section groups; header.json / footer.json replace the core's
  config/settings.json          its design: format 1, tokens, fonts, brand
  config/settings_content.json  its own global settings (Theme tab), optional
  config/language.json          only NEW Store text keys
  config/editor.json            only "menus"
assets/           icon and preview images
DESCRIPTION.md    the Theme Store listing
app/              build output (`swell theme build`); never edit it, `swell app push` from it
```

The build copies the core's `theme/`, then the theme's files over it, plus `swell.json`, `assets/`, `.gitignore`, `.swellrc` and `DESCRIPTION.md`. Other top-level files (notes, `README.md`, `package.json`) stay out of the app. It writes `theme/config/version.json` from `swell.json`'s version.

The core already has these, so never write your own copy:
- sections: `account_view announcement app_form app_page blog_header cart_added cart_drawer_head cart_items cart_summary collection_filters collection_header collection_list contact_details contact_form cookie_banner email_signup faq footer header login_form not_found page_content password_form policy_text post_body post_list product_carousel product_details product_grid search_results search_suggest service_booking slideshow store_access video` (`cart_added`, `cart_drawer_head`, `cookie_banner` and `search_suggest` are for the overlay templates below);
- blocks: `add_to_cart bundle_items collapsible_row collection_card hotspot link_column nav_link pairs_with product_addons product_breadcrumbs product_card product_description product_price product_quantity product_rating product_specs product_stock product_title promises purchase_options slide text upsell_product variant_picker video` (and `app_block`, Wave's own: an installed app's widget inside a section that lists it);
- templates: `account account-login app blog blog-post cart categories not-found page page.contact page.service policy search store-access` (`store-access` is the Store access wall; `page.contact` is the Contact template, which any content page can choose: the page's text and the store's contact details; `page.service` is the Service page template, for one service per page: the page's text, a Book band and where to find the business (Service pages, below); `app` is the App page template, below), so a theme must add at least `home`, `product` and `collection`. `password` is optional and has no core copy (Password page, below).

## New in 1.2.0

For partners updating a theme made on 1.1 (`npm update @swell/wave-theme-core`, then `swell theme check`). `CHANGELOG.md` in this package lists every change; this guide has the details. Needs Wave 1.0.19 or later.

- **Names the core now takes.** Sections `cart_added`, `cart_drawer_head`, `cookie_banner`, `password_form` and `search_suggest`: rename a section or block of yours with one of these names (`core_override`). Store text keys `cart.added_title`, `cart.view_cart`, `search.view_all`, `search.suggest_products`, `search.suggest_categories`, `search.suggest_empty`, `search.suggest_hint`, and the area `password` (`heading`, `label`, `enter`, `wrong`, `limit`, `signup_heading`, `owner`, `log_in`): rename a key of yours that sets one, or an area of yours called `password` (`store_text_core_key`). Template names `cart-drawer`, `cookie-banner`, `search-suggest` and `cart-added` are overlay templates: a file with one of these names is read as one.
- **What a theme can now own of what Wave draws**, each optional; without it, pages are exactly as before:
  - Platform UI v1: `platform-ui.json`, the names you may restyle, the frame tokens in `settings.json` and the hooks (Platform UI, below);
  - the overlay templates `templates/cart-drawer.json` (Cart drawer), `cookie-banner.json` with `ConsentBanner` or your own markup (Cookie banner), `search-suggest.json` (Search suggestions) and `cart-added.json` (After adding to cart), with the core sections `cart_drawer_head`, `cookie_banner`, `search_suggest` and `cart_added`;
  - the `"controls": "cart_after_add"` mark on a theme setting: open the drawer, go to the cart page or show a notification (After adding to cart);
  - your own markup for the Added state, notices (`NoticeTemplate`), the page-load bar (`PageLoadBar`), the skip link (Platform UI, "Your own markup") and the left and right groups (`GroupSlot`: Header and Footer groups).
- **The core header** has a `split` layout and the settings `cart_link` and `load_bar` (Header and Footer groups). `QuickAdd` says the price where its label holds `{price}` (Data-driven content). The core `collection_header` never draws a category's picture wider than the picture itself.
- **Theme check:** a new warning, `platform_ui`, for a section's `styles` that name a class of what Wave draws that Platform UI doesn't list (Warnings).

## Sections and blocks

- A section is `theme/sections/<type>.tsx` with `export const schema = { label, fields: [...] } as const`, a default-exported React component and, optionally, `export const styles`. A block is the same in `theme/blocks/`, without `styles`: only a section's `styles` export is applied, so a block styles itself inline and with ui-kit's classes (`uk-disclosure`, `uk-field`, `uk-button`), or its section's `styles` name the block's classes.
- **Labels and help:** a field's `label` is its short name in the editor: a few words, no notes in brackets, and no two
  alike in one section or block (the AI edits a setting by its label). What a merchant needs to know about it, such as
  what leaving it empty does, its format (comma-separated, one per line) or where it applies, goes in `help`: one or two
  plain sentences, at most 200 characters, that Wave shows behind a ? beside the label. For example
  `{ id: 'email', type: 'text', label: 'Email', help: 'Leave empty to use the store\'s email.' }`. A list field and its
  item fields take `help` too.
- **Imports:** only `react` and `ui-kit`. Build from ui-kit pieces (`Container`, `Heading`, `Image`, `ProductCard`, `ProductForm`, `FilterForm`, `sectionColours`, and the rest); their behavior is fixed and improved by Wave for every theme. Types: `node_modules/@swell/wave-theme-core/types/ui-kit.d.ts` (tsconfig below).
- **Reserved props:** `t` (Store text), `site` (store context: brand, store, menus, theme settings), `blocks` (rendered blocks); a block also gets `section` (`SectionContext`: its section's `id`, `type` and `data`, the section's store data by field id, never its other settings, and `index`, the block's place among the section's shown blocks, 0 for the first), so no block field is named `section`.
- **Blocks in a section:** `schema.blocks = { types, max?, default?, required?, migrate? }`: `types` lists at most 40 block types; `default` is what a new section starts with (`{type, props?, hidden?}`, no ids; `hidden: true` starts that block hidden, listed in the editor but not shown); `required` the default types every instance keeps (the editor hides them, never deletes them; a template without one is refused); `migrate` carries an old instance's settings into blocks (see "Carrying old settings into blocks" below). A block schema may list `presets: [{ label, props?, text? }]`, ready-made versions Add block shows beside the type (`text: { <text field id>: '<area.key>' }`: that field starts with the Store text word, in the store's language).
- **Type ids:** `[a-z][a-z0-9_]*`, at most 40 characters, named by what they do (`lookbook`, `mega_menu`). Never "wave" or "tide" in an id, never the `custom_` prefix (the AI's), never a core id.
- **Styles:** inline styles with design tokens (`var(--uk-color-accent)`, `var(--uk-space-4)`). A `styles` export is scoped to the section with `&`, uses tokens for colors, stays under 8 KB, and uses `position: fixed` only in a header group section (or a cookie banner of your own markup: Cookie banner, below). On each template, its own section types' styles come to at most 64 KB together, and the styles of the groups it shows (the header and footer) to at most 32 KB, counted apart. Inline styles beat `styles`, so a `styles` rule for a property already set inline never applies. No scroll-driven entry reveals that start at opacity 0.
- **Nothing moves by itself.** No autoplaying slides, tickers, marquees or looping animations of your own (section code has no timers, and the page runs no script of yours). Every word and image is in the page and reachable with no script and with reduced motion on; motion may polish, never be what shows content. The one way content changes by itself is ui-kit `Carousel`'s `autoplay` (below), which comes with its pause button, stops for reduced motion, hover, keyboard focus and a hidden tab, and stays off unless the merchant turns it on.
- **Section colors:** `sectionColours({ background_colour, text_colour, accent_colour })` returns the style keys that repaint a section: the background, the ui-kit color tokens inside it (cards, lines, muted text), and its text and accent. Spread it into `style` (`style={{ ...sectionColours(props) }}`): it's the only spread a `style` object may hold, so write other keys out one by one. Given only a background, it picks black or white text for contrast and uses that text color for the accent too, so headings, eyebrows and buttons inside turn black or white: pass `text_colour` and `accent_colour` as well to keep the theme's own. App blocks and ui-kit parts inside follow these tokens.
- **Code font:** `--uk-font-mono` is the family for codes such as a SKU (the core Title block's SKU line uses it; ui-kit's default is the system monospace). A theme sets it in `theme/config/settings.json` `tokens` like the other font stacks and lists the family in `fonts`; use `var(--uk-font-mono)` in your own sections rather than naming the family, so the editor keeps the font when a merchant changes the others.
- **CSS variables:** set them inline as plain style keys, `style={{ '--cols': columns, '--uk-color-bg': 'var(--uk-color-accent)' }}`, and read them in `styles` (`grid-template-columns: repeat(var(--cols), 1fr)`). ui-kit's types allow any `--name` in `style`, so no cast is needed.
- **Prop types:** type each prop by what its setting holds. An icon select is `icon?: IconName` (`import type { IconName } from 'ui-kit'`), so `<Icon name={icon} />` checks. An image setting is `{ url: string; alt?: string; width?: number; height?: number }`: pass it as `image={{ ...photo, alt: photo.alt ?? '' }}`, since `ImageData` needs `alt`. Store data types (`ProductData`, `CollectionData`, `ProductFilter`, …) come from `ui-kit`; derive a part of one rather than retyping it (`ProductData['tiers'][number]`).
- A media box with no image (`<div className="uk-media">`) holds its placeholder icon directly or in a `<span className="uk-media-icon">`, so the theme's placeholder art (`--uk-art`, in the store's colors) takes its place, as it does for an image that fails to load.
- **Videos:** `<Video video={url} title={heading} poster={photo} ratio="16:9" />` from `ui-kit` plays the link a merchant pastes (a `url` field): YouTube, Vimeo, Wistia, Loom, Vidyard, Dailymotion, TikTok, Streamable and Cloudflare Stream links in that provider's player, and a video file (`.mp4`, `.webm`, `.m4v`, `.mov`, `.ogv`, `.m3u8`) on any https site in the browser's own, with its controls; a link that isn't a video shows its children, or nothing. A page then allows exactly those players and file hosts. Never write an `<iframe>` (refused) or a `data-video` attribute (reserved); a `<video>` of your own still loads only from the store's files. The core `video` section and `video` block use it.
- **Which images load first:** `Image` and `ProductCard` load lazily unless told otherwise. `priority` (at once, at high priority, preloaded) goes on the page's largest image, such as a hero or a product's main photo, and on the first two cards of the page's own product list (a category's or a search's: `products.sort_options.length > 0`); `eager` (at once, at the browser's own priority) on the rest of that list's first row. Everything else stays lazy.
- At most 40 fields per schema besides retired ones (80 with them). List fields' `default` applies only when a section is added in the editor, so templates set list props explicitly.
- **Field types:** `text` (one line), `textarea` (plain text, line breaks kept: `whiteSpace: 'pre-line'`), `richtext`, `url`, `image`, `select` (with `options`), `color`, `list`, and the store data types below.
- **Rich text** (`{ id: 'text', type: 'richtext', label: 'Text' }`): formatted copy the merchant writes in the editor's rich text box (bold, italic, underline, links, bulleted and numbered lists, small headings, simple tables). The prop is an HTML string limited to `p`, `br`, `strong`, `em`, `u`, `a` (`href` a site path like `/pages/about` or an `http`, `https`, `mailto` or `tel` link; `target="_blank"` optional), `ul`, `ol`, `li` (lists nested at most 3 deep), `h3`, `h4` (never `h1` or `h2`: the page has its own headings) and `table`, `thead`, `tbody`, `tr`, `th`, `td`, with no other tags or attributes, at most 20,000 characters. Wave sanitizes it on every write (the editor's and the AI's) and refuses anything else with what to remove. Show it with `<RichText value={text} />` from `ui-kit`, never by setting HTML yourself: it renders only that set, in a `<div class="uk-richtext">` styled with the theme's tokens (its size and color come from where it sits, so wrap it to set them). Store text presets (`presets[].text`), `localized: false` and the Store text window's translations work for rich text as for text. A field changed from `textarea` to `richtext` keeps its saved text: plain text reads as before (a blank line starts a paragraph, a line break stays one, two or more lines with `|` between cells make a table) and is stored as HTML at the next save. A theme's own setting in `config/settings_content.json` takes Swell's `rich_text` type the same way (at most 1,000 characters); read it from `site.theme_settings.<id>` with `RichText`.

## Data-driven content

- Anything Swell holds comes from Swell: products, categories, menus, store name, logo, contacts, pages, blogs, policies, prices. Use data fields (`product`, `product_list`, `collection`, `collection_list`, `menu`, `content_page`, `blog_posts`, …) and `site`; never type a store fact, a nav link list or a product name into code or template defaults.
- Merchant copy (headlines, About text) is a section setting. Default copy is neutral and makes no factual claim.
- Missing data renders nothing; never fake badges, reviews, specs, testimonials or category links.
- Ratings come only from an installed reviews app: `ProductData.rating` (`{average, count}`, null without one). `ProductCard` shows its stars; pass `labels.rating: (average, count) => t('product.rated', { average, count })` for the shopper's words, and use `Stars` for a rating elsewhere. Wave writes the reviews into the page's JSON-LD.
- **Card stars.** Wherever you show a product as a card or a row (your own card, a pin, a list), show its rating under the price with ui-kit's `CardRating`, in one line: `<CardRating rating={product.rating} label={(average, count) => t('product.rated', { average, count })} />`. It is the stars, the count in brackets and the Store text words for screen readers (`.uk-card-rating`; restyle it in your `styles`), and it renders nothing when `rating` is null (no reviews app, or no reviews yet), so never wrap it in a check of your own and never draw stars, a count or "No reviews" without one. `SellList` and `Hotspot` show it for each product when their labels have `rating` (the same function); without it they show none. `QuickAdd` is only the button, so it shows none. With `--uk-product-text: center`, a product grid card's stars and swatches center with its words. `size="md"` or `"lg"` shows bigger stars (16 or 20 px; `sm`, 14 px, by default), so you never resize `.uk-icon` yourself. `inline` makes it a line that follows its container's text alignment, so in a card of your own whose words center (or follow `--uk-product-text`) it centers with them, with no wrapper: `<CardRating inline rating={…} label={…} />`; the space between the stars and the count is then `& .uk-card-rating--inline > * + * { margin-left }`, not `gap`. The stars (`CardRating`'s and `Stars`') show the average to the nearest half: 4.3 and 4.5 are four and a half, 4.2 is four, 4.8 is five. The half star is `svg.uk-star-half`, the outline with its left half filled; its `svg` is `fill="currentColor"` (only the outline inside is `fill="none"`), so `.uk-stars svg[fill="none"] { display: none }` hides only the empty stars and `.uk-stars > svg { stroke: none }` leaves the half star's filled half. A whole number's stars are five plain `svg`s as before, and sizing `.uk-stars svg` sizes the half star too; never draw stars of your own to show halves.
- **The price in a quick add button** (since 1.2.0). A `QuickAdd` label (`labels.add`, or `labels.choose` for a product with options) holding `{price}`, such as a Store text key of yours "Add to cart — {price}", says the product's price there, in the store's own format, or as your `money` option writes it (`money={(price) => price.formatted.replace(/\.00$/, '')}`). For a product without a price, that part (and a dash before it) is left out. Pass the key's words as they are (`add: t('card.add_price')`): `QuickAdd` fills `{price}` itself.
- Every Swell page type needs a template: `home product products(collection) collection categories search page blog blog-post policy cart account account-login not-found`.
- **Pages are the store's, templates are the theme's.** A content page (About, Shipping, FAQ) is a store record with its own name, address, text and SEO, which merchants add in Wave or the dashboard and whose text and SEO they edit in the dashboard; a theme ships no pages, and a page's own text comes from its record through a `content_page` field. `templates/page.json` is the template every page uses unless it chooses another; `page.<name>.json` is an alternate template. A page chooses one template, the same on every storefront; on a storefront whose theme lacks it, the page uses `page.json`. Wave lists them under Templates and drops a trailing " page", " layout" or " template" from a `page.<name>.json` template's `title` ("About page" shows as "About"; a standalone one, below, keeps its title), so title it by what it's for. Product and category alternates (`product.<name>.json`, `collection.<name>.json`) work the same way: each product or category chooses one, and a storefront whose theme lacks it uses `product.json` or `collection.json`.
- **A page template shows the page being viewed.** In `page.json` and `page.<name>.json`, a `content_page` field (such as the core `page_content` section's `page`) is `"current"`, never one page's slug: every page on that template shows its own text there. Wave's editor shows such a field as the page being viewed, not as a picker, and its AI won't pin one page there.
- **`page.json` shows the page's text.** `templates/page.json` needs at least one visible section, or a visible block in one, whose `content_page` field is `"current"` (set, or by its default), such as the core `page_content` section: merchants edit a page's text in the dashboard and expect to see it on the page. `swell theme check` refuses a `page.json` without one (`template`), and Wave refuses a change that hides or removes the last one. An alternate template (`page.<name>.json`, a landing page made only of sections, say) may leave it out.
- A page the theme itself links to (a quick order form, an application form) is a page template `theme/templates/page.<name>.json` with `"page": { "standalone": true }`: it is the page `/pages/<name>` on a fresh install, before the merchant makes any page, until a content page takes that address. Never link to a `/pages/` address that nothing answers: Publish warns about it.

## The product page's info column (blocks)

The core `product_details` section shows the product's photos beside a column of blocks the merchant orders, hides and adds to in the editor, as Shopify's product section does:

| block | shows | settings |
|---|---|---|
| `product_breadcrumbs` | Home › the product's category › the product | none |
| `product_title` | the product's name: the page's `h1` on its own page, else an `h2` | none |
| `product_rating` | stars and the count, only from an installed reviews app | none |
| `product_price` | the selected variant's price, a sale's two prices, and its stock word when it isn't in stock | none |
| `variant_picker` | the options (sizes, colors, text and add-on choices) | none |
| `purchase_options` | one-time or subscription (each plan's price follows the variant) or a trial | `first` (`one_time` or `subscribe`: the choice it starts on, which the form sends), `savings` (`show` or `hide`: the Subscribe choice's savings badge) |
| `product_quantity` | the quantity box, from the product's least quantity in its steps | none |
| `add_to_cart` | the buy button in the selection's words (sold out, pre-order, backorder); **required**: hide it, never delete it | none |
| `product_description` | the product's description | none |
| `product_specs` | the product's attributes | none |
| `product_stock` | the selection's stock on its own line ("In stock", "Sold out"); with it the price leaves out its own stock word | none |
| `bundle_items` | a bundle's items | none |
| `pairs_with` | up-sells with one-click add | `products` (default: the product's up-sells, 3) |
| `product_addons` | tick boxes that add other products with it, in the column's form: only products that add in one click, at most 2 | `products` (default: the product's cross-sells, 2) |
| `promises` | the merchant's promises, an icon (`truck return shield leaf clock check gift heart box`) and a line each | `points` |
| `collapsible_row` | a row that opens, its `text` rich text (tables, lists, links); `policies: 'show'` lists links to the store's refund policy and terms; closed at first unless `open: 'open'`. Presets: "Shipping & returns" (the policy links, no words of its own about shipping) and "Size guide" (an empty table) | `title`, `text`, `policies`, `open` |
| `text` | the merchant's words, rich text | `text` |
| `app_block` | an installed app's inline widget (Wave's own; `{app, block, settings}`): an app block whose declaration lists `"inline"` in its `placements` (a star rating, a size-guide link), with no wrapper of its own, sized to the column | the app's |

The defaults are today's layout: breadcrumbs, title, rating, price, variant picker, purchase options, quantity, buy buttons, up-sells, description, bundle items, specifications. A template whose `product_details` has none of them (every storefront from before blocks) renders with the defaults and gets them stored at its next save, its old settings carried over (the quantity box and attributes when hidden, up-sells, promises and the "details on every product" rows).

The section's own settings (2026-11-30), each default the layout from before them: `image_position` (`left`, `right`), `gallery` (`thumbnails below`, `thumbnails beside`, `stacked grid`), `aspect` (`natural`, `square`, `portrait`), `fit` (`cover`, `contain`), `zoom` (`off`, `on hover`, `on click`), `sticky` (`photos`, `details`, `neither`: what stays in view from 901 px; a stacked grid never does) and `split` (`photos wider`, `photos much wider`, `even`, `details wider`).

**One form, any order.** The price, variant picker, purchase options, add-ons, quantity and buy buttons share one product form wherever they sit, between any other blocks: ui-kit `ProductInfo` renders the form itself (hidden, holding the product, the selected variant and the purchase option when there is nothing to choose) and each part names it with `form=`. Adding to the cart works without JavaScript, and the platform script's variant switching (price, sale, stock words, the button, plan prices, the variant's photo) updates whichever blocks show them. Never wrap the column in your own `<form>` and never nest a form in a block of the column but an app's own.

**Your theme's own product section.** It can take the same column with its own layout:

```tsx
import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

export const schema = {
  label: 'Product showcase',
  fields: [{ id: 'product', type: 'product', label: 'Product', default: 'current' }],
  blocks: {
    types: ['product_title', 'product_price', 'variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart', 'product_description', 'collapsible_row', 'text', 'app_block'],
    default: [{ type: 'product_title' }, { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_options' }, { type: 'product_quantity' }, { type: 'add_to_cart' }, { type: 'product_description' }],
    required: ['add_to_cart'],
  },
} as const;

export default function ProductShowcase({ product, site, t, blocks }: { product?: ProductData | null; site?: SiteInfo; t: Translate; blocks?: ReactElement[] }) {
  if (!product) return <>{blocks}</>;
  const own = site?.page.kind === 'product' && product.url === site.page.path;
  const pricesHidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  return (
    <section className="uk-split">
      {product.image ? <Image image={product.image} variantImage priority /> : null}
      <ProductInfo product={product} primary={own} locale={site?.locale} pricesHidden={pricesHidden} blocks={blocks} style={{ gap: 'var(--uk-space-4)' }} />
    </section>
  );
}
```

**App blocks inside a section.** Listing `app_block` in `schema.blocks.types` is how a section accepts apps' inline blocks: Add block › Apps then offers the installed apps' blocks whose `placements` include `"inline"`, and they render among your blocks with no section or container around them (give them room: they size to their content). Blocks that are only `"section"` stay in Add section. A template or section group can place an app's block itself, as a section `{"id": "downloads", "type": "app_block", "props": {"app": "<app id>", "block": "<block id>", "settings": {}}}`: the check accepts `app_block` and checks those props; the store shows it once the app is installed (name the app in `swell.json` `theme.apps` if the theme needs it). Apps may also say where a block usually goes (`position`: a page type, and the section type it goes after or before, or the section it goes inside), and Wave offers merchants a one-click Add there, on that page type's template (the app's `?add=<app>:<block>` editor link, or a suggestion card); it never adds one by itself. Those positions name section and block types, so keep the core's types for the same jobs (`account_view`, `product_details`, `cart_items`, `cart_summary`, `product_title`…) rather than renaming them; a position whose section type your page lacks puts the block at the end of the page's own sections (an inline one isn't added), and one whose section is there but doesn't list `app_block` puts a block that may also be a section right after that section. **Make your product template's main section (your product section) the first of its own sections to accept app blocks:** a position's `"main"` names that section in any theme, and apps prefer it to your section types on product pages. The other templates' main sections are core ones (`account_view`, `cart_items`…), which apps name by type. No section type may be named `main` (`reserved_id`).

The core's `account_view` and `cart_summary` take app blocks too (at most 6 blocks each), so apps' account and cart widgets (a customer's downloads, payment terms, a quote request, a PO number) sit inside them, at the positions `{"page": "account", "section": "account_view"}` and `{"page": "cart", "section": "cart_summary"}`: `account_view` renders them in its main column after the account's parts, on every account view (each block decides per view from its page context), `cart_summary` right above Checkout, after the totals, the coupon and the note (in the theme's own cart drawer, inside the foot), and only while the cart has lines; its upsell blocks stay beside the totals. The sign-in page (`login_form`) takes none. **Your own account or cart section** lists `app_block` in its `schema.blocks.types` and renders `blocks` where the apps' widgets belong. Each block's slot is a `<div>` whose `data-block-type` names its type, which is how a section that takes other blocks too puts the apps' somewhere else, as `cart_summary` does. Wave and `swell theme check` need every block in the section's HTML, each type's in the order given (types may come in any order), so render one that shouldn't show (no lines, no account) in a `<div hidden>`, never leave it out:

```tsx
const isApp = (b: ReactElement) => (b.props as Record<string, unknown> | null)?.['data-block-type'] === 'app_block';
const apps = (blocks ?? []).filter(isApp);
// …
if (!lines) return apps.length ? <div hidden>{apps}</div> : null;
```

The editor's canvas never runs app code: a placed app block shows as a box with its label (a section keeps room for it, an inline one a one-line room), and Wave lays the app's live block over it in a frame when it can. Check app blocks on the draft site.

`ProductInfo` keeps consecutive breadcrumbs, title and rating blocks together as the heading (`.uk-product-head`, no room between them), and consecutive collapsible rows in one ruled list (`.uk-product-rows`). Your own block types join them with `heading={['designer_line']}` and `rows={['description_fold']}`. A heading or list whose blocks all show nothing (a rating without a reviews app) takes no room, so you need no CSS for it. A block of your own for the column reads the product with `sectionProduct(section)` and builds from the parts `ProductPrice`, `ProductOptions`, `ProductPurchase`, `ProductQuantity`, `ProductBuyButton` and `ProductStock`, which name the column's form themselves (or `productFormId(product)` for a control of your own, `form={productFormId(product)}`). The Title block's heading has no margin in the column (the core `product_details` gives it room below when the rating follows), so set your own only if you want some: `& [data-block-type="product_title"] > .uk-heading { margin-top: var(--uk-space-3) }`, never with `!important`. The core blocks' looks are classes in ui-kit.css (`.uk-product-trail`, `.uk-product-rating`, `.uk-pairs-heading`, `.uk-bundle-heading`, `.uk-bundle-items`, `.uk-specs` with `.uk-spec-name` and `.uk-spec-value`, `.uk-promises` with `.uk-promise` and `.uk-promise-icon`, and the parts' own), not inline styles, so your section's `styles` can restyle them without `!important`: `& .uk-pairs-heading { text-transform: uppercase }`, `& .uk-promises { background: none; padding: 0 }`.

**Carrying old settings into blocks (`blocks.migrate`).** Because the section declares `required` blocks, a template from before it took blocks (an instance with none of its default types) is read with the defaults and stores them at its next save. Keep the defaults exactly today's layout, mark the settings they replace `retired: true`, and declare in `schema.blocks.migrate` how a store's own values of those settings become blocks, so a merchant who changed them keeps them. Wave applies the rules in order, only to such an old instance, and only to what it stores: a setting it leaves out had its old default, which your defaults already show, so write rules for the values that differ. Reading is enough: nothing is written until the merchant or the agent saves, and the same template always gives the same blocks.

Each rule has `block` (change the first default block of that type, or of each type in a list) or `add` (add new blocks):

| key | with | what it does |
|---|---|---|
| `props: { <block prop>: '<old field>' }` | both | copies the field's stored value into the block's prop, with its translations; a list keeps its items that hold more than select values. For `add`, the block is added only when one of these fields holds something (text that isn't blank, a list with an item, a product list, a page) |
| `set: { <block prop>: value }` | both | fixed values for the block's props |
| `hide: true` | both | the block is hidden (a show/hide setting set to hide) |
| `remove: true` | `block` | the block goes (a setting that showed none of it); never a required block, which is hidden instead |
| `swap: '<type>'` | `block` | a block of that type takes the place (a description that was folded: `product_description` becomes your `description_fold`); `props`, `set` and `hide` then apply to it. Never on a required block |
| `when: { <old field>: value \| [values] }` | both | the rule applies only when the instance stores one of these values |
| `when: { $settings: { <theme setting>: value \| [values] } }` | both | the rule applies only when the theme's own setting (`config/settings_content.json`) is one of these values, read as `site.theme_settings` reads it: the store's value, else the setting's default. With old fields in the same `when`, all must hold |
| `items: '<list field>'` | `add` | one block per item that holds something; `props` then name item fields: `{ title: 'title', text: 'body' }` |
| `first: { <block prop>: value }` | `add` + `items` | the first item's block also gets these (`{ open: 'open' }`: the first row open, as before) |
| `after` / `before: '<type>'` | `add` | where the new blocks go: after (or before) the first block of that type, after blocks added there by earlier rules; at the end without it or when there is none |

`props`, `set` and `first` name fields of the block they go into (a swap's: the block that takes the place), and a copied field must fit its prop: the same kind of field (text and textarea mix, and either goes into a `richtext` field, read as plain text), a select's options among the prop's, a list's item fields among the prop's. `swell theme check` refuses a rule that breaks this (`schema`), so a migrated template always saves. `when` (but its `$settings`), `props` and `items` name the section's own fields, normally the retired ones. The instance's own blocks from before (if it took some) go right after the last required block. The core `product_details` declares its own:

```tsx
migrate: [
  { block: 'product_quantity', when: { show_quantity: 'hide' }, hide: true },        // a show/hide setting → a hidden block
  { block: 'product_specs', when: { show_attributes: 'hide' }, hide: true },
  { block: 'pairs_with', props: { products: 'pairs' } },                           // a field → a block's prop
  { add: 'promises', props: { points: 'points' }, after: 'product_specs' },         // a list → one block holding it
  { add: 'collapsible_row', items: 'details', props: { title: 'title', text: 'body' }, set: { open: 'closed' }, first: { open: 'open' }, after: 'product_specs' }, // one block per item
],
```

**A theme-wide setting into a block.** A theme setting that a block used to read from `site.theme_settings` becomes the block's own prop with a `$settings` condition, read when the template is (the site, the editor and the agent all read it with the store's theme settings). Food's "Chosen first when a product sells both ways" (`purchase_default`: `subscription`, the default, or `standard`) becomes the core Purchase options block's `first`:

```tsx
blocks: {
  types: [/* …, */ 'purchase_options', /* … */],
  default: [/* …, */ { type: 'purchase_options', props: { first: 'subscribe' } }, /* … */],  // new sections start on Subscribe, as the setting's default did
  required: ['add_to_cart'],
  migrate: [
    { block: 'purchase_options', when: { $settings: { purchase_default: 'standard' } }, set: { first: 'one_time' } },
  ],
},
```

An old template is read with `first: 'one_time'` when the store chose Buy once, and with the default `subscribe` otherwise; the next save stores it, and from then on the block's own setting decides, per product section. A setting the theme doesn't declare never matches, so keep it declared: remove the block's own reading of the setting, and retire the setting with `"retired": true` in `config/settings_content.json` (or leave it as it is for other sections that still read it):

```json
{ "id": "purchase_default", "label": "Chosen first when a product sells both ways", "type": "radio", "default": "subscription", "retired": true,
  "options": [{ "value": "subscription", "label": "Subscribe" }, { "value": "standard", "label": "Buy once" }] }
```

A retired theme setting keeps its `default` (still required) and the store's saved value, and `$settings` rules and `site.theme_settings` read it as before; the Theme tab no longer shows it, the AI neither sees nor changes it, nothing writes a new value for it, and the store's saved value stays in `settings.json`. It can't declare `shopper_unless` or `prices_hidden` (superseded by Store access, below). Don't delete it while a released version's old templates may still need it.

**In-editor theme updates.** A store updating from a version from before blocks gets the same migration: before merging, Wave reads the store's template and the version it installed with your new version's sections, the store's with its theme settings and the installed one with your settings' defaults. So what the merchant changed (old settings, `$settings` choices) lands in your new blocks, and a store that changed nothing ends on your new template exactly. For that, give your new template's blocks the ids the migration gives them (the block type, then `<type>_2`, …), so the store's blocks and yours line up; anything else your new template changes is taken as your change.

More shapes: two fields into one block, `{ block: 'wall_label', props: { details: 'details', dimensions: 'dimensions' } }`; one field into two blocks, two rules; a select value into another block's value, `{ block: 'quantity_box', when: { show_quantity: 'show' }, set: { show: 'always' } }`; one choice hiding several blocks, `{ block: ['product_price', 'variant_picker', 'add_to_cart'], when: { purchase: 'book only' }, hide: true }`; a folded description, `{ block: 'product_description', when: { description: 'fold' }, swap: 'description_fold' }`; a block only when a setting is filled, `{ add: 'framing_guide', props: { guide: 'guide' }, after: 'work_details' }`. Check it: run your old `templates/*.json` (from git) through the migration and compare with your new templates; the defaults should come out exactly, and a template with changed settings should keep them.

**For partners (2026-11-25).** Nothing to do for a theme that uses the core `product_details`: its product page now takes blocks, laid out as before, and its old settings carry over. A theme with its own blocks named like the new core blocks above must rename them (`core_override`; 2026-11-26 added `product_addons`). A theme block can't have a field named `section` any more. Your product section can adopt the column as shown above, with `blocks.migrate` for its old settings; until then it works as it does. 2026-11-27: the core has carousels (Carousels, below): a theme with its own section or block named `slideshow`, `product_carousel` or `slide` must rename it (`core_override`), and one whose `language.json` has an area `carousel` must name it otherwise (`store_text_core_key`).

## Carousels

Section code never runs in the shopper's browser, so your own markup can't move or answer a click: the most it can do alone is a CSS scroll-snap row. For slides, use ui-kit `Carousel`. Wave's platform script drives it, as it drives the cart drawer, the variant picker and the menus, and the core `slideshow` and `product_carousel` sections are built on it.

```tsx
import type { ReactElement } from 'react';
import type { Translate } from 'ui-kit';
import { Carousel, carouselLabels, Container, Heading } from 'ui-kit';

export const schema = {
  label: 'Lookbook',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'autoplay', type: 'select', label: 'Autoplay', help: 'Seconds between slides.', options: ['off', '5', '8'], default: 'off' },
  ],
  blocks: { types: ['look'], max: 12 },
} as const;

export default function Lookbook({ t, heading, autoplay, blocks }: { t: Translate; heading?: string; autoplay?: string; blocks: ReactElement[] }) {
  if (!blocks.length) return null;
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0' }}>
      <Container>
        {heading ? <Heading>{heading}</Heading> : null}
        <Carousel label={heading} labels={carouselLabels(t)} perView={{ phone: 1, tablet: 2, desktop: 3 }} peek autoplay={Number(autoplay) || undefined}>{blocks}</Carousel>
      </Container>
    </section>
  );
}
```

- **Slides:** each child is one slide, so pass `blocks` straight in (or your own elements, each with a `key`). A block's root fills its slide.
- **Without any script** every slide is in the page, side by side on a scroll-snap track: shoppers swipe and scroll it, keyboard users Tab to a slide's links or use the arrow keys on the focused track, and search engines and screen readers read every slide. The WAI-ARIA carousel pattern is built in: a region named by `label` (else Store text `carousel.label`), role descriptions "carousel" and "slide", each slide "2 of 8".
- **The platform script adds** the previous and next arrows, the dots (one per view) and, with `autoplay`, the pause button: real 44 px buttons, in the page from the start but hidden until it shows them, so nothing shifts, and only while the track can scroll. It keeps the current slide (the dot with `aria-current="true"`), moves a view's worth per arrow, takes ArrowLeft and ArrowRight on the focused track or its buttons, and keeps the current slide in place on a resize.
- **Props:** `perView`, slides per view: a number, or `{ phone, tablet, desktop }` (up to 560 px, up to 900 px, wider; one left out takes the smaller one's; left out entirely, your CSS decides with `--uk-carousel-per-view`, `-tablet` and `-desktop`, 1 by default). `peek`: the next slide's edge shows. `loop`: the arrows go round from the last slide to the first (autoplay always does). `autoplay`: seconds between slides, at least 3, off without it. `ratio`: each slide's shape, like `"16 / 9"`. `label` and `labels` (`carouselLabels(t)`, Store text area `carousel`).
- **Autoplay** is the merchant's choice: a setting, off by default. It never starts under reduced motion (the button then says play), pauses while the pointer is over the carousel, while the keyboard focus is inside and while the tab is hidden, and stops for good once the shopper uses an arrow, a dot or an arrow key. The pause button is always there while it can play (WCAG 2.2.2).
- **No layout shift, light pages:** give slides a fixed shape (`ratio`, `--uk-carousel-height` on an element around it, or your media's own `aspect-ratio`), so nothing moves as images load. Load only the first slide's image at once: a block reads `section.index === 0` (`<Image priority={section?.index === 0} />`); every other image stays lazy, and the script asks for the next view's images just before they show. A page without a carousel runs none of the script.
- **Restyle** with your `styles` on the classes `.uk-carousel`, `.uk-carousel-track`, `.uk-carousel-slide`, `.uk-carousel-arrow` (`--prev`, `--next`; `:disabled` at an end without `loop`), `.uk-carousel-dots`, `.uk-carousel-dot` (`[aria-current="true"]`, `[hidden]`) and `.uk-carousel-play`, and the properties `--uk-carousel-gap`, `--uk-carousel-peek`, `--uk-carousel-control` (the buttons' size, 44 px), `--uk-carousel-control-bg` and `--uk-carousel-control-color` (the arrows), `--uk-carousel-dot` and `--uk-carousel-dot-current`, `--uk-carousel-height` (a slide's least height), `--uk-carousel-ratio` and `--uk-carousel-inset`: `& .uk-carousel-arrow { --uk-carousel-control-bg: var(--uk-color-accent); --uk-carousel-control-color: var(--uk-color-on-accent) }`. The arrows lie over the track's sides (on a phone they join the row under it); the dots and the pause button sit in a row under it; `--uk-carousel-inset` is the room the arrows take over each side (0 on a phone), so keep a slide's words that far in: `paddingInline: 'max(var(--uk-gutter), var(--uk-carousel-inset))'`. Keep the buttons at least 24 px and their focus outline visible.
- **The editor's canvas** runs no platform script: it shows the static track with its arrows and dots, and selecting a slide's block in the inspector scrolls the track to it.
- **The core sections:** `slideshow` (one slide at a time: `slide` blocks with an image, a heading, text and two buttons, or a link for the whole slide; full width or the page's width; heights, a 16:5 banner, peek, loop and autoplay settings) and `product_carousel` (the store's products as cards, 2 to 5 a view). Use them in templates before writing your own; a slide's heading is an `h2` unless the merchant makes it the page's `h1` (`heading_tag`, as the default first slide of a new slideshow has it).

## Platform UI

Wave draws a few things itself, outside your sections' markup: the cart drawer, the line an add shows at once, the money loading while the cart answers, the cart's notices, the search suggestions, the add button's Added state, the bar at the top while the next page loads, the dialog around a once-per-device prompt, the cookie banner, the skip link and the grid for left and right section groups. Platform UI is the list of names in them a theme may restyle: classes, data attributes and CSS custom properties, each with the core version it arrived in and what it is, in `platform-ui.json` in this package. Names on the list never change within a core major version; anything else Wave draws may change in any release.

```json
{
  "format": 1,
  "tokens": {
    "--uk-drawer-width": 480,
    "--uk-drawer-side": "left",
    "--uk-drawer-phone": "sheet",
    "--uk-backdrop-color": "#1f1a17",
    "--uk-backdrop-opacity": 0.55,
    "--uk-progress-color": "#b3541e",
    "--uk-progress-height": 4,
    "--uk-side-width": 320
  }
}
```

- **Frames outside any section** take design tokens in `theme/config/settings.json`, beside your colors and fonts (above): `--uk-drawer-width` (280 to 720 px, 420 when left out, never wider than the window), `--uk-drawer-side` (`right` or `left`: where the cart drawer opens from), `--uk-drawer-phone` (`side`, or `sheet`: on phones up to 479 px, from the bottom with round top corners, as tall as the cart up to all but the top 48 px), `--uk-backdrop-color` and `--uk-backdrop-opacity` (0 to 1: behind the cart drawer and the cookie settings dialog), `--uk-progress-color` and `--uk-progress-height` (1 to 12 px: the page-load bar) and `--uk-side-width` (160 to 480 px: a left or right group's sidebar beside the page's own sections, from 901 px). Leave one out for Wave's look. They are yours: merchants don't see them in the Theme tab.
- **Pieces inside your sections** take your section's `styles`, like any of its own markup:
  - **Search suggestions:** Wave puts `ul.uk-suggest` right after your `input[data-site-suggest]`, so it is inside that section. Each item is `li[role=option] > a` holding `.uk-suggest-image`, `.uk-suggest-name` and `.uk-suggest-price`; the one the arrow keys are on has `[aria-selected="true"]`. The last row, `.uk-suggest-all`, says View all results (Store text `search.view_all`) and goes to the search the input's form sends. Properties: `--uk-suggest-bg`, `--uk-suggest-line` (its border), `--uk-suggest-radius`, `--uk-suggest-shadow`, `--uk-suggest-active` (the row under the pointer or the arrow keys) and `--uk-suggest-image` (40 px). `data-site-suggest="4"` shows at most 4 (1 to 6; empty: 6). Keep the list under the input: it is `position: absolute` in the input's nearest positioned box. To draw the suggestions yourself, markup and all, ship `templates/search-suggest.json` (Search suggestions, below): Wave's list then never shows.
  - **The Added state:** for 1.5 s after an add, the button that sent it has `data-site-added` and says Store text `cart.added`: `& [data-site-added] { background: var(--uk-color-success) }`. In an add button of your own, put its words in an element with `data-site-label` (`<button type="submit"><Icon name="bag" /><span data-site-label>Add to cart</span></button>`): Wave then changes only those words, for Added and for the stock states, and your icon stays. Without one, Wave changes the button's whole text.
  - **The line being added:** an add shows the new line at once as one of the cart's lines, after your cart section's last line (on the cart page, and in the drawer once it knows the cart), until the cart's own line takes its place: `.uk-cart-preview`, with `.uk-cart-preview-media`, `.uk-cart-preview-info` (`.uk-cart-preview-name`, `.uk-cart-preview-options`, `.uk-cart-preview-price`), `.uk-cart-preview-total` and `.uk-cart-preview-qty` (its quantity row, inert). Restyle it from the section that shows your lines so it looks like them and nothing moves when the answer comes: `--uk-cart-preview-image` (its photo, 72 px: your lines' photo size) and `--uk-cart-preview-line` (the line under it).
  - **Cart loading and notices:** an amount the cart is deciding (ui-kit `CartAmount`'s `[data-site-cart-amount]`) has `.uk-cart-loading` (a shimmer: `--uk-cart-loading` and its moving `--uk-cart-loading-shine`; its width is in `--uk-cart-w`); the Checkout link (`a[href="/checkout"]`) while a cart write is unanswered has `.uk-cart-wait`, `aria-busy="true"` and `aria-disabled="true"` (its clicks refused). Those are the hooks for a loading look of your own: `& [data-site-cart-amount].uk-cart-loading { … }`, `& a[aria-busy="true"] { opacity: .6 }`. Wave's notices are `.uk-notice` and `.uk-notice--error`; to draw them yourself, see "Your own markup" below.
  - **Page loads, choices and photos:** what was clicked to load the next page has `[data-site-pending]`, and `<html>` has `[data-site-navigating]`; a variant choice has `[data-site-available]`, and `.uk-choice--unavailable` when nothing is left to buy with it; an `img.uk-image` that failed to load has `[data-site-broken]`; a `[data-site-zoom]` photo has `[data-zoomed]` while zoomed and reads `--uk-zoom-x` and `--uk-zoom-y`. `--uk-header-sticky` is your sticky header's height (the element with `uk-header-sticky`), measured by Wave: add it to the top of your own sticky pieces, never set it.
- **Dialogs keep your styles:** Wave opens a once-per-device prompt (`[data-site-once]`, e.g. ui-kit `AgeGate`) in its modal `dialog.uk-once` where you rendered it, and the cookie settings dialog where the banner is, so the styles around them still apply.
- **Your own cart drawer** (`templates/cart-drawer.json`, below: Cart drawer) is made of your sections, so their styles reach everything in it, the line being added and the loading amounts included; ui-kit's `CartDrawerHead` and `CartDrawerFoot` render Wave's drawer classes (`.uk-drawer-head`, `.uk-drawer-title`, `.uk-drawer-count`, `.uk-drawer-close`, `.uk-drawer-foot`), so restyle them from those sections.
- **The cookie banner** is yours in `theme/templates/cookie-banner.json` (Cookie banner, below): ui-kit `ConsentBanner` restyled from your section (`.uk-consent*`), or a banner of your own markup that Wave drives through the `data-site-consent-*` hooks (since 1.2.0).
- **Listed for later:** Wave's own drawer frame (`.uk-drawer`, its `.uk-drawer-body` when your theme has no drawer template, `.uk-drawer-sum`, `.uk-drawer-loading`; around your own drawer's sections, `.uk-drawer--theme` and `.uk-drawer-sections`), Wave's after-add notification (`.uk-added*`, and the `--uk-added-*` properties it sets on itself), Wave's page-load bar (`.uk-progress`), Wave's skip link (`.uk-skip-link`) and the sidebar grid (`.uk-cols*`) sit outside every section, so only the tokens above reach them. The notification, the page-load bar and the skip link can be your own markup instead (below), and the sidebar grid is yours to replace: place the left and right groups in your layout (Header and Footer groups, below: `GroupSlot`).
- **Your own markup (since 1.2.0):** where your theme renders the hook, Wave drives your markup and adds none of its own; without it, Wave's, exactly as before. Each hook is in `platform-ui.json`.
  - **The Added notification:** `templates/cart-added.json` (After adding to cart, below).
  - **The Added state:** put `data-site-added-swap="off"` on an add button of your own (as in The Added state, above), or an element with `data-site-added-show` inside it, and Wave only sets `data-site-added` on the button for the 1.5 s, never changing its words: show the state with your own markup and CSS.
    ```tsx
    <button type="submit" className="add"><span data-site-label>{t('product.add_to_cart')}</span><span data-site-added-show><Icon name="check" size={16} /> {t('cart.added')}</span></button>
    ```
    ```css
    & .add [data-site-added-show] { display: none; }
    & .add[data-site-added] [data-site-added-show] { display: inline-flex; }
    & .add[data-site-added] [data-site-label] { display: none; }
    ```
  - **Notices:** an element with `data-site-notice-slot` (in a section, a group, the layout or your cart drawer) is where Wave's notices go: the script's "That didn't work" note (the open drawer's slot, else the cart section's, else the page's first outside a dialog) and an app form's one-time answer (the page's first slot, instead of Wave's line between sections). They are Wave's `.uk-notice` there, which your section's styles reach, or your own markup from ui-kit `NoticeTemplate`: one element, the words in its empty `data-site-notice-text` element, and `data-site-notice` set to the tone (`error`, `info`, `success`). Without a slot, notices go where they always went.
    ```tsx
    <div className="notes" data-site-notice-slot="" />
    <NoticeTemplate><p className="note"><Icon name="shield" size={16} /><span data-site-notice-text="" /></p></NoticeTemplate>
    ```
    ```css
    & .note { display: flex; gap: 8px; padding: 12px 14px; border-radius: var(--uk-radius-sm); background: var(--uk-color-muted-bg); }
    & .note[data-site-notice="error"] { color: var(--uk-color-sale); }
    ```
  - **The page-load bar:** an element with `data-site-progress` in your layout or a group (a header group section may use `position: fixed`). Wave sets it to `start` while the next page loads, where it would add its `.uk-progress`, and to `done` when that load is given up (the page back from the back/forward cache, or 15 s); a new page replaces it otherwise. ui-kit `<PageLoadBar />` is one (`.uk-load-bar`: a hairline at the window's top in `--uk-progress-color` and `--uk-progress-height`, else the accent at 2 px, growing from 150 ms; restyle it from the section that renders it); the core header renders it with `"load_bar": "line"` (Page-load bar: line). One of your own, from 150 ms so a page that comes at once never flashes it, with reduced motion in mind:
    ```tsx
    <div className="bar" data-site-progress="" aria-hidden="true" />
    ```
    ```css
    & .bar { position: fixed; top: 0; left: 0; z-index: 2147483646; width: 100%; height: var(--uk-progress-height, 2px); opacity: 0; transform: scaleX(0); transform-origin: 0 50%; background: var(--uk-progress-color, var(--uk-color-accent)); pointer-events: none; }
    & .bar[data-site-progress="start"] { opacity: 1; animation: grow 9s cubic-bezier(.08, .75, .2, 1) .15s both; }
    & .bar[data-site-progress="done"] { transform: scaleX(1); transition: transform .18s, opacity .3s .18s; }
    @keyframes grow { to { transform: scaleX(.94); } }
    ```
  - **The skip link:** a page whose layout or sections hold an element with `data-site-skip` gets none of Wave's. Make it the first focusable element, a link to `#main-content` (keep `id="main-content"` where your content starts), in Store text `navigation.skip`, visible on focus: `<a href="#main-content" className="skip" data-site-skip="">{t('navigation.skip')}</a>`.
- **Never restyle** the frame guard's cover (`.uk-frame-cover`), `.uk-gone` or any other name of these pieces that isn't on the list: `swell theme check` warns (`platform_ui`).
- **The editor's canvas** runs no platform script, so the drawer, suggestions, Added state, Added notification and page-load bar never show there: check them on the draft site.

## App pages

Installed apps can have storefront pages of their own: a course and its lessons at `/courses/<course>/<lesson>`, a booking page at `/book/<service>`. The app declares them and answers their content; Wave routes, caches and secures them. A theme needs no code for them: the core's `app` template (one `app_page` section: the app's title, image, text and a grid of items that link to their own pages) shows every app page the theme has no template of its own for.

- **To style every app page**, write `theme/templates/app.json` (it replaces the core's). Keep the header and footer groups as on any page.
- **To give one page type its own template**, write `theme/templates/app.<app>.<page>.json`: `<app>` is the app's installation slug, `<page>` the id it declares (`app.courses.lesson.json`). Wave uses it for that page type only. A theme that names an app this way should list it in `swell.json` `theme.apps` (bridge-spec §2.2).
- **A section shows the page** through an `app_page` field: `{ "id": "page", "type": "app_page", "label": "App page" }`, stored as `{}` in templates. It gets `AppPageData` (`import type { AppPageData } from 'ui-kit'`): `app`, `page`, `label`, `path`, `params` (the address's values), `data` (the app's own answer, any JSON the app documents) and `view` (`title`, `body` as text blocks for `RichText`, `image`, `items` `[{title, url, text, image}]`), or `null` on any other page. `site.page.kind` is `"app"`.
- **App data the page uses** works as anywhere: an `app_data` field naming the app and one of its sources.
- Everything on an app page comes from the app: never type a course name, a price or a booking slot into a template, and render nothing for what the answer leaves out. Fixed words (an empty state, a button) are Store text as usual.
- Wave writes the page's title, description, canonical link and robots rules from the app's answer, and keeps pages for signed-in shoppers out of every cache and search engine.
- **Signing in for a page.** Wave decides the routing: a signed-out shopper on an app page that needs an account is always sent to `/account/login` and comes back after signing in. The theme decides the presentation: on that sign-in page `site.sign_in` is `{ reason: 'app_page', label, return }` (`label` is the page's name from the app's declaration, checked by Wave; never text from the address), and the core `login_form` section shows "Sign in to see {label}." (Store text `login.sign_in_to_see`) above the sign-in form. A theme with its own sign-in section reads `site.sign_in` to show its own message or style; leave it out and the page works as before. Treat `site.sign_in` as absent on every other page.

## Files at the root of the storefront

A file in `theme/public/` is served at the root of the storefront: `theme/public/agents.md` answers `/agents.md`, for services that look for a file at a fixed address (`/agents.md`, `/ads.txt`, a verification file).

- **Names:** letters, digits, `-`, `_` and `.`, ending in `.md`, `.txt`, `.json` or `.xml`, with no folders. At most 64 KB each. HTML and scripts can't be served.
- **`.xml`:** served as plain text, for services that read the file (a verification file, a feed). It can't have a DOCTYPE, a processing instruction other than `<?xml ?>` (no `<?xml-stylesheet?>`), a script element, or an XHTML, SVG, XSL, MathML, XLink or XInclude namespace: `swell theme check` refuses the file (`root_file`), and Wave never serves it.
- **Taken names:** `robots.txt`, `llms.txt`, `llms.json`, `sitemap*.xml` and the Markdown copies of Wave's own pages (`products.md`, `cart.md`, `index.md` and so on).
- **Public:** anyone can read the file, on a private store too. It is part of the theme, so it goes live when the merchant publishes, and the merchant can change it by asking the agent.
- **From an app:** an app serves files with `storefront.files` in its swell.json. The theme's file of the same name is used first.
- **`/.well-known/`** files come from an app's own `.well-known/` folder, never a theme.

## App forms

Installed apps can declare storefront forms (`storefront.actions`: a price match request, a quote, a sign-up). The core's `app_form` section shows any of them, so a theme needs no form of its own for an app.

- **The field type** is `app_action`: `{ "id": "form", "type": "app_action", "label": "Form" }`. A template stores `{ "app": "<app slug>", "action": "<action id>" }`; the merchant picks one of the installed apps' forms in the inspector.
- **The section gets** `AppActionData` (`import type { AppActionData, AppActionField } from 'ui-kit'`): `status`, `app`, `action`, `name`, `label`, `description?`, `requires`, `effects`, and `fields` (`id`, `type`, `label`, `required`, `max`, `options?`). Render the fields in their order inside `<AppAction app action>` and show each refused field's reason; a form whose app is gone renders nothing.
- **Never write your own `app_form`** (the core has it; theme check refuses it as `core_override`). To give an app's form a different layout, write a section of your own with an `app_action` field, or with `AppAction` and fixed field names when the theme is made for that app.
- Field labels come from the app: never type a field's label or a form's words into a template beyond the section's own heading, text and button words.

## SEO

- Wave writes every page's `<title>`, meta description, canonical link, Open Graph and Twitter tags, robots rules and JSON-LD (Product with its offer, breadcrumbs, the store and its search, blog posts); a theme adds none of them.
- Wave also serves the store's sitemap (`/sitemap.xml`, named in `robots.txt`): home, content pages, products, categories, blog posts and app pages the theme has templates for, in every store language. A theme adds nothing for it; a template the theme doesn't declare isn't listed.
- What the theme controls: one `h1` per page (the hero's or the page's title), then headings in order; real `alt` text on images (`""` only for decoration); link and button words that say where they go ("Read our story", never "Read more" or "Click here", which search tools flag).
- A template's `"page"` object may carry `seo_title` and `seo_description` (the merchant's, set in the editor); leave them out of defaults. Without them the home page's description is its first section's words, so give the hero a real subheading.
- For AI assistants (answer engines), Wave also serves `/llms.txt` and `/llms.json` (the store, its business details and its main pages), a Markdown copy of every indexable page (`/<path>.md`, `/index.md` for home), and more JSON-LD: the business (a LocalBusiness when the contact details section holds an address, with its hours), each content page's dates, a FAQPage from the page's questions, and a Service on Service pages. What the theme controls: questions as `<details><summary>` (the core `faq` section, `collapsible_row`) or as headings, each ending in "?", followed by their answer's paragraphs; an address and opening hours only in the core `contact_details` section's `address` and `hours` (or a section of yours with the same field ids), one line each (`Mon–Fri 9am–5pm`).

## Service pages (since 1.5.0)

- `page.service` (Service page) is for a business that sells services (a spa's facials, a studio's classes): one page per service, its text in the page's own content, written answer-first. Wave reads a page on it as a schema.org Service: the page's title is its name, its first paragraph its description, its first image its image, and a "Price: $120" or "From $95" line its price.
- A theme may ship its own `templates/page.service.json` to restyle it (keep `page_content` with `"page": "current"` first, so the page's title stays its `h1`); `service_booking` takes `heading`, `text`, `button_label`, `button_href` and `phone` (`show` or `hide`), and `{service}` in its words is the page's title.

## Header and Footer groups

- The theme has exactly one header group and one footer group (the core's, or `theme/groups/header.json` and `footer.json` with `"type": "header"` / `"footer"`). Every page shows them.
- A template never inlines the header or footer section, and a `"groups"` list must keep both. To leave a group off one page, list its id in the template's `"hidden_groups"`.
- A template section `id` must not equal a group's section id (`header`, `footer`, `announcement`): the clash silently drops the group's section from that page.
- **The core header's settings**, to try before writing a header of your own (set them in your `groups/header.json`): `layout` `left` (the default: the logo, then the menu), `centered` (the logo in the middle of its row, the menu on a row of its own under it) or `split` (since 1.2.0: the logo on the left, the menu in the middle of the row and search, account and cart on the right from 901 px; below that the menu's button beside the logo); `over_hero` (`yes`: on the home page, over a full-width hero, with no background); `localization` (`show`: the language and currency switcher here too); `cart_link` (since 1.2.0: `page`, the default, or `drawer`: the cart icon opens the cart drawer, below); `load_bar` (since 1.2.0: `standard`, Wave's page-load bar, or `line`, the header's own `PageLoadBar`: Platform UI, below); and its colors.
- Extra groups (`top`, `bottom`, `left`, `right`) are allowed. Wave lays out a page's `left` and `right` groups beside its own sections in its grid (`.uk-cols`, `--uk-side-width`), under them on a phone.
- **Your own sidebar layout.** A theme layout (`theme/layout.tsx`) may place the left or right group itself: render ui-kit's `<GroupSlot place="left" />` (or `"right"`) exactly once where it goes, only when `site.groups.left` (or `.right`, the group's id) says the page shows one. Wave puts that group's sections in the slot (`div[data-site-group="left"]`) and lays out no grid for it; a group you don't place stays in Wave's grid. Your layout wraps the whole page (`children` holds the header and footer groups too), so the slot sits beside the page, as a rail. A layout has no `styles`: use inline styles, the tokens and ui-kit's classes (`uk-hide-sm` hides under 900 px):
  ```tsx
  import type { ReactNode } from 'react';
  import type { SiteInfo } from 'ui-kit';
  import { GroupSlot } from 'ui-kit';

  // a rail beside the page from 901 px, its sections sticking while the page scrolls; on a phone the header's menu
  export default function Layout({ site, children }: { site: SiteInfo; children: ReactNode }) {
    if (!site.groups?.left) return <>{children}</>;
    return (
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <aside className="uk-hide-sm" style={{ flex: '0 0 var(--uk-side-width, 248px)', borderInlineEnd: '1px solid var(--uk-color-line)' }}>
          <div style={{ position: 'sticky', top: 0, maxHeight: '100vh', overflowY: 'auto' }}><GroupSlot place="left" /></div>
        </aside>
        <div style={{ flex: '1 1 0', minWidth: 0 }}>{children}</div>
      </div>
    );
  }
  ```
  The group's own sections style themselves with their `styles`, as anywhere. The editor's canvas still shows Wave's grid for it; check the draft site.
- **The language and currency switcher is required.** A section of the header or footer group renders ui-kit's `<LocalizationMenu site={site} labels={{ language: t('footer.language'), currency: t('footer.currency'), label: t('footer.localization') }} />` (props `align="end"` for a panel that opens toward the left, `up` for one that opens upward, as in a footer). It shows only when the store has two or more languages or currencies, so a one-language, one-currency store sees nothing. Place and style it, but never build your own language or currency picker: which languages and currencies, the links to the page in each language and the currency form stay in ui-kit. The core footer has it, and the core header shows it when its "Language and currency switcher" setting is on. `swell theme check` refuses a theme whose header and footer groups show none (`localization_switcher`).
- **Languages:** section text fields are translated per language by Wave (Translate screen); a text field that must be the same in every language (a price, an email, a code) sets `localized: false`. Never compare a text prop in code (use a select's value or a link): translated text differs per language. Links in sections stay unprefixed (`/products/x`); Wave puts them under the shopper's language (`/es/products/x`).

## Store text

- Every fixed word a shopper sees (button labels, empty states, errors) is Store text, read with `t('area.key')`, never a string in code.
- A key whose text names values is read with them: `t('search.results', { count: list.total, query })`. `t` fills only what it is given, so without them shoppers see `{count}`.
- `theme/config/language.json` holds only the theme's NEW keys: a new area with a `$label`, or new keys in a core area, each optionally with a note in `$notes`. Never a core key, never `$locale`, `$src` or `$auto`. Names are `[a-z][a-z0-9_]{0,31}`; a value is a string or a plural `{zero, one, two, few, many, other}`.

## Cookie banner

- Wave adds the store's cookie banner itself (ui-kit `ConsentBanner`) to every page while the storefront's "Cookie banner" setting is on: the merchant's choice, never the theme's. It takes its words from Store text area `consent` and controls which app scripts and tracking run. Without a banner of your theme's own, Wave's shows, styled by your design tokens (colors, fonts, corner radii, and the backdrop tokens behind its settings dialog: Platform UI, above).
- **Your banner goes in `theme/templates/cookie-banner.json`.** That template has no address of its own and shows no section groups: Wave shows it over every page, where its own banner would go, only while the setting is on. It holds one section, which either renders ui-kit `ConsentBanner` once (the easy way) or draws the banner in your own markup with Wave's hooks (any layout you like). What it asks, the cookie, the consent rules, when it shows, focus and Escape stay Wave's either way.
- **The easy way: `ConsentBanner`.** The core `cookie_banner` section is the simplest (settings `layout`: `bar`, edge to edge; `box`, a card in the middle; `corner`, a card in the corner where lines start; and `position`: `bottom` or `top`):
  ```json
  { "title": "Cookie banner", "sections": [{ "id": "cookie-banner", "type": "cookie_banner", "props": { "layout": "corner", "position": "bottom" } }] }
  ```
  Or write a section that renders `<ConsentBanner layout="corner" position="bottom" labels={consentLabels(t)} site={site} />` and restyle it with the section's `styles` on the Platform UI names (`.uk-consent`, `.uk-consent--bar`, `--box`, `--corner`, `--top`, `.uk-consent-bar`, `.uk-consent-copy`, `.uk-consent-title`, `.uk-consent-text`, `.uk-consent-actions`, `.uk-consent-dialog` and its parts, and the buttons by `[data-consent]`: `all`, `none`, `edit`, `save`, `close`): `& .uk-consent-bar { border-radius: 0; background: var(--uk-color-accent-soft) }`. The banner's position comes from its layout; never set `position: fixed` yourself. With a layout, the settings dialog comes right after the banner's region in your section, so your styles reach it too and hiding the region never hides it.
- **Your own markup (since 1.2.0).** Draw the banner and its settings yourself and mark their parts; the platform script drives them exactly as it drives `ConsentBanner`'s (shows the region to a shopper who hasn't answered, opens and closes the settings, sets the switches to the current choice, keeps the answer, syncs it and decides what runs). Write each hook with `=""` (a bare one renders as `"true"`, which Wave refuses):
  | Hook | On | What it does |
  |---|---|---|
  | `data-site-consent-banner=""` | the first layer: one element with `hidden` and a name (`aria-label`, or `aria-labelledby` its heading); optional `data-site-consent-saved={words}` | shown to a shopper who hasn't answered, hidden after an answer; never modal |
  | `data-site-consent-accept=""`, `data-site-consent-reject=""` | `<button type="button">` each, once in the region | Accept all, Reject all |
  | `data-site-consent-customize=""` | a `<button type="button">` in the region | opens the settings |
  | `data-site-consent-prefs=""` | a `<dialog>` after the region (never inside it, never `open`), with a name | the settings: opened modally where you rendered it, focus inside, Escape closes it |
  | `data-site-consent-category="analytics"` | an `<input type="checkbox">` in the settings, never `checked`: `analytics`, `marketing` and `preferences` once each (`sale_of_data` may be added) | the category's switch, set to the current choice when the settings open |
  | `data-site-consent-save=""`, `data-site-consent-close=""` | `<button type="button">` each, in the settings | Save choices; close (Escape too). Accept all and Reject all may sit in the settings too, both or neither |
  A full section (the words from Store text, each blank one the platform's English):
  ```tsx
  import type { SiteInfo, Translate } from 'ui-kit';
  import { CONSENT_WORDS, consentLabels } from 'ui-kit';

  export const schema = { label: 'Cookie note', fields: [] } as const;

  export const styles = `
  & .note { position: fixed; bottom: 16px; left: 16px; z-index: 2147483500; width: min(420px, calc(100% - 32px)); padding: 20px; border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: var(--uk-shadow-raised); }
  & .note-title, & .prefs-title { margin: 0 0 8px; font-family: var(--uk-font-heading); font-size: var(--uk-text-lg); }
  & .note-text, & .prefs-text { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
  & .note-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
  & .note-more { margin-top: 8px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; min-height: 44px; }
  & .prefs { width: min(520px, calc(100% - 32px)); padding: 24px; border: 0; border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); color: var(--uk-color-ink); }
  & .prefs-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--uk-color-line); }
  & .prefs-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
  & .prefs-save { grid-column: 1 / -1; }
  @media (max-width: 599px) { & .note { right: 0; bottom: 0; left: 0; width: 100%; border-radius: var(--uk-radius-lg) var(--uk-radius-lg) 0 0; } }
  `;

  type Props = { site?: SiteInfo; t: Translate };
  const SWITCHES = ['analytics', 'marketing', 'preferences'] as const;

  export default function CookieNote({ site, t }: Props) {
    const own = consentLabels(t);
    const w = (k: keyof typeof CONSENT_WORDS) => own[k] || CONSENT_WORDS[k];
    const privacy = site?.store?.policies?.find((p) => p.id === 'privacy');
    return (
      <>
        <section className="note" data-site-consent-banner="" aria-labelledby="note-title" data-site-consent-saved={w('saved')} hidden>
          <h2 className="note-title" id="note-title">{w('title')}</h2>
          <p className="note-text">{w('text')}{privacy?.url ? <> <a href={privacy.url}>{w('privacy_link')}</a></> : null}</p>
          <div className="note-choices">
            <button type="button" className="uk-button uk-button--primary" data-site-consent-accept="">{w('accept')}</button>
            <button type="button" className="uk-button uk-button--primary" data-site-consent-reject="">{w('reject')}</button>
          </div>
          <button type="button" className="note-more" data-site-consent-customize="">{w('customize')}</button>
        </section>
        <dialog className="prefs" data-site-consent-prefs="" aria-labelledby="prefs-title">
          <h2 className="prefs-title" id="prefs-title">{w('customize_title')}</h2>
          <p className="prefs-text">{w('customize_text')}</p>
          <div className="prefs-row"><span>{w('essential')}</span><span>{w('always_on')}</span></div>
          {SWITCHES.map((k) => (
            <div key={k} className="prefs-row">
              <label htmlFor={`prefs-${k}`}>{w(k)}</label>
              <input type="checkbox" role="switch" id={`prefs-${k}`} data-site-consent-category={k} />
            </div>
          ))}
          <div className="prefs-actions">
            <button type="button" className="uk-button uk-button--primary prefs-save" data-site-consent-save="">{w('save')}</button>
            <button type="button" className="uk-button uk-button--secondary" data-site-consent-accept="">{w('accept')}</button>
            <button type="button" className="uk-button uk-button--secondary" data-site-consent-reject="">{w('reject')}</button>
          </div>
          <button type="button" className="note-more" data-site-consent-close="">{w('close')}</button>
        </dialog>
      </>
    );
  }
  ```
  With `{ "title": "Cookie banner", "sections": [{ "id": "cookie-note", "type": "cookie_note", "props": {} }] }` as the template.
- **The rules Wave checks for your own markup** (the law's, Swell's theme review checklist §14; Wave shows its own banner instead of yours whenever one breaks, and its gate refuses the write):
  - Accept all and Reject all are both in the region, once each, the same element (`<button>`) with the same classes, inline style and markup inside, side by side or one above the other in alike wrappers (`<li class="x">` around each is fine; a wrapper around one alone is not), and in view: never inside `hidden`, `aria-hidden`, `inert`, a closed `<details>` or an inline style that hides it.
  - Customize is in the region, and the settings offer analytics, marketing and preferences, unticked, with Save choices and a close button.
  - Never a wall: nothing `inert`, no `role="dialog"` or `aria-modal` on the first layer, and in `styles` no fixed element over the whole window (`inset: 0`, or 100% of both its width and height), no `box-shadow` or `outline` the window's size.
  - Your `styles` restyle Accept all and Reject all only together, by the class they share: never by their hooks (`[data-site-consent-reject]`), never by position (`:first-child`, `:last-child`, `:nth-child()` …), a sibling (`+`, `~`), an id or an attribute only one has; never `display: none`, `visibility: hidden` or `opacity: 0` on them; never `!important` on `display` in the banner's styles (Wave keeps the hidden region and the closed settings hidden with its own rule). `position: fixed` is fine for the banner itself.
  - The hooks belong to that template's section only: anywhere else the strict HTML check refuses them, and `swell theme check` refuses a page template or group that shows the section.
- **What stays Wave's:** whether the banner shows (the setting and the shopper's region), what it asks, the cookie and the consent rules, focus and Escape. Accept all and Reject all must look the same and sit side by side or one above the other: never hide, shrink, fade or move one apart from the other. The banner must never block the page (no backdrop, no scroll lock, nothing over the page but the banner itself). Swell's theme review checks this (the cookie banner checklist).
- `swell theme check` refuses a `cookie-banner.json` whose section neither renders `ConsentBanner` nor draws a banner of its own with every hook (it names the missing ones), renders both, shows more than one section, or names section groups, and a page template or group that shows a section rendering `ConsentBanner` or using the hooks (rule `template`). Wave shows its own banner instead of yours whenever yours doesn't render exactly one `ConsentBanner` or one banner of your own markup that passes the rules above.
- theme-core ships no `cookie-banner.json`, so a theme without one gets Wave's banner, as before. Never build a cookie, consent or privacy banner of your own in any other section, template or the layout: a second one would ask twice and control nothing. (A layout that renders `<ConsentBanner labels={...} site={site} />` still works, and Wave then adds no second one; the template is the way to restyle it or draw your own.)
- Keep ui-kit's `<ConsentSettingsLink label={t('consent.settings_link')} />` in a footer (the core footer has it): it shows only while the banner is on, and opens the settings. Restyle it from that section as `.uk-consent-link`; its `data-site-consent-open` is reserved for it. A menu link to `#cookie-settings` opens them too.
- `<html data-consent="a1 m0 p1 s0">` says what the shopper allows (analytics, marketing, preferences, sale of data). CSS can hide a feature that needs a category until it's allowed, e.g. `html[data-consent~="p0"] .recently-viewed { display: none }`.

## Store access

A storefront can be private. The merchant picks who can see it in Wave's Storefront settings, per storefront: **Everyone** (the default), **Prices for approved customers only**, or **Whole store for approved customers only**, and which customer groups count as approved. Any page can also have its own audience (**Everyone**, **Signed-in customers** or **Approved customers**), so a private store can open an application page and a public one can keep a members' page for its customers. It applies to the live storefront as soon as it's saved. It's the storefront's setting, never the theme's: Wave enforces it before the theme renders, on every route (pages, the cart drawer, search suggestions, JSON-LD, the sitemap, app data, every language). Admins in the editor and on the preview host see everything.

- **Never build a gate of your own.** No sign-in wall, members-only layout, `inGroups` check that hides the page, or theme setting that restricts who sees the store or its prices. Themes style the wall; they don't decide who sees it.
- **The wall is a template.** A shopper the store isn't open to gets `theme/templates/store-access.json` in place of the page they asked for: the core's has one `store_access` section (the store's logo or name, why, Sign in / Create an account / Apply for an account or Sign out, its phone and email, its policies). Write your own `store-access.json`, or your own section for it, to style it; a theme without one gets the core's (Wave keeps a copy). It shows without the header and footer groups (their menus, search and cart would show the store), with your layout around it. It is never a page of the editor's page list and has no address of its own.
- **What the wall's section reads:** its own `apply_href` setting (since 1.6.0; the core section's **Apply link**: the page where customers apply, which the merchant opens to everyone), `site.store_access` (`{ mode: 'prices' | 'store', approved: false, apply: '/pages/apply' | null }`; `apply` is the store's legacy application page, read only while the section's link is empty, and goes in the next major release), `site.shopper` (`signed_in`, `group`) and `site.page` (the address asked for: send Sign in to `/account/login?return=` + that path). Its words are Store text area `store_access` (`title`, `text`, `pending_title`, `pending_text`, `prices_title`, `prices_text`, `sign_in`, `create_account`, `apply`, `sign_out`, `questions`).
- **Always open:** the sign-in pages (`site.page.kind` `login`) and the policies, whatever the merchant chooses; then every page the merchant opens to everyone. With prices for approved customers only, every page shows and only the cart (page and drawer) is walled.
- **Pages with their own audience:** a guest who opens a page for signed-in or approved customers is sent to sign in; a signed-in customer who isn't approved gets the wall (its pending words), on any storefront. Those pages are never cached. Nothing to do in the theme.
- **Prices.** For a shopper prices are hidden from, Wave takes every price out of the page's data: `price`, `compare_at`, variants', options' and plans' prices are `null`, and each product carries `prices_hidden` (`{ label, href }`: "Sign in to see prices" linking to sign in and back, or "Prices show once your account is approved" linking to the apply page). `site.prices_hidden` is `true`. ui-kit's `ProductForm`, `ProductCard`, `ProductPrice` and the product info parts, `QuickAdd`, `SellList` and `Hotspot` show that line in place of prices and add to cart on their own; `pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending') })` gives your own sections the same (Store text `product.sign_in_prices`, `product.prices_pending`). A section with a price of its own must render nothing for a `null` price.
- **Never cached.** While Store access isn't Everyone every page is the shopper's own: rendered for them, never kept or shared, sent private and no-store. Nothing to do in the theme.
- **Ordering stays with apps.** Who can place an order is the apps' decision (Wholesale Desk's checkout guard), not the theme's and not Store access's.
- **A platform limit:** Swell's storefront API (`/api/products` with the public key) still returns retail prices to anyone, so hiding retail prices from guests is on the storefront's pages only. Group prices are filtered per shopper by Swell.
- **Replaced:** the theme-setting gate of 2026-11-14 (`shopper_unless` and `prices_hidden` in `settings_content.json`, a `theme/layout.tsx` that keeps shoppers out). Wave still honors them for a theme that declares them, but no new theme should: use Store access.

## Purchase order numbers

ui-kit `PoNumber` (`<PoNumber cart={cart} noticeId={noticeId} labels={{ po, save, hint }} />`) is a one-line box and Save that posts to `/cart/po`: up to 60 letters, digits, spaces and `-_/#.`, an empty value clears it, kept as the cart's `metadata.po_number` (`cart.po_number`), with the notices `po_saved` and `po_invalid`. The core's sections don't render it: add it in a cart section of your own, or an app block posts the same form. It renders nothing without `labels.po`. Take `labels` from your Store text, and show its notices in your section's `<Notice id={noticeId} notice={cart.notice}>`: add `po_saved` and `po_invalid` to its `messages`, with Store text keys of your own (the core has none), as `cart_summary` does for `note_saved`. Without them, saving shows no message.

## After adding to cart

What an add to cart does is a choice your theme can offer merchants in the Theme tab: open the cart drawer (Wave's default), go to the cart page, or show a small notification. Declare a select (or radio) in `config/settings_content.json` marked `"controls": "cart_after_add"`, its option values among `drawer`, `page` and `notification` (any of them, in your own labels):

```json
{
  "id": "cart_after_add", "label": "After adding to cart", "type": "select", "default": "drawer", "controls": "cart_after_add",
  "options": [
    { "value": "drawer", "label": "Open the cart drawer" },
    { "value": "page", "label": "Go to the cart page" },
    { "value": "notification", "label": "Show a notification" }
  ]
}
```

- Wave reads the mark, never the setting's id. One setting may carry it; a retired one can't. Without it, or at `drawer`, every page is as before.
- `page`: add forms post as they do without JavaScript and land on the cart page. An add on the cart page still updates it in place.
- `notification`: Wave draws a small panel at once with the line being added (the photo, name, options and price from ui-kit's add forms), View cart with the count, Checkout and a close button. It stays until the shopper closes it, and says so when an add fails. Its words are Store text `cart.added_title` and `cart.view_cart` (`{count}` is filled in) and `cart.checkout`; its look follows your design tokens. To draw it yourself, ship `templates/cart-added.json` (below); never build one any other way.

### Your own Added notification (`templates/cart-added.json`, since 1.2.0)

An overlay template like `cart-drawer.json`: no address, no section groups (no `groups` or `hidden_groups`), whatever `editor.json` declares, its section styles counted with your groups' (at most 32 KB together). While your cart setting says `notification`, every page with an add form carries its sections hidden; after an add, Wave fills its slots at once from the add form and shows it in place of its own panel. theme-core ships none, so a theme without the file gets Wave's panel, exactly as before.

```json
{ "title": "Added to cart notification", "sections": [{ "id": "cart-added", "type": "cart_added", "props": { "position": "top" } }] }
```

- **The core section `cart_added`:** a card under the sticky header at the top right (`position: top`) or at the bottom right (`bottom`; on a phone a sheet at the bottom): a check and the title, the line added (photo, name, options, price), an optional line under it (`note`, e.g. a shipping offer), View cart with the count, Checkout and Continue shopping (`continue`: `show` or `hide`; `photo` likewise), in its own colors (`background_colour`, `text_colour`). On an error it keeps the title (in the sale color) and the line, and hides the rest.
- **Your own section:** its sections render with `site.page.added` true (page kind `cart`; render nothing without it, as the core's does). Wave puts them in a layer the size of the window that lets clicks through to the page; place your panel in it with `position: absolute` (`top: calc(var(--uk-header-sticky) + 12px); right: 16px`, or anywhere). Wave keeps when it shows, the dialog (it is named by your title and takes the focus), Escape, a click outside, the focus back, the busy Checkout and the error case. The hooks, through ui-kit's parts or by hand:
  - `<CartAddedTitle label={t('cart.added_title')} />` (`data-site-added-title`): Wave puts the words there, "Added to your cart" or what went wrong. Required.
  - `<CartAddedClose label={t('common.close')} />` (`data-site-added-close`): a cross; any element with the hook closes it (`<button type="button" data-site-added-close="">{t('cart.continue')}</button>`). Required: it never closes by itself.
  - `<CartAddedSlot name="image|name|options|price" />` (`data-site-added-slot`): filled at once from the add form (image: an `<img>` of the line's photo inside it), each hidden when the add has none. When an app block adds several lines at once, the slots show its first line, and `options` (`name` when there's no `options` slot) also gets "+N more" (Store text `cart.added_more`) on its own line (after a `<br>`), so keep it where a second line fits.
  - `<CartAddedCount label={t('cart.view_cart')} />`: the words with the cart's count (`data-site-added-slot="count"`) in place of `{count}`, e.g. in `<a href="/cart" className="uk-button uk-button--secondary">`.
  - A Checkout link (`<a href="/checkout">`, which Wave marks busy until the cart answers, as in the drawer).
  - On an error Wave sets `data-site-added-error` on each of its sections: `&[data-site-added-error] .actions { display: none; }`.
- `swell theme check` and Wave's gates refuse a `cart-added.json` whose visible sections render no title or no close button, name a slot Wave doesn't fill, or hold a cart field (it renders with each page, where the shopper's cart isn't read: its slots show the line added).

## Cart drawer

The cart drawer opens after an add (while your cart setting, if you offer one, says so) and from a cart icon that opens it. Without a template of yours it shows your cart page's cart sections, made compact by Wave. With `theme/templates/cart-drawer.json` it shows that template's sections as they are: you choose what is in it, in what order and how it looks. Wave keeps the dialog, Escape, the backdrop and its close, focus, the cart's instant updates and their loading look, the announcements, the fetching and Store access.

- **The template** is an overlay template, as `cookie-banner.json` is: no address, no section groups (no `groups` or `hidden_groups`), whatever `editor.json` declares, and its section styles ride on the pages it shows over, counted with your groups'. It needs at least one section with a cart field (core `cart_items`, the lines); its page kind is the cart's, so cart fields, cart products and cart cross-sells work in it, and sections that fit the cart are the ones the editor's Add section offers. The core ships none, so only a theme that ships the file has one (merchants can make one in the editor: Customize cart drawer). Once it exists, changes to the cart page no longer reach the drawer.
- **Its sections render with `site.page.drawer` true** (page kind `cart`): lay them out for a 420 px panel there. The core's do: `cart_items` without its page heading and with small quantity controls (`CartQuantity size="sm"`), `cart_summary` as the drawer's foot (totals, apps' blocks above Checkout, the coupon and the order note folded away; its cross-sells and upsell blocks stay on the cart page), `product_carousel` two per view with a small heading. In the drawer, `--uk-gutter` is the drawer's gutter, the section spacing tokens and heading sizes are smaller, and nothing else of Wave's applies to your sections.
- **ui-kit parts** carry what Wave reads:
  - `CartDrawerHead` (core section `cart_drawer_head`: a title, the item count, a line under the title and the close button): `<CartDrawerHead labels={{ title: t('cart.title'), close: t('common.close') }}>{children under the title}</CartDrawerHead>`. Its section stays at the drawer's top while the rest scrolls, and its notice slot (`.uk-drawer-notice`) is where Wave says a change didn't work.
  - `CartDrawerClose`: a close button anywhere in the drawer. Without one, Wave shows its own at the drawer's top corner.
  - `CartDrawerFoot`: the foot, in a section of its own (that section stays at the drawer's bottom): the totals (`CartTotals`) and the Checkout link to `cart.checkout_url`, which Wave marks busy while a change is unanswered.
  - Lines built from `CartQuantity` and amounts from `CartAmount`, as on the cart page, so an add shows at once and the answer moves nothing.
- **The cart icon:** `<CartLink label={t('cart.title')} opens="drawer" />` (core header: `cart_link: drawer`) opens the drawer instead of the cart page while an add opens the drawer; otherwise, and without scripts, it is the link to `/cart`.
- **Its styles** ride on every page with a cart form or such a cart icon, counted with your section groups' (at most 32 KB together): `swell theme check` and Wave's gates refuse more.
- **Hooks** (Platform UI): `data-site-drawer-head`, `-title`, `-close`, `-foot`, `-notice` and `-open`. Render them through the ui-kit parts above rather than by hand.
- **In the editor** its card (Shopper group) shows the drawer open over a dimmed page with the sample cart; "Preview on the store" opens the draft site with the drawer open (`#cart`).

## Search suggestions

As shoppers type in a search box (an `input` with `data-site-suggest`, as in the core header and `search_results`), Wave shows suggestions under it. Without a template of yours they are Wave's list (Platform UI, above). With `theme/templates/search-suggest.json` they are that template's sections, rendered for what the shopper typed: you choose what shows (products, categories, View all results, a "no results" line), its markup and its look. Wave keeps the combobox: when to ask (250 ms after typing, 2 to 64 characters), the request, its caching, ARIA, the arrow keys, Enter, Escape and closing on a click elsewhere, and Store access.

```json
{
  "title": "Search suggestions",
  "sections": [{ "id": "suggestions", "type": "search_suggest", "props": { "products": { "from": "search", "limit": 5 }, "categories": { "from": "top", "limit": 24 }, "category_count": "3", "prices": "show", "width": "wide" } }]
}
```

- **The template** is an overlay template, as `cart-drawer.json` is: no address, no section groups (no `groups` or `hidden_groups`), whatever `editor.json` declares, and its section styles ride on every page with a search box, counted with your groups' (at most 32 KB together). Its page kind is the search's, so a `product_list` field `{ "from": "search" }` is the shopper's search (its `query` is what they typed) and a page's other data fields work as on the search page. Its sections render with no layout. theme-core ships the section but no `search-suggest.json` (Tide does).
- **The core `search_suggest` section:** the store's top categories whose names hold the words, as chips (`category_count`: 0, 2, 3 or 4); product rows with the photo, the name with the words in bold, the product's category and its price (`prices`: `show`, `hide`; hidden prices never show); View all results with the count, to `/search?q=`; "No results for “…”" and a hint when nothing matches (Store text `search.suggest_empty`, `search.suggest_hint`, with `search.suggest_products`, `search.suggest_categories` and `search.view_all`); nothing without words. `width`: `wide` (at least 460 px where the window allows, lined up with the search box's end, as a header's box on the right needs) or `box` (as wide as the box).
- **A section of your own:** mark each suggestion, a link or an element holding one, with `data-site-suggest-option=""`, View all results too. Wave makes them the combobox's options in page order (`role="option"`, an id, `aria-selected="true"` on the one the arrow keys are on: style that state, it is the keyboard focus), Enter follows the option's link (or the first link in it) on this store only, and nothing in the panel is a tab stop. Group options with `role="group"` and an `aria-label`. Render `null` when the list has no query, and words when it has no products (the panel then shows without options). The template needs at least one option (theme check, rule `template`).
  ```tsx
  import type { ProductList, Translate } from 'ui-kit';
  import { Image, Price } from 'ui-kit';

  export const schema = { label: 'Quick results', fields: [{ id: 'products', type: 'product_list', label: 'Products', max: 8, default: { from: 'search', limit: 4 } }] } as const;
  export const styles = `& .qr { margin-top: 6px; padding: 8px; border-radius: var(--uk-radius-md); background: var(--uk-color-surface); box-shadow: var(--uk-shadow-raised); }
  & .qr a { display: flex; gap: 12px; align-items: center; padding: 8px; border-radius: var(--uk-radius-sm); color: inherit; text-decoration: none; }
  & .qr [aria-selected="true"], & .qr a:hover { background: var(--uk-color-muted-bg); }
  & .qr .uk-image { width: 48px; height: 48px; border-radius: var(--uk-radius-sm); }`;

  export default function QuickResults({ t, products }: { t: Translate; products?: ProductList | null }) {
    if (!products?.query) return null;
    return (
      <div className="qr">
        {products.items.map((p) => <a key={p.id} href={p.url} data-site-suggest-option="">{p.image ? <Image image={p.image} alt="" sizes="48px" /> : null}{p.name} <Price price={p.price} compare={p.compare_at} /></a>)}
        {products.items.length ? <a href={`/search?q=${encodeURIComponent(products.query)}`} data-site-suggest-option="">{t('search.view_all')}</a> : <p>{t('search.suggest_empty', { query: products.query })}</p>}
      </div>
    );
  }
  ```
- **Where it shows:** Wave's panel, `div.uk-suggest-panel`, right after the input, holds your sections: `position: absolute` under the input's nearest positioned box, as wide as it, and nothing else of Wave's look. Lay out your panel's background, border, shadow and width in your section (`width: max(100%, 460px)` with a negative start margin keeps it lined up with the box's end, as the core section does), and move the panel itself from the input's section's styles if you need to (`& .uk-suggest-panel { … }`).
- **Kit rules:** a page keeps only the ui-kit rules its own markup uses (and the platform's); with your suggestions it also keeps `Image`'s, `Price`'s and `Icon`'s. Build everything else in the panel from your section's own classes and styles.
- **Caching and privacy:** Wave asks `/search?q=` (under the page's language) with `X-Site-Request: fragment` and `X-Site-Suggest: 1`, and caches the answer as it does the search page (by the words and the shopper's currency and prices); Store access walls it as the search. Nothing to do in the theme.
- **The editor** has no card for it yet: check it on the draft site.

## Password page

A merchant can protect a storefront with a password in Swell (Storefronts › the storefront › Password, with a message for the page). While it's on, Swell keeps every visitor who hasn't entered it on one page, `/password`, and Wave renders that page from the theme. It's the store's setting, never the theme's: the theme only styles the page.

- **The template:** `theme/templates/password.json`. The core ships none, so a theme has a password page only when it ships this file (and names `password` in `theme/config/editor.json` `templates` when it declares its templates). Without it shoppers get Wave's plain page (the core `password_form` section alone, in your theme's colors and fonts).
- **No header or footer:** a visitor kept out can open nothing else on the store (no other page, image or file on its own address; images on the store's CDN are fine), so menus, search and the cart would only lead back here. Hide both groups on the template, and put no links to the store on it:
  ```json
  {
    "title": "Password",
    "hidden_groups": ["header", "footer"],
    "sections": [{ "id": "password", "type": "password_form", "props": { "text": "We're getting everything ready. Enter the password to look around." } }]
  }
  ```
- **The `password_form` section** (core): the store's logo, a heading (blank: Store text `password.heading`, "Enter {store}"), the store's message (its own `text` when the store has none), the password form, an optional email sign-up (`signup`: the newsletter form, shown when the store takes sign-ups) and "Store owner? Log in" (`owner`) to the store's dashboard; `look` is `card` (a card on the quiet background) or `plain`. Style it with section styles, or write a section of your own for the template.
- **Your own section** reads `site.password`: `{ message: string | null, error: 'wrong' | 'limit' | null, return_to: string, admin_url: string | null }` (`message`: the store's words; `error`: why the last try failed, a wrong password or too many tries; `return_to`: where entering goes back to; `admin_url`: the store's dashboard). Render ui-kit's `<PasswordForm site={site} labels={{ password: t('password.label'), enter: t('password.enter'), wrong: t('password.wrong'), limit: t('password.limit') }} />` for the form: a plain POST to `/password` with `password` and `return_to` that Swell answers, so it works without scripts and says when a try failed. Never build your own password form, and never put one on any other page.
- **Words:** Store text area `password` (`heading`, `label`, `enter`, `wrong`, `limit`, `signup_heading`, `owner`, `log_in`); the sign-up uses area `newsletter`.
- **Never cached or indexed:** Wave renders it for each request, private, no-store and noindex. In the editor its card (Shopper group) and the merchant's preview show a sample message when the store has none.

## Free and paid themes

- A free theme fits any kind of store (`theme.listing.industries: []`) and differs by look: no sections built for one category.
- Sections built for a category (a size guide, a wine pairing, a menu for a restaurant) belong to paid themes.
- Either way the theme must be substantially your own sections, blocks or layouts, not Tide or another theme with new colors and fonts.
- Unique functionality (wholesale, bookings) lives in an app, never in theme code; who may see the store is Wave's Store access setting (above).
- **A free theme credits Swell.** Its footer shows "Powered by Swell", linked to `https://www.swell.is`, on by default, and its Theme tab lets the merchant hide it: declare a toggle `show_powered_by` (default `true`) in `config/settings_content.json`, for example in a "Footer" group:
  ```json
  { "type": "field_group", "label": "Footer", "fields": [
    { "id": "show_powered_by", "label": "Show Powered by Swell", "type": "toggle", "default": true }
  ] }
  ```
  The core footer shows the credit (in the merchant's words: Store text `footer.powered_by`) unless the setting is off (since 1.4.2). A footer of your own shows the same link while `site.theme_settings.show_powered_by !== false`. Swell's review of a free theme refuses one without the credit or without the setting. A paid theme may leave both out.

## Branding

No "wave" or "tide" in code or shopper copy (art such as a wave shape is fine); no Shopify names in shopper copy.

## Checking

```
npm i -D @swell/wave-theme-core
swell theme check            # every error and warning: "file: message (rule)", then the fix; exit 1 on any error
swell theme check --json     # the same list as JSON, each with its "level"
swell theme build            # writes app/ only when there are no errors
cd app && swell app push     # push the built theme app
```

Each problem has a `level`:
- **error**: a refusal. `swell theme build` writes nothing while there is one, and the command exits 1. The table under "Rules `swell theme check` refuses" lists them.
- **warning**: the theme still builds and the command exits 0, but the theme isn't finished: fix it before you list the theme. The table under "Warnings" lists them.

Errors come first. A problem without a `level` (from an older tool) counts as an error.

From code: `import { build, check } from '@swell/wave-theme-core'`. `check()` returns the errors, then the warnings; `build()` returns the same list and writes only when none is an error.

`app/` is the build's own folder: never edit it. The one file it keeps that the build didn't write is `.swellrc`, which `swell app push` saves there with the app's id.

To typecheck sections, add a `tsconfig.json` and `@types/react`:

```json
{
  "compilerOptions": { "strict": true, "noEmit": true, "jsx": "react-jsx", "module": "esnext", "moduleResolution": "bundler", "target": "esnext", "lib": ["esnext", "dom", "dom.iterable"], "skipLibCheck": true },
  "include": ["theme/**/*.tsx", "node_modules/@swell/wave-theme-core/types/ui-kit.d.ts"]
}
```

## Rules `swell theme check` refuses

| rule | refused when | fix |
|---|---|---|
| `swell_json` | swell.json is missing, isn't a theme app, or has no semver `version` | `"type": "theme"`, `"theme": {"storefront": {"app": "wave"}}`, `"version": "1.0.0"` |
| `json` | a JSON file doesn't parse, or isn't an object | fix the syntax |
| `version_file` | the theme has `theme/config/version.json` | remove it; the build writes it |
| `core_override` | a section or block has a core section or block's id | a new section with its own name, built from ui-kit; or ask Swell for an option |
| `type_id` | a type id isn't `[a-z][a-z0-9_]*` | rename the file |
| `custom_id` | a type id starts with `custom_` | rename without the prefix |
| `reserved_id` | a type id is `app_block` or starts with `platform_` (Wave's own sections: the App block, and the Sign in, Account and Cart pages a theme without them gets), or a section type is `main` (app blocks' positions name the page's main section so) | rename the file |
| `brand_name` | a type id contains "wave" or "tide" | name it by what it does |
| `core_copy` | a file is a byte copy of a core section or block | use the core one in templates |
| `core_file` | a file sits at another core path | remove it |
| `module_path` | `theme/sections` or `theme/blocks` holds something other than `<type>.tsx` | rename or move it |
| `settings` | `config/settings.json` breaks Wave's design settings (format 1, known tokens, fonts) | fix the value named |
| `settings_content` | `config/settings_content.json` isn't a valid settings declaration | fix the field named |
| `store_text` | `language.json` breaks Store text's shape, or the file is `translations.json` | fix the key named; rename to `language.json` |
| `store_text_core_key` | `language.json` sets a core key or a core area's `$label` | use a new key |
| `editor_key` | `editor.json` sets anything but `menus` | remove it |
| `menus` | a menu has no id, or menus break Swell's menu areas (at most 3 levels) | fix the menu |
| `page_type_template` | a page type has no template | add `theme/templates/<page>.json` |
| `groups` | not exactly one header and one footer group, or a template drops or inlines one | see Header and Footer groups |
| `localization_switcher` | no shown section of the header or footer group renders ui-kit's `LocalizationMenu` | add `<LocalizationMenu site={site} />` to a header or footer section (see Header and Footer groups) |
| `missing_section` | a template or group names a section type no file defines | add the section, or fix the type |
| `root_file` | a file in `theme/public` has a name Wave can't serve or keeps for itself, or is over 64 KB | rename, shorten or remove it |
| `lint` | a section, block or `theme/layout.tsx` breaks Wave's code rules (e.g. imports something besides react and ui-kit) | fix the lines shown |
| `compile` | it doesn't parse or compile, or is over 64 KB | fix the lines shown |
| `schema` | Wave refuses its schema (field types, labels, at most 40 fields besides retired ones) | fix the schema |
| `styles` | its `styles` export breaks a rule above | fix the rule shown |
| `page_styles` | a template's own section types bring more than 64 KB of styles together | fewer section types with styles on it, or smaller styles |
| `group_styles` | the section groups a page shows bring more than 32 KB of styles together, or with the overlay templates' sections (`templates/cookie-banner.json`, `templates/cart-drawer.json`, `templates/search-suggest.json`, `templates/cart-added.json`) they do | fewer section types with styles in the groups or the overlays, or smaller styles |
| `template` | Wave's template gate refuses a template (unknown types, props that don't match a schema, bad data queries; an overlay template with section groups; a `cookie-banner.json` that isn't one section rendering `ConsentBanner` or drawing a banner of its own with every hook, or a page or group showing one; a cart drawer with no section with a cart field; a `search-suggest.json` with no visible section or block that marks an option with `data-site-suggest-option`; a `cart-added.json` whose visible sections render no title or close button, name a slot Wave doesn't fill, or hold a cart field; a `page.json` with no visible section showing the page's text) | fix the template (see Cookie banner, Cart drawer, Search suggestions, After adding to cart; for `page.json`, Data-driven content) |
| `core_missing` | the core's files can't be found | `npm i -D @swell/wave-theme-core` |
| `out_dir` | the output folder is inside `theme/`, `assets/` or the core, or isn't a folder | build into `app/` |
| `out_edited` | a file in the output folder changed since the last build | move the edit into `theme/`, then build |
| `out_not_build` | the output folder exists and a build didn't write it | move or delete it |

## Warnings

| rule | warned when | fix |
|---|---|---|
| `brand_mention` | a section or block mentions "wave" or "tide" | remove the brand from code and shopper copy; fine only for art, e.g. a wave shape |
| `no_settings` | the theme has no `theme/config/settings.json`, so it uses Wave's default colors, fonts and spacing | add `theme/config/settings.json` with your theme's design: colors, fonts and spacing |
| `store_text_label` | a new Store text area in `language.json` has no `$label`, so the Store text page shows its id | add `"$label"` to the area |
| `store_text_vars` | a section or block calls `t('area.key')` with no values where that key's text names some (`{count}`, `{query}`), so shoppers would see the braces | pass them: `t('search.results', { count, query })`, or use a key without `{…}`. Since 1.2.1 it doesn't warn where a ui-kit part fills them in itself: `<CartAddedCount label={t('cart.view_cart')} />` (`{count}`) and a `QuickAdd` label with `{price}` |
| `platform_ui` | a section's `styles` name a class of what Wave draws (`uk-drawer…`, `uk-suggest…`, `uk-consent…` and the others in `platform-ui.json`'s `families`) that Platform UI doesn't list, so a Wave release may change or remove it | restyle only through the Platform UI names (Platform UI, above), or ask Swell to add the one you need |
