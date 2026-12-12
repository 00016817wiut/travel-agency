import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { CONTACTS } from '../data'
import Logo from './Logo'

const NAV = [
  { to: '/', key: 'nav.home' },
  { to: '/tours', key: 'nav.tours' },
  { to: '/visa', key: 'nav.visa' },
  { to: '/about', key: 'nav.about' },
  { to: '/contacts', key: 'nav.contacts' },
]

export default function Footer() {
  const { t, lang } = useLang()
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-tag">{t('footer.tag')}</p>
        </div>
        <nav className="footer-nav">
          {NAV.map(l => <Link key={l.to} to={l.to}>{t(l.key)}</Link>)}
        </nav>
        <div className="footer-contacts">
          <a href={`tel:${CONTACTS.phone1.replace(/\s/g, '')}`}>{CONTACTS.phone1}</a>
          <a href={`tel:${CONTACTS.phone2.replace(/\s/g, '')}`}>{CONTACTS.phone2}</a>
          <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a>
        </div>
        <div className="footer-soc">
          <a href={CONTACTS.tg} target="_blank" rel="noreferrer">Telegram</a>
          <a href={CONTACTS.tgChannel} target="_blank" rel="noreferrer">{lang === 'ru' ? 'Наш канал' : 'Kanalimiz'}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 360 Travel. {lang === 'ru' ? 'Все права защищены.' : 'Barcha huquqlar himoyalangan.'}</span>
        <span className="footer-addr">{CONTACTS.address[lang]}</span>
      </div>
    </footer>
  )
}
