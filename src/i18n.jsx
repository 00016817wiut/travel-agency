import { createContext, useContext, useEffect, useState } from 'react'
import { YEARS } from './data'

const DICT = {
  ru: {
    'nav.home': 'Главная', 'nav.tours': 'Туры', 'nav.visa': 'Визы', 'nav.about': 'О компании', 'nav.contacts': 'Контакты',
    'cta.book': 'Подобрать тур', 'cta.more': 'Подробнее', 'cta.tg': 'Написать менеджеру',
    'hero.tag': 'Турагентство в Ташкенте · с 2010 года',
    'hero.t1': 'Туры из Ташкента', 'hero.t2': 'по всему миру',
    'hero.sub': 'Подберём тур под ваш бюджет: пляжи Турции, бунгало на Мальдивах, Европа и круизы. Визы и документы берём на себя.',
    'stat.years': 'лет на рынке', 'stat.clients': 'счастливых туристов', 'stat.dest': 'направлений', 'stat.rating': 'средний рейтинг',
    'sec.popular': 'Популярные направления', 'sec.popular.sub': 'Проверенные маршруты этого сезона — с ценами и датами вылетов.',
    'sec.all': 'Все направления', 'sec.all.sub': 'Более 30 стран: Европа, Азия, Ближний Восток и морские круизы.',
    'sec.why': 'Почему 360 Travel', 'sec.why.sub': '{years} лет работаем так, чтобы вы возвращались снова.',
    'sec.reviews': 'Отзывы туристов', 'sec.reviews.sub': 'Реальные истории наших клиентов.',
    'sec.cruise': 'Морские круизы', 'cta.all': 'Смотреть все направления',
    'form.title': 'Заявка на подбор тура', 'form.name': 'Ваше имя', 'form.phone': 'Телефон',
    'form.country': 'Направление', 'form.date': 'Дата поездки', 'form.from': 'с', 'form.to': 'по',
    'form.adults': 'Взрослых', 'form.kids': 'Детей (2–12)', 'form.hotel': 'Класс отеля', 'form.comment': 'Комментарий',
    'form.send': 'Отправить заявку', 'form.note': 'Менеджер свяжется с вами в течение 10 минут.',
    'form.ok': 'Заявка отправлена!', 'form.ok.text': 'Спасибо! Администратор перезвонит для подтверждения.',
    'chat.tab': 'Напишите нам!', 'chat.title': 'Напишите нам!',
    'chat.hello': 'Оставьте ваш номер телефона и сообщение — и мы обязательно ответим!',
    'chat.placeholder': 'Введите сообщение...', 'chat.phone': 'Ваш номер телефона',
    'chat.send': 'Отправить', 'chat.ok': 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    'chat.tg': 'Или напишите в Telegram',
    'country.desc.temp': 'Отдых и экскурсионные программы по {name}. Перелёт, отель, трансфер и страховка — всё организуем под ключ.',
    'country.includes': 'Что входит в тур', 'country.tours': 'Популярные туры', 'country.nights': 'ночей',
    'inc.flight': 'Перелёт', 'inc.hotel': 'Отель', 'inc.transfer': 'Трансфер', 'inc.insurance': 'Страховка', 'inc.meals': 'Питание',
    'tour.beach': 'Отдых на курортах', 'tour.excursion': 'Экскурсионный тур', 'tour.lux': 'Всё включено',
    'visa.title': 'Визы и документы', 'visa.shengen': 'Шенгенская виза', 'visa.free': 'Безвизовые страны',
    'visa.shengen.d': 'Консультация по шенгену — только в офисе, с профессиональным оператором. Разберём анкету, документы и запишем на подачу.',
    'visa.consult': 'Консультация — 300 000 UZS (30 минут)',
    'visa.free.d': 'Для граждан Узбекистана доступен безвизовый въезд в эти страны. Правила могут меняться — уточняйте актуальные условия у менеджера.',
    'visa.order': 'Порядок работы', 'visa.s1': 'Консультация и оценка шансов', 'visa.s2': 'Подготовка анкеты и документов', 'visa.s3': 'Запись на подачу и тренировка собеседования', 'visa.s4': 'Сопровождение до получения визы',
    'about.title': 'О компании 360 Travel', 'about.lead': 'Мы работаем на туристическом рынке с 2010 года. За это время помогли более чем 50 000 путешественников — и почти половина возвращается к нам снова.',
    'about.p1': 'Индивидуальный подход: квалифицированные менеджеры подбирают тур, отель и авиарейс с учётом всех пожеланий и возможностей клиентов.',
    'about.p2': 'Мы предоставляем информацию без преувеличений: честно рассказываем о плюсах и минусах каждого направления. Так мы заслужили доверие клиентов.',
    'contacts.title': 'Контакты', 'contacts.sub': 'Приезжайте в офис или напишите — ответим быстрее.',
    'contacts.address': 'Адрес', 'contacts.phone': 'Телефоны', 'contacts.hours': 'График работы', 'contacts.hours.v': 'Пн–Пт: 10:00–19:00 · Сб: 10:00–15:00', 'contacts.email': 'E-mail', 'contacts.map': 'Мы на карте',
    'footer.tag': 'Горящие туры из Узбекистана по всему миру',
    'lang': 'Язык сайта', 'misc.notfound': 'Страница не найдена', 'misc.back': 'На главную',
    'currency': 'за тур',
  },
  uz: {
    'nav.home': 'Bosh sahifa', 'nav.tours': 'Turlar', 'nav.visa': 'Vizalar', 'nav.about': 'Biz haqimizda', 'nav.contacts': 'Kontaktlar',
    'cta.book': 'Tur tanlash', 'cta.more': "Batafsil", 'cta.tg': "Menejerga yozish",
    'hero.tag': "Toshkentdagi sayyohlik agentlik · 2010-yildan",
    'hero.t1': 'Toshkentdan turlar', 'hero.t2': "butun dunyo bo'ylab",
    'hero.sub': "Byudjetingizga mos tur tanlaymiz: Turkiya plyajlari, Maldiv bungalolari, Yevropa va kruizlar. Viza va hujjatlarni biz o'z zimamizga olamiz.",
    'stat.years': 'yil bozorda', 'stat.clients': 'baxtli sayyoh', 'stat.dest': 'yo‘nalish', 'stat.rating': 'o‘rtacha reyting',
    'sec.popular': 'Mashhur yo‘nalishlar', 'sec.popular.sub': 'Bu mavsumning sinovdan o‘tgan marshrutlari — narx va uchish sanalari bilan.',
    'sec.all': 'Barcha yo‘nalishlar', 'sec.all.sub': "30 dan ortiq mamlakat: Yevropa, Osiyo, Yaqin Sharq va dengiz kruizlari.",
    'sec.why': 'Nega 360 Travel', 'sec.why.sub': "{years} yil shu tarzda ishlaymiz — mijozlar yana qaytib keladi.",
    'sec.reviews': 'Sayyohlar fikrlari', 'sec.reviews.sub': 'Mijozlarimizning haqiqiy hikoyalari.',
    'sec.cruise': 'Dengiz kruizlari', 'cta.all': 'Barcha yo‘nalishlarni ko‘rish',
    'form.title': 'Tur tanlash uchun ariza', 'form.name': 'Ismingiz', 'form.phone': 'Telefon',
    'form.country': 'Yo‘nalish', 'form.date': 'Safar sanasi', 'form.from': 'dan', 'form.to': 'gacha',
    'form.adults': 'Kattalar', 'form.kids': 'Bolalar (2–12)', 'form.hotel': 'Mehmonxona klassi', 'form.comment': 'Izoh',
    'form.send': 'Ariza yuborish', 'form.note': 'Menejer 10 daqiqa ichida bog‘lanadi.',
    'form.ok': 'Ariza yuborildi!', 'form.ok.text': 'Rahmat! Administrator tasdiqlash uchun qo‘ng‘iroq qiladi.',
    'chat.tab': 'Bizga yozing!', 'chat.title': 'Bizga yozing!',
    'chat.hello': 'Telefon raqamingiz va xabaringizni qoldiring — albatta javob beramiz!',
    'chat.placeholder': 'Xabar yozing...', 'chat.phone': 'Telefon raqamingiz',
    'chat.send': 'Yuborish', 'chat.ok': 'Rahmat! Tez orada siz bilan bog‘lanamiz.',
    'chat.tg': 'Yoki Telegramda yozing',
    'country.desc.temp': '{name} bo‘ylab dam olish va ekskursiya dasturlari. Parvoz, mehmonxona, transfer va sug‘urta — hammasini to‘liq tashkil qilamiz.',
    'country.includes': 'Turga nima kiradi', 'country.tours': 'Mashhur turlar', 'country.nights': 'kecha',
    'inc.flight': 'Parvoz', 'inc.hotel': 'Mehmonxona', 'inc.transfer': 'Transfer', 'inc.insurance': 'Sug‘urta', 'inc.meals': 'Ovqat',
    'tour.beach': 'Kurortlarda dam olish', 'tour.excursion': 'Ekskursiya tur', 'tour.lux': 'Hammasi kiradi',
    'visa.title': 'Vizalar va hujjatlar', 'visa.shengen': 'Shengen vizasi', 'visa.free': 'Vizasiz mamlakatlar',
    'visa.shengen.d': "Shengen bo'yicha maslahat — faqat ofisda, tajribali operator bilan. Anketani, hujjatlarni ko'rib chiqamiz va topshirishga yozamiz.",
    'visa.consult': 'Maslahat — 300 000 UZS (30 daqiqa)',
    'visa.free.d': "O'zbekiston fuqarolari bu mamlakatlarga vizasiz kirishlari mumkin. Qoidalar o'zgarishi mumkin — dolzarb shartlarni menejerdan so'rang.",
    'visa.order': 'Ish tartibi', 'visa.s1': 'Maslahat va imkoniyatlarni baholash', 'visa.s2': 'Anketa va hujjatlarni tayyorlash', 'visa.s3': "Topshirishga yozilish va suhbatga tayyorlash", 'visa.s4': 'Viza olinguncha hamrohlik',
    'about.title': '360 Travel kompaniyasi haqida', 'about.lead': '2010-yildan buyon sayyohlik bozorida ishlaymiz. Bu vaqt ichida 50 000 dan ortiq sayyohga yordam berdik — ularning deyarli yarmi yana qaytadi.',
    'about.p1': 'Individual yondashuv: malakali menejerlar mijoz istaklari va imkoniyatlarini hisobga olib tur, mehmonxona va parvozni tanlaydi.',
    'about.p2': "Ma'lumotni ko'paytirmasdan beramiz: har bir yo'nalishning ijobiy va salbiy tomonlarini halol aytamiz. Shu tufayli mijozlar ishonchini qozondik.",
    'contacts.title': 'Kontaktlar', 'contacts.sub': 'Ofisga keling yoki yozing — tez javob beramiz.',
    'contacts.address': 'Manzil', 'contacts.phone': 'Telefonlar', 'contacts.hours': 'Ish vaqti', 'contacts.hours.v': 'Du–Ju: 10:00–19:00 · Shan: 10:00–15:00', 'contacts.email': 'E-pochta', 'contacts.map': 'Xaritada biz',
    'footer.tag': "O'zbekistondan butun dunyo bo'ylab arzon turlar",
    'lang': 'Sayt tili', 'misc.notfound': 'Sahifa topilmadi', 'misc.back': 'Bosh sahifaga',
    'currency': 'tur uchun',
  },
}

const LangCtx = createContext()
const ModalCtx = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'uz' ? 'uz' : 'ru' } catch { return 'ru' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* storage недоступен */ }
  }, [lang])
  const t = key => (DICT[lang][key] ?? key).replace('{years}', YEARS)
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

export function ModalProvider({ children }) {
  const [booking, setBooking] = useState(null) // null | { country?: slug }
  const openBooking = (country) => setBooking({ country: country || '' })
  const closeBooking = () => setBooking(null)
  return <ModalCtx.Provider value={{ booking, openBooking, closeBooking }}>{children}</ModalCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
export const useBooking = () => useContext(ModalCtx)
