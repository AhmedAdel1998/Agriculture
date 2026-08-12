import { makeT, localeHref } from '@/lib/i18n';
import Ghost from '@/components/Ghost';
import ProductShowcase from '@/components/ProductShowcase';

function Fact({ k, v }) {
  return (
    <div className="fact">
      <div className="fact__k">{k}</div>
      <div className="fact__v">{v}</div>
    </div>
  );
}

function Chips({ items }) {
  return (
    <div className="chips">
      {items.map((c) => <span className="chip" key={c}>{c}</span>)}
    </div>
  );
}

function VarBlock({ title, desc, chips }) {
  return (
    <div className="varblock">
      <div className="varblock__t">{title}</div>
      {desc && <p className="muted" style={{ fontSize: '14.5px' }}>{desc}</p>}
      {chips && <Chips items={chips} />}
    </div>
  );
}

export default function HomePage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const P = (k) => t('home.portfolio.' + k);
  const L = (k) => t('home.portfolio.labels.' + k);

  const fullSpecs = (href) => (
    <div style={{ marginTop: '28px' }}>
      <a className="btn" href={h(href)}><span>{P('fullSpecs')}</span> <span className="ar">→</span></a>
    </div>
  );

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__media">
          <img id="heroImg" src="/assets/img/hero-alt.jpg" alt="Dakahlia Citrus grading line — freshly picked oranges sorted and packed for export" fetchPriority="high" />
        </div>
        <div className="hero__ghost" aria-hidden="true">EGYPT</div>

        <div className="hero__float hero__float--a">
          <span className="hero__float-ic">🌍</span>
          <span><b>+80,000t</b>{t('home.stats.volume')}</span>
        </div>
        <div className="hero__float hero__float--b">
          <span className="hero__float-ic">🌱</span>
          <span><b>+20,000</b>{t('home.stats.feddans')}</span>
        </div>

        <div className="wrap hero__in">
          <h1 className="h-xl hero__title" dangerouslySetInnerHTML={{ __html: t('home.hero.titleHtml') }} />
          <p className="hero__sub">{t('home.hero.sub')}</p>
          <div className="hero__tags">
            {['tag1', 'tag2', 'tag3', 'tag4', 'tag5'].map((k) => (
              <span className="hero__tag" key={k}>{t('home.hero.' + k)}</span>
            ))}
          </div>
          <div className="hero__actions">
            <a className="btn btn--leaf" href={h('/') + '#products'}><span>{t('home.hero.exploreBtn')}</span> <span className="ar">→</span></a>
            <a className="btn btn--ghost" href={h('/about/')}>{t('home.hero.storyBtn')}</a>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true"><span>{t('home.hero.scroll')}</span><i></i></div>
      </section>

      {/* STATS */}
      <section className="stats" aria-label="Company at a glance">
        <div className="wrap-wide">
          <div className="stats__grid">
            <div className="stat rv">
              <div className="stat__n"><span className="count" data-to="3000" data-prefix="+">0</span></div>
              <div className="stat__l">{t('home.stats.containers')}</div>
            </div>
            <div className="stat rv rv-d1">
              <div className="stat__n"><span className="count" data-to="50" data-prefix="+">0</span></div>
              <div className="stat__l">{t('home.stats.countries')}</div>
            </div>
            <div className="stat rv rv-d2">
              <div className="stat__n"><span className="count" data-to="20000">0</span><span className="u">+</span></div>
              <div className="stat__l">{t('home.stats.feddans')}</div>
            </div>
            <div className="stat rv rv-d3">
              <div className="stat__n"><span className="count" data-to="80000">0</span><span className="u">t</span></div>
              <div className="stat__l">{t('home.stats.volume')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY INDUSTRY */}
      <section className="trustband">
        <div className="wrap">
          <p className="eyebrow eyebrow--light trustband__eyebrow">{t('home.trustedEyebrow')}</p>
          <div className="certstrip">
            <img src="/assets/certs/brcgs.jpg" alt="BRCGS Food Safety" />
            <img src="/assets/certs/globalgap.jpg" alt="GLOBALG.A.P." />
            <img src="/assets/certs/smeta-sedex.jpg" alt="SMETA / Sedex" />
            <img src="/assets/certs/leaf.jpg" alt="LEAF Marque" />
          </div>
        </div>
      </section>

      {/* OUR STORY — part 1: intro + image pair */}
      <section className="sec sec--parchment" id="story">
        <Ghost pos="top-end">STORY</Ghost>
        <div className="wrap">
          <div className="storyhead rv">
            <p className="eyebrow">{t('home.story.eyebrow')}</p>
            <h2 className="h-lg">{t('home.story.heading')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{t('home.story.lead')}</p>
            <div style={{ marginTop: '28px' }}>
              <a className="btn btn--leaf btn--sm" href={h('/about/')}><span>{t('home.story.readMore')}</span> <span className="ar">→</span></a>
            </div>
          </div>
          <div className="storyimgs rv rv-d1">
            <img src="/assets/img/story-2.jpg" alt="Crates of freshly harvested potatoes at the edge of a Dakahlia field" loading="lazy" />
            <img src="/assets/img/story-1.jpg" alt="A Dakahlia team member in branded uniform holding freshly picked green seedless grapes" loading="lazy" />
          </div>
        </div>
      </section>

      {/* OUR STORY — part 2: pull quote + narrative + photo */}
      <section className="sec sec--white">
        <div className="wrap">
          <div className="storyquote">
            <div className="rv">
              <span className="storyquote__mark" aria-hidden="true">&ldquo;</span>
              <h3 className="storyquote__q">{t('home.story.quote')}</h3>
              <cite className="storyquote__cite">{t('home.story.quoteCite')}</cite>
            </div>
            <div className="rv rv-d1">
              <p>{t('home.story.lead')}</p>
              <p className="muted" style={{ marginTop: '16px' }}><strong style={{ color: 'var(--navy)' }}>100+</strong> {t('home.story.clientsCaption')}</p>
              <div style={{ marginTop: '22px' }}><a className="link-ar" href={h('/about/')}><span>{t('about.seePortfolio')}</span> <span className="ar">→</span></a></div>
            </div>
            <div className="storyquote__media rv rv-d2">
              <img src="/assets/img/p-potatoes.jpg" alt="A Dakahlia field at golden hour" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* FULL-BLEED PARALLAX BAND */}
      <section className="fbband" aria-label="Dakahlia fields">
        <div className="fbband__bg" style={{ backgroundImage: "url('/assets/img/vineyard.jpg')" }} />
        <div className="wrap fbband__in">
          <p className="eyebrow eyebrow--light" style={{ justifyContent: 'center' }}>{t('home.story.eyebrow')}</p>
          <p className="fbband__q">{t('home.story.quote')}</p>
        </div>
      </section>

      {/* PRODUCT SHOWCASE — premium, data-driven product cards */}
      <ProductShowcase locale={locale} />

      {/* PORTFOLIO DETAIL (TABS) */}
      <section className="sec sec--parchment" id="portfolio">
        <Ghost pos="top-start">PORTFOLIO</Ghost>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{P('eyebrow')}</p>
            <h2 className="h-lg">{P('heading')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{P('lead')}</p>
          </div>

          <div className="tabs" role="tablist" aria-label="Product portfolio">
            <button type="button" className="tab" role="tab" id="t-potatoes" aria-controls="p-potatoes" aria-selected="true">{P('tabs.potatoes')}</button>
            <button type="button" className="tab" role="tab" id="t-citrus" aria-controls="p-citrus" aria-selected="false">{P('tabs.citrus')}</button>
            <button type="button" className="tab" role="tab" id="t-grapes" aria-controls="p-grapes" aria-selected="false">{P('tabs.grapes')}</button>
            <button type="button" className="tab" role="tab" id="t-raisins" aria-controls="p-raisins" aria-selected="false">{P('tabs.raisins')}</button>
            <button type="button" className="tab" role="tab" id="t-dates" aria-controls="p-dates" aria-selected="false">{P('tabs.dates')}</button>
            <button type="button" className="tab" role="tab" id="t-oliveoil" aria-controls="p-oliveoil" aria-selected="false">{P('tabs.oliveoil')}</button>
            <button type="button" className="tab" role="tab" id="t-olives" aria-controls="p-olives" aria-selected="false">{P('tabs.olives')}</button>
          </div>

          {/* POTATOES */}
          <div className="panel spec" id="p-potatoes" role="tabpanel" aria-labelledby="t-potatoes">
            <div>
              <h3 className="h-md">{P('potatoes.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('potatoes.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('season')} v={P('potatoes.seasonV')} />
                <Fact k={L('area')} v={P('potatoes.areaV')} />
                <Fact k={L('markets')} v={P('potatoes.marketsV')} />
                <Fact k={L('privateLabel')} v={P('potatoes.labelV')} />
              </div>
              <VarBlock title={P('potatoes.salad.title')} desc={P('potatoes.salad.desc')} chips={['Jule', 'La Vie', 'Lea']} />
              <VarBlock title={P('potatoes.table.title')} desc={P('potatoes.table.desc')} chips={['Arizona', 'Bellini', 'Mondial', 'Panamera', 'Paradiso', 'Spunta', 'Vogue']} />
              <VarBlock title={P('potatoes.processing.title')} desc={P('potatoes.processing.desc')} chips={['Agria', 'Caruso', 'Lady Rosetta', 'Napoleon', 'Hermes']} />
              {fullSpecs('/products/potatoes/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-potatoes.jpg" alt="Freshly harvested potatoes in the field" loading="lazy" /></div>
          </div>

          {/* CITRUS */}
          <div className="panel spec" id="p-citrus" role="tabpanel" aria-labelledby="t-citrus" hidden>
            <div>
              <h3 className="h-md">{P('citrus.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('citrus.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('season')} v={P('citrus.seasonV')} />
                <Fact k={L('varieties')} v={P('citrus.varietiesV')} />
                <Fact k={L('orangesProj')} v={P('citrus.orangesV')} />
                <Fact k={L('mandarinsProj')} v={P('citrus.mandarinsV')} />
              </div>
              <VarBlock title={P('citrus.oranges.title')} desc={P('citrus.oranges.desc')} chips={['Valencia', 'Salustiana', 'Lane Late', 'Midknight', 'Cara Cara', 'Delta Late', 'Moro', 'Tarocco', 'Sanguinelli']} />
              <VarBlock title={P('citrus.mandarins.title')} desc={P('citrus.mandarins.desc')} chips={['Tango', 'Honey Murcott', 'W. Murcott']} />
              <VarBlock title={P('citrus.specialty.title')} chips={['Red Grapefruit', 'Pink Grapefruit', 'Eureka Lemon', 'Kaffir Lemon', 'Tahiti Lime']} />
              <VarBlock title={P('citrus.packaging.title')} desc={P('citrus.packaging.desc')} />
              {fullSpecs('/products/citrus/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-citrus.jpg" alt="Dakahlia-branded Valencia oranges" loading="lazy" /></div>
          </div>

          {/* GRAPES */}
          <div className="panel spec" id="p-grapes" role="tabpanel" aria-labelledby="t-grapes" hidden>
            <div>
              <h3 className="h-md">{P('grapes.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('grapes.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('season')} v={P('grapes.seasonV')} />
                <Fact k={L('vineyards')} v={P('grapes.vineyardsV')} />
                <Fact k={L('expansion')} v={P('grapes.expansionV')} />
                <Fact k={L('markets')} v={P('grapes.marketsV')} />
              </div>
              <VarBlock title={P('grapes.green.title')} desc={P('grapes.green.desc')} chips={['Prime', 'Sugraone', 'Timpson', 'Sweet Globe', 'Autumn Crisp', 'Ivory']} />
              <VarBlock title={P('grapes.red.title')} desc={P('grapes.red.desc')} chips={['Flame', 'Sweet Celebration', 'Ruby Rush', 'Bebop', 'Timco', 'Allison']} />
              <VarBlock title={P('grapes.black.title')} desc={P('grapes.black.desc')} chips={['Early Pearl', 'Sweet Magic', 'Midnight Beauty', 'Sable', 'Melody']} />
              <VarBlock title={P('grapes.packaging.title')} desc={P('grapes.packaging.desc')} />
              {fullSpecs('/products/grapes/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-grapes.jpg" alt="Green seedless table grapes on the vine" loading="lazy" /></div>
          </div>

          {/* RAISINS */}
          <div className="panel spec" id="p-raisins" role="tabpanel" aria-labelledby="t-raisins" hidden>
            <div>
              <h3 className="h-md">{P('raisins.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('raisins.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('season')} v={P('raisins.seasonV')} />
                <Fact k={L('moisture')} v={P('raisins.moistureV')} />
                <Fact k={L('origin')} v={P('raisins.originV')} />
                <Fact k={L('packaging')} v={P('raisins.packagingV')} />
              </div>
              <VarBlock title={P('raisins.goldenParadise.title')} desc={P('raisins.goldenParadise.desc')} />
              <VarBlock title={P('raisins.sultana.title')} desc={P('raisins.sultana.desc')} />
              <VarBlock title={P('raisins.goldenSavour.title')} desc={P('raisins.goldenSavour.desc')} />
              <VarBlock title={P('raisins.dov.title')} desc={P('raisins.dov.desc')} />
              <VarBlock title={P('raisins.sizeChart.title')} chips={['Jumbo 70–149', 'Large 120–200', 'Medium 220–320', 'Small 300–500']} />
              {fullSpecs('/products/raisins/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-raisins.jpg" alt="Golden sun-dried raisins" loading="lazy" /></div>
          </div>

          {/* DATES */}
          <div className="panel spec" id="p-dates" role="tabpanel" aria-labelledby="t-dates" hidden>
            <div>
              <h3 className="h-md">{P('dates.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('dates.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('sizes')} v={P('dates.sizesV')} />
                <Fact k={L('moisture')} v={P('dates.moistureV')} />
                <Fact k={L('waterActivity')} v={P('dates.waterActivityV')} />
                <Fact k={L('shelfLife')} v={P('dates.shelfLifeV')} />
              </div>
              <VarBlock title={P('dates.quality.title')} chips={['Visible mould — none', 'Live infestation — none', 'Dead infestation — none', 'Foreign material — none', 'Puffy / broken skin — max 20%']} />
              <VarBlock title={P('dates.packaging.title')} desc={P('dates.packaging.desc')} chips={['5 kg × 4,000 cartons — 20 t / container', '1 kg / 500 g / 250 g × 1,800 master cartons (8 kg) — 14.4 t / container']} />
              <VarBlock title={P('dates.nutrition.title')} chips={['133 kcal', 'Carbs 36 g', 'Fibre 3.2 g', 'Protein 0.8 g', 'Sugar 32 g', 'Fat 0 g', 'Copper 19% DV', 'Potassium 7% DV', 'Vitamin B6 7% DV', 'Magnesium 6% DV']} />
              {fullSpecs('/products/dates/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-dates.jpg" alt="Premium Medjool dates" loading="lazy" /></div>
          </div>

          {/* OLIVE OIL */}
          <div className="panel spec" id="p-oliveoil" role="tabpanel" aria-labelledby="t-oliveoil" hidden>
            <div>
              <h3 className="h-md">{P('oliveoil.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('oliveoil.intro')}</p>
              <div className="spec__facts">
                <Fact k={L('varieties')} v={P('oliveoil.varietiesV')} />
                <Fact k={L('availability')} v={P('oliveoil.availabilityV')} />
                <Fact k={L('method')} v={P('oliveoil.methodV')} />
                <Fact k={L('standards')} v={P('oliveoil.standardsV')} />
              </div>
              <VarBlock title={P('oliveoil.extraVirgin.title')} desc={P('oliveoil.extraVirgin.desc')} />
              <VarBlock title={P('oliveoil.virgin.title')} desc={P('oliveoil.virgin.desc')} />
              <VarBlock title={P('oliveoil.packaging.title')} chips={['Retail bottles', '1,000 L IBC tanks', '20,000 L flexitanks', 'Custom formats on request']} />
              {fullSpecs('/products/olive-oil/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-oliveoil.jpg" alt="Extra virgin olive oil" loading="lazy" /></div>
          </div>

          {/* TABLE OLIVES */}
          <div className="panel spec" id="p-olives" role="tabpanel" aria-labelledby="t-olives" hidden>
            <div>
              <h3 className="h-md">{P('olives.heading')}</h3>
              <p style={{ marginTop: '16px' }} className="muted">{P('olives.intro')}</p>
              <div className="spec__facts">
                <Fact k="Egizi" v={P('olives.egiziV')} />
                <Fact k="Manzanillo" v={P('olives.manzanilloV')} />
                <Fact k="Picual" v={P('olives.picualV')} />
                <Fact k={L('packaging')} v={P('olives.packagingV')} />
              </div>
              <VarBlock title={P('olives.curing.title')} chips={['Traditional salt curing', 'Brine curing', 'Spanish style']} />
              <VarBlock title={P('olives.prep.title')} chips={['Whole', 'Pitted', 'Sliced']} />
              {fullSpecs('/products/table-olives/')}
            </div>
            <div className="spec__media"><img src="/assets/img/p-olives.jpg" alt="Cured table olives" loading="lazy" /></div>
          </div>
        </div>
      </section>

      {/* MARQUEE — animated crop ticker */}
      <section className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((i) => (
            <span key={i}>Potatoes&nbsp;✦&nbsp;Citrus&nbsp;✦&nbsp;Table Grapes&nbsp;✦&nbsp;Medjool Dates&nbsp;✦&nbsp;Raisins&nbsp;✦&nbsp;Olive Oil&nbsp;✦&nbsp;Table Olives&nbsp;✦&nbsp;</span>
          ))}
        </div>
      </section>

      {/* BRANDS teaser */}
      <section className="sec sec--white" id="brands">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{t('brands.eyebrow')}</p>
            <h2 className="h-lg">{t('brands.title')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{t('brands.lead')}</p>
          </div>
          <div className="rv rv-d1" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }}>
            <div className="logostrip">
              <a href={h('/brands/') + '#harvest-moon'}><img src="/assets/brands/harvest-moon.svg" alt="Harvest Moon" /></a>
              <a href={h('/brands/') + '#desert-gold'}><img src="/assets/brands/desert-gold.svg" alt="Desert Gold" /></a>
              <a href={h('/brands/') + '#pickle-tree'}><img src="/assets/brands/pickle-tree.svg" alt="Pickle Tree" /></a>
              <a href={h('/brands/') + '#cleos-garden'}><img src="/assets/brands/cleos-garden.svg" alt="Cleo's Garden" /></a>
              <a href={h('/brands/') + '#fayruze'}><img src="/assets/brands/fayruze.svg" alt="Fayruze" /></a>
            </div>
            <a className="link-ar" href={h('/brands/')}><span>{t('home.brands.viewAll')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>

      {/* QUALITY teaser */}
      <section className="sec sec--dark" id="quality">
        <Ghost light pos="top-end">CERTIFIED</Ghost>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{t('quality.eyebrow')}</p>
            <h2 className="h-lg">{t('quality.title')}</h2>
            <p className="lead" style={{ color: 'rgba(255,255,255,.68)', marginTop: '20px' }}>{t('home.quality.lead')}</p>
          </div>
          <div className="rv rv-d1" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }}>
            <div className="certstrip">
              <img src="/assets/certs/brcgs.jpg" alt="BRCGS Food Safety" />
              <img src="/assets/certs/globalgap.jpg" alt="GLOBALG.A.P." />
              <img src="/assets/certs/smeta-sedex.jpg" alt="SMETA / Sedex" />
              <img src="/assets/certs/leaf.jpg" alt="LEAF Marque" />
            </div>
            <a className="link-ar link-ar--light" href={h('/quality/')}><span>{t('home.quality.seeAll')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>

      {/* SUPPLY RELIABILITY */}
      <section className="sec sec--white">
        <div className="wrap">
          <div className="frow frow--flip">
            <div className="frow__media rv">
              <img src="/assets/img/packhouse.jpg" alt="Citrus moving along a Dakahlia packhouse grading line" loading="lazy" />
              <div className="frow__badge"><b>{t('home.supply.badgeValue')}</b><span>{t('home.supply.badgeLabel')}</span></div>
            </div>
            <div className="rv rv-d1">
              <p className="eyebrow">{t('home.supply.eyebrow')}</p>
              <h2 className="h-lg">{t('home.supply.heading')}</h2>
              <p className="lead" style={{ marginTop: '24px' }}>{t('home.supply.lead')}</p>
              <p className="muted">{t('home.supply.body')}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '1px', background: 'var(--line)', border: '1px solid var(--line)', marginTop: '32px' }}>
                <div className="fact" style={{ background: '#fff' }}><div className="fact__k">{t('home.supply.modelK')}</div><div className="fact__v">{t('home.supply.modelV')}</div></div>
                <div className="fact" style={{ background: '#fff' }}><div className="fact__k">{t('home.supply.traceabilityK')}</div><div className="fact__v">{t('home.supply.traceabilityV')}</div></div>
                <div className="fact" style={{ background: '#fff' }}><div className="fact__k">{t('home.supply.channelsK')}</div><div className="fact__v">{t('home.supply.channelsV')}</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY teaser */}
      <section className="sec sec--forest" id="sustainability">
        <Ghost light pos="top-start">FUTURE</Ghost>
        <div className="wrap">
          <div className="grid2">
            <div className="rv">
              <img src="/assets/img/people.jpg" alt="A Dakahlia team member in branded uniform holding a crate of freshly harvested potatoes" style={{ borderRadius: 'var(--r)', width: '100%' }} loading="lazy" />
            </div>
            <div className="rv rv-d1">
              <p className="eyebrow eyebrow--light">{t('sustainability.eyebrow')}</p>
              <h2 className="h-lg">{t('sustainability.title')}</h2>
              <p className="lead" style={{ color: 'rgba(255,255,255,.72)', marginTop: '22px' }}>{t('sustainability.lead')}</p>
              <ul style={{ marginTop: '26px', display: 'grid', gap: '12px' }}>
                <li style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.78)' }}>{t('home.sustainability.li1')}</li>
                <li style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.78)' }}>{t('home.sustainability.li2')}</li>
                <li style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.78)' }}>{t('home.sustainability.li3')}</li>
                <li style={{ fontSize: '14.5px', color: 'rgba(255,255,255,.78)' }}>{t('home.sustainability.li4')}</li>
              </ul>
              <div style={{ marginTop: '30px' }}><a className="link-ar link-ar--light" href={h('/sustainability/')}><span>{t('home.sustainability.link')}</span> <span className="ar">→</span></a></div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE — markets ticker */}
      <section className="marquee marquee--alt" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((i) => (
            <span key={i}>Europe&nbsp;✦&nbsp;United Kingdom&nbsp;✦&nbsp;Russia &amp; CIS&nbsp;✦&nbsp;Middle East&nbsp;✦&nbsp;Asia&nbsp;✦&nbsp;North America&nbsp;✦&nbsp;</span>
          ))}
        </div>
      </section>

      {/* CONTACT teaser */}
      <section className="sec contact" id="contact">
        <div className="wrap">
          <div className="ctaband rv" style={{ background: 'transparent', borderColor: 'var(--line-dark)' }}>
            <div>
              <p className="eyebrow eyebrow--light">{t('contact.eyebrow')}</p>
              <h2 className="h-md" style={{ color: '#fff' }}>{t('contact.title')}</h2>
              <p style={{ color: 'rgba(255,255,255,.72)', marginTop: '10px' }}>{t('contact.lead')}</p>
            </div>
            <a className="btn btn--leaf" href={h('/contact/')}><span>{t('about.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
