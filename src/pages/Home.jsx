import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useBooking } from '../i18n'
import { POPULAR, COUNTRIES, REVIEWS, WHY, CONTACTS, YEARS } from '../data'
import CountryCard from '../components/CountryCard'
import Reveal from '../components/Reveal'
import SmartImg from '../components/SmartImg'

// Three.js тяжёлый (~700 КБ) — грузим глобус отдельным чанком, чтобы текст появлялся сразу
const GlobeScene = lazy(() => import('../components/GlobeScene'))

export default function Home() {
  const { lang, t } = useLang()
  const { openBooking } = useBooking()

  const popular = POPULAR.map(s => COUNTRIES.find(c => c.slug === s))

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">{t('hero.tag')}</span>
            <h1>{t('hero.t1')}<br /><em>{t('hero.t2')}</em></h1>
            <p className="lead">{t('hero.sub')}</p>
            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => openBooking()}>{t('cta.book')}</button>
              <Link to="/tours" className="btn btn-ghost">{t('cta.all')}</Link>
            </div>
            <div className="hero-stats">
              <div className="b"><span className="n">{YEARS}</span><span className="t">{t('stat.years')}</span></div>
              <div className="b"><span className="n">50 000+</span><span className="t">{t('stat.clients')}</span></div>
              <div className="b"><span className="n">30+</span><span className="t">{t('stat.dest')}</span></div>
              <div className="b"><span className="n">4.9</span><span className="t">{t('stat.rating')}</span></div>
            </div>
          </div>
          <div className="hero-globe">
            <Suspense fallback={null}><GlobeScene /></Suspense>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[...COUNTRIES.map(c => c.name[lang] || c.name.ru), ...COUNTRIES.map(c => c.name[lang] || c.name.ru)].map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </div>
      </div>

      {/* POPULAR */}
      <section>
        <div className="container">
          <Reveal><span className="eyebrow">{lang === 'ru' ? 'Сезон 2026' : '2026 mavsum'}</span></Reveal>
          <Reveal><h2 className="section-title">{t('sec.popular')}</h2></Reveal>
          <Reveal><p className="section-sub">{t('sec.popular.sub')}</p></Reveal>
          <div className="cards popular-cards">
            {popular.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 100}><CountryCard country={c} /></Reveal>
            ))}
          </div>
          <Reveal className="center-link">
            <Link to="/tours" className="btn btn-ghost">{t('cta.all')}</Link>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="alt">
        <div className="container">
          <Reveal><span className="eyebrow">360 Travel</span></Reveal>
          <Reveal><h2 className="section-title">{t('sec.why')}</h2></Reveal>
          <Reveal><p className="section-sub">{t('sec.why.sub')}</p></Reveal>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <Reveal key={w.n} delay={(i % 2) * 100} className="why-item">
                <div className="n">{w.n}</div>
                <h3>{w[lang].t}</h3>
                <p>{w[lang].d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CRUISE BANNER */}
      <section className="container">
        <Reveal className="cruise-banner">
          <div className="cruise-body">
            <span className="eyebrow">{t('sec.cruise')}</span>
            <h2 className="section-title">{lang === 'ru' ? 'Каюта вместо отеля' : 'Kabina mexmonxona o‘rniga'}</h2>
            <p>{lang === 'ru'
              ? 'Круизы по Средиземному морю и Персидскому заливу. Подберём каюту под ваш бюджет.'
              : "O'rta dengiz va Fors ko'rfazi bo'ylab kruizlar. Byudjetingizga mos kabinani tanlaymiz."}</p>
            <button className="btn btn-gold" onClick={() => openBooking()}>{t('cta.book')}</button>
          </div>
        </Reveal>
      </section>

      {/* REVIEWS */}
      <section>
        <div className="container">
          <Reveal><h2 className="section-title">{t('sec.reviews')}</h2></Reveal>
          <Reveal><p className="section-sub">{t('sec.reviews.sub')}</p></Reveal>
          <div className="reviews-grid">
            {REVIEWS.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 100} className="review-card">
                <svg width="26" height="20" viewBox="0 0 26 20" fill="none"><path d="M0 20V11.4C0 4.9 3.8 1.2 10.4 0l1.2 3.2C7.6 4.4 6 6.6 5.9 9H11v11H0zm15 0V11.4C15 4.9 18.8 1.2 25.4 0l.6 3.2c-3.9 1.2-5.6 3.4-5.7 5.8H26v11H15z" fill="#ff5a3c" opacity=".45" /></svg>
                <p>{r.text[lang]}</p>
                <span className="review-name">{r.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="alt">
        <div className="container cta-block">
          <Reveal><h2 className="section-title">{lang === 'ru' ? 'Куда полетим?' : 'Qayerga uchamiz?'}</h2></Reveal>
          <Reveal><p className="section-sub">{lang === 'ru' ? 'Оставьте заявку — подберём вариант под ваш бюджет и даты за 10 минут.' : "Ariza qoldiring — byudjet va sanalaringizga mos variantni 10 daqiqada tanlab beramiz."}</p></Reveal>
          <Reveal className="cta-actions">
            <button className="btn btn-gold" onClick={() => openBooking()}>{t('cta.book')}</button>
            <a className="btn btn-ghost" href={CONTACTS.tg} target="_blank" rel="noreferrer">{t('cta.tg')}</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
