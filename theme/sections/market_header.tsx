import type { MenuData, SiteInfo, Translate } from 'ui-kit';
import { CartLink, Container, Icon, NavMenu, Notice, PageLoadBar, safeUrl, sectionColours } from 'ui-kit';

// The header of a store people search: the store's mark and name, a search box as wide as the page allows, the cart,
// and the departments (the store's menu) on a line of their own. While the store has no logo it flies a flag drawn from
// its name, as its sellers do.
// On a phone: the menu, the mark and the account, then the search box beside the cart. That second line is what stays
// while the page scrolls; on wide screens the whole header does (theme setting: sticky_header). A menu item with
// children opens them; with a mouse it also opens while the pointer rests on it.
export const schema = {
  label: 'Header',
  fields: [
    { id: 'menu', type: 'menu', label: 'Departments', default: 'main_menu' },
    { id: 'search_label', type: 'text', label: 'Words in the search box', default: 'Search every seller' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
&:has(.fl-stick) { position: sticky; top: 0; z-index: 50; }
& [id="main-content"] { scroll-margin-top: 999999px; }
& .fl-head { background: var(--uk-color-bg); color: var(--uk-color-ink); border-bottom: 1px solid var(--uk-color-ink); }
& .fl-head-grid { display: grid; grid-template: "brand search cart" auto "nav nav nav" auto / auto minmax(0, 1fr) auto; align-items: center; column-gap: clamp(20px, 3vw, 44px); padding-top: 14px; }
& .fl-brand { grid-area: brand; display: inline-flex; align-items: center; gap: 12px; min-height: 44px; min-width: 0; max-width: 340px; color: var(--uk-color-heading); font-family: var(--uk-font-heading); font-size: 30px; font-weight: 800; line-height: 1; text-decoration: none; }
& .fl-brand img { display: block; max-height: 48px; width: auto; object-fit: contain; object-position: left center; }
& .fl-brand span { overflow-wrap: anywhere; }
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-find { grid-area: search; position: relative; display: flex; min-width: 0; height: 48px; border: 2px solid var(--uk-color-ink); background: var(--uk-color-bg); }
& .fl-find:focus-within { outline: 3px solid var(--uk-color-highlight); }
& .fl-find input { flex: 1; min-width: 0; padding: 0 16px; border: 0; background: transparent; font: inherit; font-size: 17px; color: inherit; }
& .fl-find input:focus { outline: 0; }
& .fl-find input::placeholder { color: var(--uk-color-text-subtle); opacity: 1; }
& .fl-find button { display: inline-flex; align-items: center; gap: 8px; flex: none; min-width: 48px; justify-content: center; padding: 0 18px; border: 0; background: var(--uk-color-ink); color: var(--uk-color-bg); font: inherit; font-weight: 600; font-size: 15px; cursor: pointer; }
& .fl-tools { grid-area: cart; display: flex; align-items: center; gap: 6px; }
& .fl-tools .uk-cart-link { gap: 8px; min-height: 44px; padding: 0; border: 0; font-size: 16px; font-weight: 600; }
& .uk-cart-link [data-site-slot]:not([hidden]) { min-width: 24px; padding: 6px; background: var(--uk-color-highlight); color: var(--uk-color-ink); font-size: 13px; }
& .fl-user { display: none; }
& .uk-menu { grid-area: burger; }
& .uk-nav-link { font-size: 17px; font-weight: 600; letter-spacing: .002em; }
& .uk-nav-link--active, & .uk-nav-link[aria-current="page"] { font-weight: 600; }
@media (min-width: 901px) {
  & .uk-menu-panel { grid-area: nav; margin-top: 6px; }
  & .uk-menu-list { column-gap: 26px; }
  & .uk-menu-list > li > .uk-nav-link, & .uk-menu-list > li > details > summary { display: inline-flex; align-items: center; min-height: 44px; }
  & .uk-nav-dropdown > .uk-nav-sub { margin-top: 0; min-width: 260px; padding: 12px 20px 16px; border-color: var(--uk-color-ink); }
  & .uk-nav-sub .uk-nav-link { display: block; padding: 4px 0; }
}
@media (min-width: 901px) and (hover: hover) and (pointer: fine) {
  @supports selector(::details-content) {
    & .uk-nav-dropdown::details-content { transition: content-visibility 0s allow-discrete; }
    & .uk-nav-dropdown:hover::details-content { content-visibility: visible; transition-delay: .12s; }
    & .uk-menu-list:has(.uk-nav-dropdown:hover) .uk-nav-dropdown[open]:not(:hover)::details-content { content-visibility: hidden; }
  }
}
@media (max-width: 900px) {
  &:has(.fl-stick) { top: -57px; }
  & .fl-head-grid { grid-template: "burger brand cart" 57px "search search basket" 60px / auto minmax(0, 1fr) auto; column-gap: 10px; padding-top: 0; }
  & .uk-menu { margin-inline-start: -10px; }
  & .uk-menu > summary { width: 44px; height: 44px; }
  & .fl-brand { font-size: 24px; gap: 9px; }
  & .fl-brand .fl-flag { width: 26px; height: 26px !important; }
  & .fl-tools { display: contents; }
  & .fl-user { grid-area: cart; display: inline-grid; place-items: center; width: 44px; height: 44px; margin-inline-end: -10px; color: inherit; }
  & .fl-tools .uk-cart-link { grid-area: basket; position: relative; justify-content: center; width: 48px; height: 48px; margin: -12px -8px 0 0; }
  & .uk-cart-link > span:not([data-site-slot]) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  & .uk-cart-link [data-site-slot]:not([hidden]) { position: absolute; top: 2px; right: 0; min-width: 20px; padding: 4px; font-size: 12px; }
  & .fl-find { height: 48px; margin-bottom: 12px; }
  & .fl-find button { padding: 0; }
  & .fl-find button span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  & .uk-menu-panel { z-index: 30; border-bottom: 1px solid var(--uk-color-ink); }
  & .uk-menu-list .uk-nav-link { font-size: 20px; }
  & .uk-menu-list .uk-nav-sub .uk-nav-link { font-size: 17px; }
}
`;

// flag
// Every seller flies a flag: one of 32 cuts in five signal colors, picked by the letters of the shop's name, so the
// same name always gets the same flag, on every page, with nothing stored. Light cloth always meets dark cloth. The
// store flies its own for what it sells itself. Decorative: the name is always beside it. A section can't import a
// file of the theme's, so tools/stamp.mjs keeps this copy the same in each one that draws flags.
const CLOTH = ['#ffffff', '#f5c400', '#cc1f2b', '#0a4da3', '#0c1b33'];
const CUTS = (
  '1M12 0h12v24H12z;1M0 12h24v12H0z;1M9 0h6v9h9v6h-9v9H9v-9H0V9h9z;1M0 0h5l7 7 7-7h5v5l-7 7 7 7v5h-5l-7-7-7 7H0v-5l7-7-7-7z;1M12 0h12v12H0v12h12z;1M6 0h6v24H6zM18 0h6v24h-6zM0 6h24v6H0zM0 18h24v6H0z;'
  + '1M6 6h12v12H6z;1M4 0h4v24H4zM12 0h4v24h-4zM20 0h4v24h-4z;1M0 4h24v4H0zM0 12h24v4H0zM0 20h24v4H0z;1M24 0v24H0z;1M8 0h8L0 16V8zM24 0v8L8 24H0zM24 16v8h-8z;1M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14z;1M12 0l12 12-12 12L0 12z;'
  + '1M0 0l16 12L0 24z;1M8 0h8v24H8z;1M0 8h24v8H0z;1M12 0h12v24H12zM12 5a7 7 0 0 0 0 14z|0M12 5a7 7 0 0 1 0 14z;1M8 0h8v24H8z|2M16 0h8v24h-8z;1M0 8h24v8H0z|2M0 16h24v8H0z;1M4 4h16v16H4z|2M9 9h6v6H9z;'
  + '1M0 0l12 12L0 24zM24 0v24L12 12z|2M0 24l12-12 12 12z;1M7 0h10v7h7v10h-7v7H7v-7H0V7h7z|2M10 0h4v10h10v4H14v10h-4V14H0v-4h10z;1M0 0h5l7 7 7-7h5v5l-7 7 7 7v5h-5l-7-7-7 7H0v-5l7-7-7-7z|2M12 7l5 5-5 5-5-5z;'
  + '1M0 0h15v15H0z|2M5 5h5v5H5z;1M0 0l20 12L0 24z|2M0 6l10 6-10 6z;1M12 0l12 12-12 12L0 12z|2M12 6l6 6-6 6-6-6z;1M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z|2M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9z;'
  + '1M0 5h24v14H0z|2M0 9.5h24v5H0z;1M14 0h10v10L10 24H0V14z|2M24 10v14H10z;1M5 0h14v24H5z|2M9.5 0h5v24h-5z;1M3 3h18v18H3z|2M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z;1M0 0h8v24H0z|2M2 9h4v6H2z'
).split(';');
function flagOf(name: string) {
  let h = 2166136261;
  for (const c of name.normalize('NFC').trim().toLowerCase()) h = Math.imul(h ^ (c.codePointAt(0) ?? 0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
  h = (h ^ (h >>> 13)) >>> 0;
  const next = (n: number) => { const r = h % n; h = Math.floor(h / n); return r; };
  const pick = next(CUTS.length);
  const flip = next(2) === 1;
  const [own, other] = next(2) ? [[0, 1], [2, 3, 4]] : [[2, 3, 4], [0, 1]];
  const a = next(own.length);
  const b = next(other.length);
  const c = (a + 1 + next(own.length - 1)) % own.length;
  const [field, first, second] = [own[a], other[b], own[c]].map((i) => CLOTH[i]);
  return { field, flip, parts: CUTS[pick].split('|').map((d) => ({ d: d.slice(1), fill: d.startsWith('0') ? field : d.startsWith('1') ? first : second })) };
}
function Flag({ name, size, fill = false }: { name: string; size: number; fill?: boolean }) {
  const f = flagOf(name);
  return (
    <svg className="fl-flag" viewBox="0 0 24 24" width={fill ? '100%' : size} height={size} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style={{ display: 'block', flex: 'none', maxWidth: 'none', height: size, transform: f.flip ? 'scaleX(-1)' : undefined }}>
      <path fill={f.field} d="M0 0h24v24H0z" />
      {f.parts.map((p, i) => <path key={i} fill={p.fill} fillRule="evenodd" d={p.d} />)}
    </svg>
  );
}
// end of flag

type Props = { t: Translate; site?: SiteInfo; menu?: MenuData | null; search_label?: string; background_colour?: string; text_colour?: string };

export default function MarketHeader({ t, site, menu, search_label, ...colours }: Props) {
  const sticky = site?.theme_settings?.sticky_header !== false;
  const name = site?.store.name ?? '';
  const logo = site?.brand.logo ?? null;
  const to = { logo: safeUrl(logo?.url) };
  const notice = site?.notice;
  const failed = !!t('errors.try_again') && (notice?.code === 'invalid' || notice?.code === 'unavailable');
  const search = t('search.search') || 'Search';
  // what was searched for stays in the box; words with accents or signs arrive encoded, and then it starts empty
  const asked = site?.page.kind === 'search' ? (/[?&]q=([\w.+-]*)(?:&|$)/.exec(site.page.query ?? '')?.[1] ?? '').replaceAll('+', ' ') : '';
  return (
    <>
      <PageLoadBar />
      <header className={sticky ? 'fl-head fl-stick uk-header-sticky' : 'fl-head'} style={{ ...sectionColours(colours) }}>
        <Container>
          <div className="fl-head-grid">
            <a href="/" className="fl-brand" aria-label={to.logo ? logo?.alt || name || t('navigation.home') : undefined}>
              {logo && to.logo ? <img src={to.logo} alt="" width={logo.width} height={logo.height} style={{ width: site?.brand.logo_width ?? undefined }} /> : (
                <>
                  <Flag name={name || 'store'} size={36} />
                  <span>{name}</span>
                </>
              )}
            </a>
            <form action="/search" role="search" className="fl-find">
              <input type="search" name="q" aria-label={t('search.field') || search} placeholder={search_label || t('search.field') || undefined} defaultValue={asked || undefined} autoComplete="off" data-site-suggest="" />
              <button type="submit"><Icon name="search" size={20} /><span>{search}</span></button>
            </form>
            <div className="fl-tools">
              {site?.store.accounts !== 'disabled' ? <a href="/account" className="fl-user" aria-label={t('account.title') || 'Account'}><Icon name="user" size={24} /></a> : null}
              <CartLink label={t('cart.title')} opens="drawer" />
            </div>
            <NavMenu menu={menu} label={t('navigation.menu')} />
          </div>
        </Container>
      </header>
      <span id="main-content" tabIndex={-1} />
      {failed ? <Container><div style={{ paddingTop: 16 }}><Notice notice={notice} messages={{ invalid: t('errors.try_again'), unavailable: t('errors.try_again') }} /></div></Container> : null}
    </>
  );
}
