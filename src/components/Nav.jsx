import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useLang, useBooking } from '../i18n'
import { CONTACTS } from '../data'
import Logo from './Logo'

const LINKS = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/tours', key: 'nav.tours' },
  { to: '/visa', key: 'nav.visa' },
  { to: '/about', key: 'nav.about' },
  { to: '/contacts', key: 'nav.contacts' },
]

export default function Nav() {
  const { lang, setLang, t } = useLang()
  const { openBooking } = useBooking()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" onClick={close}><Logo /></Link>
        <nav className="nav-links">
          {LINKS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.end}>{t(l.key)}</NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <div className="lang-switch" role="group" aria-label={t('lang')}>
            {['ru', 'uz'].map(l => (
              <button
                key={l}
                className={lang === l ? 'active' : ''}
                onClick={() => setLang(l)}
              >{l.toUpperCase()}</button>
            ))}
          </div>
          <a href={`tel:${CONTACTS.phone1.replace(/\s/g, '')}`} className="nav-phone">{CONTACTS.phone1}</a>
          <button className="btn btn-gold nav-cta" onClick={() => openBooking()}>{t('cta.book')}</button>
          <button
            className={`nav-burger ${open ? 'active' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          ><span /><span /><span /></button>
        </div>
      </div>
      <div className={`nav-panel ${open ? 'open' : ''}`}>
        {LINKS.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={close}>{t(l.key)}</NavLink>
        ))}
        <a className="nav-panel-phone" href={`tel:${CONTACTS.phone1.replace(/\s/g, '')}`} onClick={close}>
          {CONTACTS.phone1}
        </a>
        <button className="btn btn-gold" onClick={() => { close(); openBooking() }}>{t('cta.book')}</button>
      </div>
    </header>
  )
}
