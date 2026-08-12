import { makeT, localeHref } from '@/lib/i18n';
import PageHero from '@/components/PageHero';

export default function AboutPage({ locale }) {
  const t = makeT(locale);
  const h = (p) => localeHref(locale, p);
  const values = ['excellence', 'sustainability', 'integrity', 'innovation', 'reliability'];
  return (
    <>
      <PageHero
        bg="/assets/img/story-1.jpg"
        backHref={h('/')}
        backLabel={t('about.backLink')}
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        lead={t('about.lead')}
        watermark="STORY"
      />

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="grid2">
            <div className="rv">
              <p className="eyebrow">{t('about.storyEyebrow')}</p>
              <h2 className="h-lg">{t('about.storyHeading')}</h2>
              <div className="lead" style={{ marginTop: '28px' }}>
                <p>{t('about.storyP1')}</p>
                <p dangerouslySetInnerHTML={{ __html: t('about.storyP2Html') }} />
              </div>
              <div className="quote">
                <q>{t('about.quote')}</q>
                <cite>{t('about.quoteCite')}</cite>
              </div>
              <p style={{ maxWidth: '56ch' }}>{t('about.storyP3')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.storyP4')}</p>
              <div style={{ marginTop: '34px' }}><a className="link-ar" href={h('/') + '#products'}><span>{t('about.seePortfolio')}</span> <span className="ar">→</span></a></div>
            </div>
            <div className="rv rv-d2" style={{ display: 'grid', gap: '16px', gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
              <img src="/assets/img/story-1.jpg" alt="A Dakahlia team member in branded uniform holding freshly picked green seedless grapes" style={{ borderRadius: 'var(--r)', gridRow: 'span 2', height: '100%', objectFit: 'cover' }} loading="lazy" />
              <img src="/assets/img/story-2.jpg" alt="Crates of freshly harvested potatoes at the edge of a Dakahlia field" style={{ borderRadius: 'var(--r)' }} loading="lazy" />
              <div style={{ borderTop: '2px solid var(--green)', paddingTop: '20px', alignSelf: 'end' }}>
                <div style={{ fontFamily: 'var(--f-display)', fontSize: '3.2rem', lineHeight: 1, color: 'var(--navy)' }}>100<span style={{ fontSize: '.5em', color: 'var(--green-600)' }}>+</span></div>
                <div style={{ fontSize: '10.5px', letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--steel)', marginTop: '10px' }}>{t('about.clientsCaption')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <p className="eyebrow eyebrow--light rv">{t('about.scaleEyebrow')}</p>
          <div className="scaleband rv rv-d1">
            {['s1', 's2', 's3', 's4'].map((s) => (
              <div className="scalestat" key={s}>
                <div className="scalestat__v">{t('about.scale.' + s + 'v')}</div>
                <div className="scalestat__k">{t('about.scale.' + s + 'k')}</div>
                <div className="scalestat__s">{t('about.scale.' + s + 's')}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--white">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">{t('about.visionEyebrow')}</p>
            <h2 className="h-lg">{t('about.visionHeading')}</h2>
            <p className="lead" style={{ marginTop: '20px' }}>{t('about.visionLead')}</p>
          </div>
          <div className="grid2 rv rv-d1" style={{ marginBottom: 'clamp(44px,5vw,68px)', alignItems: 'start' }}>
            <div>
              <p className="eyebrow">{t('about.visionLabel')}</p>
              <p className="lead" style={{ marginTop: '16px' }}>{t('about.visionText')}</p>
            </div>
            <div>
              <p className="eyebrow">{t('about.missionLabel')}</p>
              <p className="lead" style={{ marginTop: '16px' }}>{t('about.missionText')}</p>
            </div>
          </div>
          <div className="tilegrid rv rv-d1">
            {values.map((v) => (
              <div key={v} className="tile" style={{ padding: 'clamp(26px,3vw,38px)' }}>
                <div className="h-sm" style={{ color: 'var(--navy)', marginBottom: '12px' }}>{t('about.values.' + v)}</div>
                <p className="muted" style={{ fontSize: '14.5px' }}>{t('about.values.' + v + 'Desc')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow eyebrow--light">{t('about.timelineEyebrow')}</p>
            <h2 className="h-lg">{t('about.timelineHeading')}</h2>
          </div>
          <ol className="timeline rv rv-d1">
            {['m1', 'm2', 'm3', 'm4', 'm5'].map((m) => (
              <li className="tmile" key={m}>
                <div className="tmile__year">{t('about.timeline.' + m + '.year')}</div>
                <h3 className="tmile__title">{t('about.timeline.' + m + '.title')}</h3>
                <p className="tmile__desc">{t('about.timeline.' + m + '.desc')}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--parchment">
        <div className="wrap">
          <div className="grid2" style={{ alignItems: 'center' }}>
            <div className="rv">
              <p className="eyebrow">{t('about.teamEyebrow')}</p>
              <h2 className="h-lg">{t('about.teamHeading')}</h2>
              <p className="lead" style={{ marginTop: '22px' }}>{t('about.teamLead')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.teamP1')}</p>
              <p style={{ maxWidth: '56ch' }}>{t('about.teamP2')}</p>
            </div>
            <div className="rv rv-d2" style={{ position: 'relative' }}>
              <img src="/assets/img/people.jpg" alt="Dakahlia team members working together in the field" style={{ borderRadius: 'var(--r)', width: '100%', height: '100%', minHeight: '340px', objectFit: 'cover' }} loading="lazy" />
              <div style={{ position: 'absolute', insetInlineEnd: '24px', bottom: '22px', textShadow: '0 2px 20px rgba(0,0,0,.6)' }}>
                <div style={{ fontFamily: 'var(--f-display)', fontSize: '3.4rem', lineHeight: 1, color: 'var(--sand)' }}>{t('about.teamStatValue')}<span style={{ fontSize: '.5em' }}>+</span></div>
                <div style={{ fontSize: '10.5px', letterSpacing: '.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,.85)', marginTop: '8px' }}>{t('about.teamStatCaption')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--forest">
        <div className="wrap">
          <div className="ctaband" style={{ background: 'transparent', borderColor: 'var(--line-dark)' }}>
            <div>
              <p className="eyebrow eyebrow--light">{t('about.ctaEyebrow')}</p>
              <h2 className="h-md" style={{ color: '#fff' }}>{t('about.ctaHeading')}</h2>
            </div>
            <a className="btn btn--leaf" href={h('/contact/')}><span>{t('about.ctaButton')}</span> <span className="ar">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
