import { useLang } from '../i18n'
import { CONTACTS } from '../data'
import Reveal from '../components/Reveal'

const ITEMS = [
  { key: 'contacts.address', v: lang => CONTACTS.address[lang], icon: <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" stroke="#ff5a3c" strokeWidth="2" /> },
  {
    key: 'contacts.phone',
    v: (
      <>
        <a href={`tel:${CONTACTS.phone1.replace(/\s/g, '')}`}>{CONTACTS.phone1}</a><br />
        <a href={`tel:${CONTACTS.phone2.replace(/\s/g, '')}`}>{CONTACTS.phone2}</a>
      </>
    ),
    icon: <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="#ff5a3c" strokeWidth="2" />,
  },
  { key: 'contacts.hours', v: t => t('contacts.hours.v'), icon: <><circle cx="12" cy="12" r="9" stroke="#ff5a3c" strokeWidth="2" /><path d="M12 7v5l3 3" stroke="#ff5a3c" strokeWidth="2" strokeLinecap="round" /></> },
  { key: 'contacts.email', v: <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>, icon: <><rect x="3" y="5" width="18" height="14" rx="2" stroke="#ff5a3c" strokeWidth="2" /><path d="M3 7l9 6 9-6" stroke="#ff5a3c" strokeWidth="2" /></> },
]

export default function Contacts() {
  const { lang, t } = useLang()
  return (
    <section className="page">
      <div className="container">
        <Reveal><span className="eyebrow">360 Travel</span></Reveal>
        <Reveal><h1 className="section-title">{t('contacts.title')}</h1></Reveal>
        <Reveal><p className="section-sub">{t('contacts.sub')}</p></Reveal>

        <div className="contacts-grid">
          <Reveal>
            <div className="contact-list">
              {ITEMS.map(it => (
                <div className="contact-item" key={it.key}>
                  <div className="ico">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">{it.icon}</svg>
                  </div>
                  <div>
                    <div className="l">{t(it.key)}</div>
                    <div className="v">{typeof it.v === 'function' ? it.v(t) : it.v}</div>
                  </div>
                </div>
              ))}
              <div className="contact-item">
                <div className="ico">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 4L3 11l7 3 3 7 3-8 8-9z" stroke="#ff5a3c" strokeWidth="2" strokeLinejoin="round" /></svg>
                </div>
                <div>
                  <div className="l">Telegram</div>
                  <div className="v">
                    <a href={CONTACTS.tg} target="_blank" rel="noreferrer">{t('cta.tg')}</a> · <a href={CONTACTS.tgChannel} target="_blank" rel="noreferrer">{lang === 'ru' ? 'канал' : 'kanal'}</a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="map-wrap">
            <iframe
              title="360 Travel on map"
              src={`https://www.google.com/maps?q=${CONTACTS.coords}&z=16&hl=${lang}&output=embed`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
