import { Link, useParams, Navigate } from 'react-router-dom'
import { useLang, useBooking } from '../i18n'
import { COUNTRIES } from '../data'
import Reveal from '../components/Reveal'
import SmartImg from '../components/SmartImg'

const TOUR_TEMPLATES = [
  { key: 'tour.beach', nights: 7, k: 1 },
  { key: 'tour.excursion', nights: 5, k: 1.35 },
  { key: 'tour.lux', nights: 10, k: 1.9 },
]

export default function Country() {
  const { slug } = useParams()
  const { lang, t } = useLang()
  const { openBooking } = useBooking()

  const c = COUNTRIES.find(x => x.slug === slug)
  if (!c) return <Navigate to="/tours" replace />

  const name = c.name[lang] || c.name.ru
  const desc = c.desc?.[lang] || t('country.desc.temp').replace('{name}', name)
  const includes = ['inc.flight', 'inc.hotel', 'inc.transfer', 'inc.insurance', 'inc.meals']
  const others = COUNTRIES.filter(x => x.region === c.region && x.slug !== c.slug).slice(0, 3)

  return (
    <>
      <section className="country-hero">
        <SmartImg src={c.img} alt={name} className="country-img" />
        <div className="country-hero-body container">
          <Reveal><span className="eyebrow">{t('nav.tours')}</span></Reveal>
          <Reveal as="h1" className="country-name">{name}</Reveal>
          <Reveal><p className="country-price">{c.price}</p></Reveal>
          <Reveal className="country-actions">
            <button className="btn btn-gold" onClick={() => openBooking(c.slug)}>{t('cta.book')}</button>
            <Link to="/tours" className="btn btn-ghost">{t('nav.tours')} →</Link>
          </Reveal>
        </div>
      </section>

      <section className="page">
        <div className="container country-body">
          <Reveal><p className="country-desc">{desc}</p></Reveal>

          <Reveal as="h2" className="sub-title">{t('country.includes')}</Reveal>
          <Reveal className="chips">
            {includes.map(k => <span className="chip" key={k}>✓ {t(k)}</span>)}
          </Reveal>

          <Reveal as="h2" className="sub-title">{t('country.tours')}</Reveal>
          <div className="cards">
            {TOUR_TEMPLATES.map((tp, i) => (
              <Reveal key={tp.key} delay={i * 100} className="tour-card">
                <h3>{t(tp.key)}</h3>
                <p>{tp.nights} {t('country.nights')}</p>
                <div className="tour-price">{c.price.replace(/[\d.]+/, n => Math.round(parseFloat(n) * tp.k))}</div>
                <button className="btn btn-gold" onClick={() => openBooking(c.slug)}>{t('cta.book')}</button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <Reveal as="h2" className="section-title">{lang === 'ru' ? 'Похожие направления' : "O'xshash yo'nalishlar"}</Reveal>
          <div className="cards">
            {others.map(o => (
              <Reveal key={o.slug}>
                <Link to={`/country/${o.slug}`} className="mini-card">
                  <SmartImg src={o.img} alt={o.name[lang] || o.name.ru} className="mini-img" />
                  <div>
                    <h3>{o.name[lang] || o.name.ru}</h3>
                    <span>{o.price}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
