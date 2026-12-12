import { useLang } from '../i18n'
import { REVIEWS, CONTACTS } from '../data'
import Reveal from '../components/Reveal'

export default function About() {
  const { lang, t } = useLang()
  return (
    <section className="page">
      <div className="container">
        <Reveal><span className="eyebrow">360 Travel</span></Reveal>
        <Reveal><h1 className="section-title">{t('about.title')}</h1></Reveal>
        <Reveal><p className="section-sub">{t('about.lead')}</p></Reveal>

        <div className="about-cols">
          <Reveal><p>{t('about.p1')}</p></Reveal>
          <Reveal delay={100}><p>{t('about.p2')}</p></Reveal>
        </div>

        <Reveal className="about-stats">
          <div className="b"><span className="n">2010</span><span className="t">{lang === 'ru' ? 'год основания' : 'asos solingan yil'}</span></div>
          <div className="b"><span className="n">50 000+</span><span className="t">{t('stat.clients')}</span></div>
          <div className="b"><span className="n">30+</span><span className="t">{t('stat.dest')}</span></div>
          <div className="b"><span className="n">4.9</span><span className="t">{t('stat.rating')}</span></div>
        </Reveal>

        <Reveal as="h2" className="sub-title">{t('sec.reviews')}</Reveal>
        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 100} className="review-card">
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none"><path d="M0 20V11.4C0 4.9 3.8 1.2 10.4 0l1.2 3.2C7.6 4.4 6 6.6 5.9 9H11v11H0zm15 0V11.4C15 4.9 18.8 1.2 25.4 0l.6 3.2c-3.9 1.2-5.6 3.4-5.7 5.8H26v11H15z" fill="#ff5a3c" opacity=".45" /></svg>
              <p>{r.text[lang]}</p>
              <span className="review-name">{r.name}</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="center-link">
          <a className="btn btn-ghost" href={CONTACTS.tgChannel} target="_blank" rel="noreferrer">
            {lang === 'ru' ? 'Наш Telegram-канал' : 'Telegram kanalimiz'}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
