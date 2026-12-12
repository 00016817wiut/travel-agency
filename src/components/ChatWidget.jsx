import { useState } from 'react'
import { useLang } from '../i18n'
import { CONTACTS } from '../data'

export default function ChatWidget() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = e => {
    e.preventDefault()
    setSent(true)
  }

  const close = () => {
    setOpen(false)
    setTimeout(() => setSent(false), 400)
  }

  return (
    <>
      <button className={`chat-tab ${open ? 'hidden' : ''}`} onClick={() => setOpen(true)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        {t('chat.tab')}
      </button>

      <div className={`chat-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="chat-head">
          <h4>{t('chat.title')}</h4>
          <button className="chat-close" onClick={close} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <div className="chat-body">
          <div className="chat-bubble">{t('chat.hello')}</div>
          {sent ? (
            <div className="chat-success">
              <svg width="44" height="44" viewBox="0 0 56 56" fill="none">
                <circle cx="28" cy="28" r="26" stroke="#00b8c8" strokeWidth="3" />
                <path d="M17 29l8 8 14-16" stroke="#00b8c8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p>{t('chat.ok')}</p>
              <a href={CONTACTS.tg} target="_blank" rel="noreferrer" className="chat-tg">{t('chat.tg')}</a>
            </div>
          ) : (
            <form className="chat-form" onSubmit={submit}>
              <textarea className="chat-input" placeholder={t('chat.placeholder')} required />
              <div className="chat-row">
                <input type="tel" placeholder={t('chat.phone')} pattern="[\d\s()+\-]{10,}" required />
                <button className="chat-send" type="submit" aria-label={t('chat.send')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
