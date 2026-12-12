import { useLang, useBooking } from '../i18n'
import { VISA_FREE, COUNTRIES } from '../data'
import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'

export default function Visa() {
  const { lang, t } = useLang()
  const { openBooking } = useBooking()
  const free = VISA_FREE.map(s => COUNTRIES.find(c => c.slug === s)).filter(Boolean)
  const steps = ['visa.s1', 'visa.s2', 'visa.s3', 'visa.s4']

  return (
    <section className="page">
      <div className="container">
        <Reveal><span className="eyebrow">360 Travel</span></Reveal>
        <Reveal><h1 className="section-title">{t('visa.title')}</h1></Reveal>

        <div className="visa-grid">
          <Reveal className="visa-card">
            <h2>{t('visa.shengen')}</h2>
            <p>{t('visa.shengen.d')}</p>
            <div className="visa-price">{t('visa.consult')}</div>
            <ol className="visa-steps">
              {steps.map((s, i) => <li key={s}><b>{i + 1}.</b> {t(s)}</li>)}
            </ol>
            <button className="btn btn-gold" onClick={() => openBooking()}>{t('cta.book')}</button>
          </Reveal>

          <Reveal delay={120} className="visa-card">
            <h2>{t('visa.free')}</h2>
            <p>{t('visa.free.d')}</p>
            <div className="chips">
              {free.map(c => (
                <Link key={c.slug} to={`/country/${c.slug}`} className="chip chip-link">
                  {c.name[lang] || c.name.ru}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
