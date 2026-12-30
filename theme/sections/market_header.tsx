import type { MenuData, SiteInfo, Translate } from 'ui-kit';
import { CartLink, NavMenu, Notice, PageLoadBar, safeUrl, sectionColours } from 'ui-kit';

// The header, in words alone: the store's menu, its name or logo in the middle, then Search, Account and the bag with
// how much is in it. Search opens a line over the top of the page with room to type (a popover: no script; the browser
// puts the cursor in it, and Escape or a click outside closes it). A browser without popovers shows that line under the
// header. A menu that wouldn't fit beside the name folds behind its button, at the width where it stops fitting.
// On a phone: Menu and Search, the name, the bag.
export const schema = {
  label: 'Header',
  fields: [
    { id: 'menu', type: 'menu', label: 'Menu', default: 'main_menu' },
    { id: 'name_case', type: 'select', label: 'Store name', help: 'Used while the store has no logo.', options: ['capitals', 'as written'], default: 'capitals' },
    { id: 'search_label', type: 'text', label: 'Words in the search box', default: 'Search every shop' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
&:has(.fl-stick) { position: sticky; top: 0; z-index: 50; }
& [id="main-content"] { scroll-margin-top: 999999px; }
& .fl-head { background: var(--uk-color-bg); color: var(--uk-color-ink); }
& .fl-row { position: relative; display: grid; grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr); align-items: center; gap: 24px; min-height: 72px; padding: 0 var(--uk-gutter); }
& .fl-row a, & .fl-row button, & .fl-row summary { text-decoration: none; }
& .fl-start, & .fl-tools { display: flex; align-items: center; gap: 26px; }
& .fl-tools { justify-content: flex-end; }
& .fl-tools > *, & .fl-find-open { display: inline-flex; align-items: center; min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
& .fl-row a:hover, & .fl-find-open:hover, & .uk-nav-dropdown > summary:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
& .fl-brand { display: block; min-width: 0; max-width: 46vw; color: var(--uk-color-heading); font-size: 24px; font-weight: 500; line-height: 1.05; letter-spacing: .01em; text-align: center; overflow-wrap: anywhere; }
& .fl-caps { letter-spacing: .045em; text-transform: uppercase; }
& .fl-row .fl-brand:hover { text-decoration: none; }
& .fl-brand img { display: block; max-height: 44px; width: auto; margin: 0 auto; object-fit: contain; }
& .uk-cart-link { gap: 0; border-radius: 0; font-size: inherit; line-height: inherit; }
& .uk-cart-link .uk-icon, & .uk-menu .uk-icon { display: none; }
& .uk-cart-link > span:not([data-site-slot]) { position: static; width: auto; height: auto; margin: 0; clip: auto; }
& .uk-cart-link [data-site-slot]:not([hidden]) { min-width: 0; margin-inline-start: .3em; padding: 0; background: none; color: inherit; font-size: inherit; font-weight: inherit; font-variant-numeric: tabular-nums; }
& .uk-cart-link [data-site-slot]::before { content: "("; }
& .uk-cart-link [data-site-slot]::after { content: ")"; }
& .uk-menu { margin: 0 !important; }
& .uk-menu > summary { display: inline-flex; align-items: center; width: auto; height: 44px; border-radius: 0; background: none !important; }
& .uk-menu > summary > .uk-visually-hidden { position: static; width: auto; height: auto; margin: 0; clip: auto; }
& .uk-menu[open] > summary { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
& .uk-nav-link--active, & .uk-nav-link[aria-current="page"] { font-weight: 400; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
& .uk-menu-list { flex-wrap: nowrap; column-gap: clamp(18px, 1.75vw, 26px); white-space: nowrap; }
& .uk-menu-panel { --uk-menu-inset: var(--uk-gutter); box-shadow: none; }
& .uk-menu-list > li > .uk-nav-link, & .uk-nav-dropdown > summary { display: inline-flex; align-items: center; min-height: 44px; }
& .uk-nav-dropdown > .uk-nav-sub { margin-top: 0; min-width: 240px; padding: 14px 22px 20px; border-color: var(--uk-color-line); box-shadow: none; }
& .uk-nav-sub .uk-nav-link { display: block; padding: 3px 0; }
& .fl-find { padding: 0 var(--uk-gutter); border: 0; background: var(--uk-color-bg); color: var(--uk-color-ink); }
& .fl-find form { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: center; width: 100%; max-width: 1040px; margin: 0 auto; }
& .fl-find input { width: 100%; min-width: 0; height: 104px; padding: 0; border: 0; background: none; color: inherit; font: 300 34px/1.2 var(--uk-font-heading); letter-spacing: -.02em; appearance: none; }
& .fl-find input:focus { outline: 0; }
& .fl-find input::placeholder { color: var(--uk-color-text-subtle); opacity: 1; }
& .fl-find input::-webkit-search-cancel-button { display: none; }
& .fl-find .fl-find-open { grid-row: 1; grid-column: 2; border-bottom: 1px solid; min-height: 28px; }
& .fl-find .uk-suggest-panel { left: 0; right: 0; width: auto; }
@supports selector(:popover-open) {
  & .fl-find { position: fixed; inset: 0 0 auto; width: 100%; max-width: none; height: auto; margin: 0; overflow: visible; }
  & .fl-find::backdrop { background: var(--uk-backdrop-color); opacity: var(--uk-backdrop-opacity); }
}
@supports not selector(:popover-open) { & .fl-find input { height: 64px; font-size: 20px; } & .fl-find-open { display: none !important; } }
@media (min-width: 901px) and (hover: hover) and (pointer: fine) {
  & .fl-fit .uk-nav-dropdown > summary .uk-icon { display: none; }
  @supports selector(::details-content) {
    & .uk-nav-dropdown::details-content { transition: content-visibility 0s allow-discrete; }
    & .uk-nav-dropdown:hover::details-content { content-visibility: visible; transition-delay: .12s; }
    & .uk-menu-list:has(.uk-nav-dropdown:hover) .uk-nav-dropdown[open]:not(:hover)::details-content { content-visibility: hidden; }
  }
}
& .fl-m { display: none; }
& .uk-fold-all .uk-menu-panel .uk-nav-link, & .uk-fold-all .uk-nav-dropdown > summary { font-size: 22px; letter-spacing: -.01em; }
@media (max-width: 900px) {
  & .fl-row { min-height: 58px; gap: 12px; }
  & .fl-start { gap: 16px; }
  & .fl-brand { font-size: 19px; max-width: none; }
  & .fl-brand img { max-height: 34px; }
  & .fl-d { display: none !important; }
  & .fl-m { display: inline-flex; }
  & .uk-menu-panel .uk-nav-link, & .uk-nav-dropdown > summary { font-size: 22px; letter-spacing: -.01em; }
  & .uk-menu-list { white-space: normal; }
  & .uk-menu-list .uk-nav-sub .uk-nav-link { font-size: 17px; }
  & .fl-find input { height: 76px; font-size: 24px; }
}
`;

type Props = { t: Translate; site?: SiteInfo; menu?: MenuData | null; name_case?: string; search_label?: string; background_colour?: string; text_colour?: string };

// About how wide words are, in px, at the menu's 15px and the name's 24px
const wide = (s: string, size: number) => [...s].reduce((w, c) => w + (/[\u1100-\uffdc]/.test(c) ? 1.05 : /[\p{Lu}]/u.test(c) ? 0.7 : 0.55), 0) * size;

export default function MarketHeader({ t, site, menu, name_case, search_label, ...colours }: Props) {
  const sticky = site?.theme_settings?.sticky_header !== false;
  const name = site?.store.name ?? '';
  const logo = site?.brand.logo ?? null;
  const to = { logo: safeUrl(logo?.url) };
  const notice = site?.notice;
  const failed = !!t('errors.try_again') && (notice?.code === 'invalid' || notice?.code === 'unavailable');
  const search = t('search.search') || 'Search';
  const caps = name_case !== 'as written';
  // the menu shows where the row holds it, the name and the links on the right; it folds into Menu where it doesn't
  const items = (menu?.items ?? []).filter((i) => typeof i?.name === 'string');
  const nav = items.reduce((w, i) => w + wide(i.name, 15) + (i.items?.length ? 20 : 0), 0) + 20 * Math.max(0, items.length - 1);
  const brand = to.logo ? site?.brand.logo_width ?? 180 : wide(caps ? name.toUpperCase() : name, caps ? 26 : 24);
  const row = nav + brand + 220 + 64 + 48;
  const fold = row <= 901 ? '' : row <= 1200 ? 'uk-fold-lg' : 'uk-fold-all';
  // what was searched for stays in the box; words with accents or signs arrive encoded, and then it starts empty
  const asked = site?.page.kind === 'search' ? (/[?&]q=([\w.+-]*)(?:&|$)/.exec(site.page.query ?? '')?.[1] ?? '').replaceAll('+', ' ') : '';
  const find = (cls: string) => <button type="button" popoverTarget="search-line" className={`fl-find-open ${cls}`}>{search}</button>;
  return (
    <>
      <PageLoadBar />
      <header className={sticky ? 'fl-head fl-stick uk-header-sticky' : 'fl-head'} style={{ ...sectionColours(colours) }}>
        <div className={`fl-row ${fold === 'uk-fold-all' ? '' : 'fl-fit'}`}>
          <div className={`fl-start ${fold}`}>
            <NavMenu menu={menu} label={t('navigation.menu')} />
            {find('fl-m')}
          </div>
          <a href="/" className={caps && !to.logo ? 'fl-brand fl-caps' : 'fl-brand'} aria-label={to.logo ? logo?.alt || name || t('navigation.home') : undefined}>
            {logo && to.logo ? <img src={to.logo} alt="" width={logo.width} height={logo.height} style={{ width: site?.brand.logo_width ?? undefined }} /> : name}
          </a>
          <div className="fl-tools">
            {find('fl-d')}
            {site?.store.accounts !== 'disabled' ? <a href="/account" className="fl-d">{t('account.title') || 'Account'}</a> : null}
            <CartLink label={t('cart.title')} opens="drawer" />
          </div>
        </div>
        <div id="search-line" popover="auto" className="fl-find">
          <form action="/search" role="search">
            <input type="search" name="q" aria-label={t('search.field') || search} placeholder={search_label || t('search.field') || undefined} defaultValue={asked || undefined} autoComplete="off" autoFocus data-site-suggest="" />
            <button type="button" popoverTarget="search-line" popoverTargetAction="hide" className="fl-find-open">{t('common.close') || 'Close'}</button>
          </form>
        </div>
      </header>
      <span id="main-content" tabIndex={-1} />
      {failed ? <div style={{ padding: '16px var(--uk-gutter) 0' }}><Notice notice={notice} messages={{ invalid: t('errors.try_again'), unavailable: t('errors.try_again') }} /></div> : null}
    </>
  );
}
