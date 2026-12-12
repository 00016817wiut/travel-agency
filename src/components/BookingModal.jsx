import { useEffect, useRef } from 'react'
import { useLang, useBooking } from '../i18n'
import { COUNTRIES, CONTACTS } from '../data'

export default function BookingModal() {
  const { lang, t } = useLang()
  const { booking, closeBooking } = useBooking()
  const overlay = useRef(null)

  useEffect(() => {
    if (!booking) return
    document.body.style.overflow = 'hidden'
    const onKey = e => e.key === 'Escape' && closeBooking()
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [booking, closeBooking])

  if (!booking) return null

  const onSubmit = e => {
    e.preventDefault()
    overlay.current.querySelector('.bm-form').style.display = 'none'
    overlay.current.querySelector('.bm-success').style.display = 'block'
  }

  return (
    <div className="modal-overlay" ref={overlay} onMouseDown={e => e.target === overlay.current && closeBooking()}>
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={closeBooking} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>

        <form className="bm-form" onSubmit={onSubmit}>
          <h3>{t('form.title')}</h3>
          <div className="field">
            <label>{t('form.name')}</label>
            <input name="name" type="text" placeholder={lang === 'ru' ? 'Александр' : 'Aleksandr'} required />
          </div>
          <div className="field">
            <label>{t('form.phone')}</label>
            <input name="phone" type="tel" placeholder="+998 (__) ___-__-__" pattern="[\d\s()+\-]{10,}" required />
          </div>
          <div className="field">
            <label>{t('form.country')}</label>
            <select name="country" defaultValue={booking.country || ''}>
              <option value="" disabled>{lang === 'ru' ? 'Выберите страну' : "Mamlakatni tanlang"}</option>
              {COUNTRIES.map(c => (
                <option key={c.slug} value={c.slug}>{c.name[lang] || c.name.ru}</option>
              ))}
            </select>
          </div>
          <div className="bm-row">
            <div className="field">
              <label>{t('form.date')} — {t('form.from')}</label>
              <input name="from" type="date" required />
            </div>
            <div className="field">
              <label>{t('form.to')}</label>
              <input name="to" type="date" required />
            </div>
          </div>
          <div className="bm-row">
            <div className="field">
              <label>{t('form.adults')}</label>
              <input name="adults" type="number" min="1" max="12" defaultValue="2" />
            </div>
            <div className="field">
              <label>{t('form.kids')}</label>
              <input name="kids" type="number" min="0" max="8" defaultValue="0" />
            </div>
          </div>
          <div className="field">
            <label>{t('form.hotel')}</label>
            <select name="hotel">
              <option>3 ★</option><option>4 ★</option><option>5 ★</option>
            </select>
          </div>
          <button type="submit" className="btn btn-gold" style={{ marginTop: 6 }}>{t('form.send')}</button>
          <p className="form-note">{t('form.note')}</p>
        </form>

        <div className="bm-success" style={{ display: 'none' }}>
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <circle cx="28" cy="28" r="26" stroke="#d4a24c" strokeWidth="3" />
            <path d="M17 29l8 8 14-16" stroke="#d4a24c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>{t('form.ok')}</h3>
          <p>{t('form.ok.text')}</p>
          <a className="btn btn-ghost" href={CONTACTS.tg} target="_blank" rel="noreferrer">{t('cta.tg')}</a>
        </div>
      </div>
    </div>
  )
}
