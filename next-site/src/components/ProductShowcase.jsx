'use client';
import { useEffect, useRef, useState } from 'react';
import { makeT, localeHref } from '@/lib/i18n';
import Ghost from '@/components/Ghost';

// Data-driven product showcase. Each entry supplies only what's unique to
// that product — name/stage/stat come from i18n (home.showcase.<pkey>),
// everything else (gradient, stat-chip tone, hover/slide motion) is derived
// from a single accentColor via CSS color-mix, so every card stays visually
// consistent while keeping its own identity. Rendered as a horizontal,
// swipeable slider — one card centred and focused at a time, with arrows,
// dots and a snap-scroll animation between products.
const PRODUCTS = [
  { slug: 'potatoes', pkey: 'potatoes', img: '/assets/products/potatoes.png', color: '#A97D3B' },
  { slug: 'citrus', pkey: 'citrus', img: '/assets/products/citrus.png', color: '#D9701F' },
  { slug: 'grapes', pkey: 'grapes', img: '/assets/products/grapes.png', color: '#5B3876' },
  { slug: 'dates', pkey: 'dates', img: '/assets/products/dates.png', color: '#6B3A18' },
  { slug: 'raisins', pkey: 'raisins', img: '/assets/products/raisins.png', color: '#6E4A1E' },
  { slug: 'olive-oil', pkey: 'oliveOil', img: '/assets/products/olive-oil.png', color: '#6B6B2E' },
  { slug: 'table-olives', pkey: 'tableOlives', img: '/assets/products/table-olives.png', color: '#3F5C2E' },
];

export default function ProductShowcase({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);

  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);

  const goTo = (i) => {
    const idx = Math.max(0, Math.min(PRODUCTS.length - 1, i));
    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const trackRect = track.getBoundingClientRect();
        const center = trackRect.left + trackRect.width / 2;
        let closest = 0, min = Infinity;
        itemRefs.current.forEach((el, i) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - center);
          if (d < min) { min = d; closest = i; }
        });
        setActive(closest);
      });
    };
    onScroll();
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="sec sec--white showcase" id="products">
      <Ghost pos="mid-start">HARVEST</Ghost>
      <div className="wrap">
        <div className="sec-head rv">
          <p className="eyebrow">{t('home.showcase.eyebrow')}</p>
          <h2 className="h-lg">{t('home.showcase.heading')}</h2>
          <p className="lead" style={{ marginTop: '20px' }}>{t('home.showcase.lead')}</p>
        </div>

        <div className="showcase__viewport rv rv-d1">
          <button
            type="button"
            className="showcase__arrow showcase__arrow--prev"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={t('home.showcase.prev')}
          >‹</button>

          <div className="showslide" ref={trackRef}>
            {PRODUCTS.map((p, i) => {
              const S = (k) => t('home.showcase.' + p.pkey + '.' + k);
              return (
                <div
                  className={'showslide__item' + (i === active ? ' is-active' : '')}
                  ref={(el) => (itemRefs.current[i] = el)}
                  key={p.slug}
                >
                  <a className="showcard" href={h('/products/' + p.slug + '/')} style={{ '--pc': p.color }}>
                    <div className="showcard__art">
                      <img src={p.img} alt={t('common.products.' + p.pkey)} loading="lazy" />
                    </div>
                    <div className="showcard__top">
                      <h3 className="showcard__name">{t('common.products.' + p.pkey)}</h3>
                      <span className="showcard__stage">{S('stage')}</span>
                    </div>
                    <div className="showcard__foot">
                      <div className="showcard__stat">
                        <b>{S('statValue')}</b>
                        <span>{S('statLabel')}</span>
                      </div>
                      <span className="showcard__go">
                        <span>{t('home.products.viewProduct')}</span> <span className="ar">→</span>
                      </span>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="showcase__arrow showcase__arrow--next"
            onClick={() => goTo(active + 1)}
            disabled={active === PRODUCTS.length - 1}
            aria-label={t('home.showcase.next')}
          >›</button>
        </div>

        <div className="showcase__dots" role="tablist" aria-label={t('home.showcase.heading')}>
          {PRODUCTS.map((p, i) => (
            <button
              type="button"
              key={p.slug}
              role="tab"
              aria-selected={i === active}
              aria-label={t('common.products.' + p.pkey)}
              className={'showcase__dot' + (i === active ? ' is-active' : '')}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
