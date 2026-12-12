import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { LanguageProvider, ModalProvider, useLang } from './i18n'
import Nav from './components/Nav'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'
import ChatWidget from './components/ChatWidget'
import Home from './pages/Home'
import Tours from './pages/Tours'
import Country from './pages/Country'
import Visa from './pages/Visa'
import About from './pages/About'
import Contacts from './pages/Contacts'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  const { t } = useLang()
  return (
    <section className="page center-page">
      <div className="container">
        <h1 className="section-title">404</h1>
        <p className="section-sub">{t('misc.notfound')}</p>
        <Link to="/" className="btn btn-gold">{t('misc.back')}</Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ModalProvider>
        <ScrollToTop />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/country/:slug" element={<Country />} />
            <Route path="/visa" element={<Visa />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BookingModal />
        <ChatWidget />
      </ModalProvider>
    </LanguageProvider>
  )
}
