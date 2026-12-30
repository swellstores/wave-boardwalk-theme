import type { ReactNode } from 'react';
import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { AppAction, Container, Heading, safeUrl } from 'ui-kit';

// Under a seller's products: their story in full, how they ship, what they do about returns, and a question to them.
// All of it is the shop's own words, from Seller Desk; a part they haven't written isn't there.
export const schema = {
  label: "Seller's story and policies",
  fields: [
    { id: 'collection', type: 'collection', label: 'Shop page', default: 'current' },
    { id: 'seller', type: 'app_data', label: 'Shop', app: 'seller_desk', source: 'seller' },
    { id: 'logo', type: 'select', label: 'Logo', options: ['show', 'hide'], default: 'show' },
    { id: 'ask', type: 'select', label: 'Question to the seller', options: ['show', 'hide'], default: 'show' },
  ],
} as const;

export const styles = `
& .fl-tell { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 32px 16px; padding: 18px 0 0; border-top: 1px solid var(--uk-color-ink); }
& .fl-tell .uk-heading { margin: 0 0 8px; font: 500 15px/1.5 var(--uk-font-body); letter-spacing: 0; }
& .fl-tell > div { max-width: 46ch; }
& .fl-tell .uk-button { font-weight: 500; }
& .fl-tell p { margin: 0; white-space: pre-line; overflow-wrap: anywhere; }
& .fl-tell form { display: grid; gap: 12px; }
`;

type Shop = { name?: string; logo?: string | null; about?: string | null; shipping_policy?: string | null; returns_policy?: string | null };
type Props = { t: Translate; site?: SiteInfo; collection?: CollectionData | null; seller?: { status: string; value: unknown } | null; logo?: string; ask?: string };

export default function SellerAbout({ t, site, collection, seller, logo, ask }: Props) {
  const shop = seller?.status === 'ok' ? ((seller.value as { seller?: Shop | null } | null)?.seller ?? null) : null;
  const page = collection && typeof collection === 'object' ? collection : null;
  if (!shop?.name) return null;
  const to = { logo: logo === 'hide' ? undefined : safeUrl(shop.logo ?? undefined) };
  const flash = site?.app_flash?.app === 'seller_desk' && site.app_flash.action === 'message_seller' ? site.app_flash : null;
  const back = `${page?.url ?? site?.page.path ?? '/'}#ask`;
  const signIn = { url: `/account/login?return=${encodeURIComponent(back)}` };
  const about = (shop.about ?? '').trim();
  const long = about.includes('\n');
  const parts: [string, ReactNode][] = [
    [t('market.about', { seller: shop.name }), long || to.logo ? <>{to.logo ? <img src={to.logo} alt="" width={120} style={{ display: 'block', width: 120, height: 'auto', marginBottom: 14 }} loading="lazy" /> : null}{long ? <p>{about.split(/\n+/).slice(1).join('\n\n')}</p> : null}</> : null],
    [t('market.shipping'), shop.shipping_policy ? <p>{shop.shipping_policy}</p> : null],
    [t('market.returns'), shop.returns_policy ? <p>{shop.returns_policy}</p> : null],
  ];
  const shown = parts.filter(([, body]) => body);
  const asks = ask !== 'hide' && site?.store.accounts !== 'disabled' && !!page;
  if (!shown.length && !asks) return null;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0 0' }}>
      <Container>
        <div className="fl-tell">
          {shown.map(([title, body]) => <div key={title}><Heading level={2} size="sm">{title}</Heading>{body}</div>)}
          {asks ? (
            <div id="ask" style={{ scrollMarginTop: 'calc(var(--uk-header-sticky, 0px) + 24px)' }}>
              <Heading level={2} size="sm">{t('market.ask')}</Heading>
              {flash && !flash.errors ? <p className="uk-notice" role="status">{t('market.ask_sent', { seller: shop.name })}</p> : !site?.shopper?.signed_in ? (
                <p><a href={signIn.url}>{t('login.sign_in')}</a>{` ${t('market.ask_sign_in')}`}</p>
              ) : (
                <AppAction app="seller_desk" action="message_seller" returnTo={back} flash={flash}>
                  {({ values, errors }) => (
                    <>
                      <input type="hidden" name="category_id" value={page?.id} />
                      <label className="uk-field">
                        <span className="uk-label" style={{ fontWeight: 400 }}>{t('market.ask_label', { seller: shop.name ?? '' })}</span>
                        <textarea className="uk-input" name="message" rows={4} maxLength={2000} required defaultValue={values.message} aria-invalid={errors.message ? true : undefined} />
                      </label>
                      {errors.message ? <p role="alert" style={{ color: 'var(--uk-color-sale)' }}>{errors.message}</p> : null}
                      <div><button type="submit" className="uk-button uk-button--secondary">{t('market.ask_send')}</button></div>
                    </>
                  )}
                </AppAction>
              )}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
