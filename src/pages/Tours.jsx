import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { COUNTRIES, REGIONS } from '../data'
import CountryCard from '../components/CountryCard'
import Reveal from '../components/Reveal'

export default function Tours() {
  const { lang, t } = useLang()
  const [region, setRegion] = useState('asia')

  const list = COUNTRIES.filter(c => c.region === region)

  return (
    <section className="page">
      <div className="container">
        <Reveal><span className="eyebrow">360 Travel</span></Reveal>
        <Reveal><h1 className="section-title">{t('sec.all')}</h1></Reveal>
        <Reveal><p className="section-sub">{t('sec.all.sub')}</p></Reveal>

        <Reveal className="region-tabs">
          {Object.entries(REGIONS).map(([key, label]) => (
            <button
              key={key}
              className={`tab ${region === key ? 'active' : ''}`}
              onClick={() => setRegion(key)}
            >{label[lang]}</button>
          ))}
        </Reveal>

        <div className="cards">
          {list.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 80}><CountryCard country={c} /></Reveal>
          ))}
        </div>

        <Reveal className="cruise-note">
          <div>
            <h3>{t('sec.cruise')}</h3>
            <p>{lang === 'ru'
              ? 'Морские круизы по Средиземному морю и Персидскому заливу — от внутренних кают до люксов с балконом.'
              : "O'rta dengiz va Fors ko'rfazi bo'ylab kruizlar — ichki kabinadan balkonli lyuksagacha."}</p>
          </div>
          <Link to="/contacts" className="btn btn-gold">{t('cta.book')}</Link>
        </Reveal>
      </div>
    </section>
  )
}
