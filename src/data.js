const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=70`

const IMG = {
  paris: U('photo-1502602898657-3e91760cbb34'),
  venice: U('photo-1523906834658-6e24ef2386f9'),
  alps: U('photo-1464822759023-fed622ff2c3b'),
  caucasus: U('photo-1506905925346-21bda4d32df4'),
  istanbul: U('photo-1541432901042-0d8727056d5d'),
  thailand: U('photo-1552465011-b4e21bf6e79a'),
  bali: U('photo-1537996194471-e657df975ab4'),
  maldives: U('photo-1514282401047-d79a71a590e8'),
  dubai: U('photo-1512453979798-5ea266f8880c'),
  taj: U('photo-1564507592333-c60657eea523'),
  wall: U('photo-1508804185872-d7badad00f7d'),
  singapore: U('photo-1525625293386-3f8f99389edd'),
  pyramid: U('photo-1503177119275-0aa32b3a9368'),
  city: U('photo-1477959858617-67f85cf4f1df'),
  beach: U('photo-1507525428034-b723cf961d3e'),
}

export const HERO_IMG = IMG.beach

export const REGIONS = {
  europe: { ru: 'Европа', uz: 'Yevropa' },
  asia: { ru: 'Азия', uz: 'Osiyo' },
  'middle-east': { ru: 'Ближний Восток', uz: 'Yaqin Sharq' },
}

export const COUNTRIES = [
  { slug: 'turkey', region: 'asia', price: 'от 320 €', img: IMG.istanbul, name: { ru: 'Турция', uz: 'Turkiya' }, desc: { ru: 'Пляжный отдых на курортах Анталии и Кемера, экскурсии по Стамбулу и Каппадокии.', uz: "Antaliya va Kemer kurortlarida plyaj dam olishi, Istanbul va Kapadokiya bo'ylab ekskursiyalar." } },
  { slug: 'thailand', region: 'asia', price: 'от 330 €', img: IMG.thailand, name: { ru: 'Таиланд', uz: 'Tailand' }, desc: { ru: 'Пхукет и Паттайя, острова Андаманского моря и экскурсии по Бангкоку.', uz: 'Puxket va Pattaya, Andaman dengizi orollari va Bangkok ekskursiyalari.' } },
  { slug: 'uae', region: 'middle-east', price: 'от 540 $', img: IMG.dubai, name: { ru: 'ОАЭ', uz: 'BAA' }, desc: { ru: 'Дубай и Абу-Даби: небоскрёбы, пляжи Персидского залива и шопинг.', uz: "Dubay va Abu-Dabi: osmono'po'zoklar, Fors ko'rfazi plyajlari va shopping." } },
  { slug: 'indonesia', region: 'asia', price: 'от 440 €', img: IMG.bali, name: { ru: 'Индонезия (Бали)', uz: 'Indoneziya (Bali)' }, desc: { ru: 'Рисовые террасы Убуда, серфинг на Куте и храмы Бали.', uz: "Ubud guruch terrasalari, Kuta surf va Bali ibodatxonalari." } },
  { slug: 'maldives', region: 'asia', price: 'от 890 €', img: IMG.maldives, name: { ru: 'Мальдивы', uz: 'Maldiv orollari' }, desc: { ru: 'Бунгало над водой, дайвинг и белый песок атоллов.', uz: 'Suv ustidagi bungalo, daiving va atolllarning oq qumli plyajlari.' } },
  { slug: 'singapore', region: 'asia', price: 'от 430 €', img: IMG.singapore, name: { ru: 'Сингапур', uz: 'Singapur' }, desc: { ru: 'Город будущего: Марина-Бэй, сады Gardens by the Bay и Сентоса.', uz: 'Kelajak shahri: Marina Bay, Gardens by the Bay va Sentosa.' } },
  { slug: 'malaysia', region: 'asia', price: 'от 480 €', img: IMG.city, name: { ru: 'Малайзия', uz: 'Malayziya' }, desc: { ru: 'Куала-Лумпур, острова Лангкави и Борнео.', uz: 'Kuala-Lumpur, Langkavi va Borneo orollari.' } },
  { slug: 'china', region: 'asia', price: 'от 560 €', img: IMG.wall, name: { ru: 'Китай', uz: 'Xitoy' }, desc: { ru: 'Пекин и Шанхай, Великая стена и Гонконг.', uz: 'Pekin va Shanchay, Buyuk devor va Gonkong.' } },
  { slug: 'india', region: 'asia', price: 'от 490 €', img: IMG.taj, name: { ru: 'Индия', uz: 'Hindiston' }, desc: { ru: 'Золотой треугольник: Дели, Агра и Джайпур, Гоа.', uz: 'Oltin uchburchak: Dehli, Agra va Jaypur, Goа.' } },
  { slug: 'issyk-kul', region: 'asia', price: 'от 250 $', img: IMG.caucasus, name: { ru: 'Иссык-куль', uz: "Issiqko'l" }, desc: { ru: 'Горное озеро Кыргызстана: пляжи, санатории и свежий воздух.', uz: "Qirg'iziston tog' ko'li: plyajlar, sanatoriylar va toza havo." } },
  { slug: 'france', region: 'europe', price: 'от 590 €', img: IMG.paris, name: { ru: 'Франция', uz: 'Fransiya' }, desc: { ru: 'Париж и замки Луары, Нормандия и Лазурный берег.', uz: 'Parij va Luara qal’alari, Normandiya va Oq dengiz sohili.' } },
  { slug: 'italy', region: 'europe', price: 'от 690 €', img: IMG.venice, name: { ru: 'Италия', uz: 'Italiya' }, desc: { ru: 'Рим, Венеция и Флоренция, Тоскана и Амальфитанское побережье.', uz: 'Rim, Venetsiya va Florensiya, Toskana va Amalfi sohili.' } },
  { slug: 'spain', region: 'europe', price: 'от 640 €', img: IMG.beach, name: { ru: 'Испания', uz: 'Ispaniya' }, desc: { ru: 'Барселона, Мадрид и пляжи Коста-Бланка.', uz: 'Barselona, Madrid va Kosta-Blanka plyajlari.' } },
  { slug: 'czech', region: 'europe', price: 'от 520 €', img: IMG.city, name: { ru: 'Чехия', uz: 'Chexiya' }, desc: { ru: 'Прага, Карловы Вары и средневековые замки.', uz: "Praga, Karlovi Vari va o'rta asr qal'alari." } },
  { slug: 'germany', region: 'europe', price: 'от 560 €', img: IMG.city, name: { ru: 'Германия', uz: 'Germaniya' }, desc: { ru: 'Берлин, Мюнхен и романтические маршруты Баварии.', uz: 'Berlin, Myunxen va Bavariya romantik marshrutlari.' } },
  { slug: 'switzerland', region: 'europe', price: 'от 890 €', img: IMG.alps, name: { ru: 'Швейцария', uz: 'Shveytsariya' }, desc: { ru: 'Альпы, Цюрих и Женева, панорамные поезда.', uz: 'Alp tog‘lari, Syurix va Jeneva, panoram poezdlar.' } },
  { slug: 'bulgaria', region: 'europe', price: 'от 450 €', img: IMG.beach, name: { ru: 'Болгария', uz: 'Bolgariya' }, desc: { ru: 'Золотые Пески и Солнечный Берег, София.', uz: 'Oltin Qumlar va Quyosh sohili, Sofiya.' } },
  { slug: 'cyprus', region: 'europe', price: 'от 480 €', img: IMG.beach, name: { ru: 'Кипр', uz: 'Kipr' }, desc: { ru: 'Лимассол, Пафос и Айя-Напа.', uz: 'Limassol, Pafos va Ayia-Napa.' } },
  { slug: 'latvia', region: 'europe', price: 'от 430 €', img: IMG.city, name: { ru: 'Латвия', uz: 'Latviya' }, desc: { ru: 'Рига и балтийское побережье.', uz: 'Riga va Boltiq sohili.' } },
  { slug: 'georgia', region: 'europe', price: 'от 350 €', img: IMG.caucasus, name: { ru: 'Грузия', uz: 'Gruziya' }, desc: { ru: 'Тбилиси, Батуми и горы Кавказа.', uz: 'Tbilisi, Batumi va Kavkaz tog‘lari.' } },
  { slug: 'egypt', region: 'middle-east', price: 'от 420 $', img: IMG.pyramid, name: { ru: 'Египет', uz: 'Misr' }, desc: { ru: 'Хургада и Шарм-эль-Шейх, Красное море и пирамиды.', uz: 'Xurghada va Sharm ash-Shayx, Qizil dengiz va piramidalar.' } },
  { slug: 'israel', region: 'middle-east', price: 'от 620 $', img: IMG.city, name: { ru: 'Израиль', uz: 'Isroil' }, desc: { ru: 'Иерусалим, Тель-Авив и Мёртвое море.', uz: 'Ierusalim, Tel-Aviv va O‘lik dengiz.' } },
]

export const POPULAR = ['turkey', 'thailand', 'uae', 'indonesia', 'maldives', 'singapore']

export const CRUISES = {
  ru: 'Морские круизы по Средиземному морю и Персидскому заливу. Подберём каюту под ваш бюджет — от внутренних до люксов с балконом.',
  uz: "O'rta dengiz va Fors ko'rfazi bo'ylab kruizlar. Byudjetingizga mos kabinani tanlaymiz — ichki kabinadan balkonli lyuksagacha.",
}

export const REVIEWS = [
  { name: 'Дилнош / Dilnoza', text: { ru: 'Летали семьёй в Турцию. Подобрали отель быстрее, чем я успела дочитать отзывы — всё чётко, трансфер, никаких сюрпризов в чеке.', uz: "Oilamiz bilan Turkiyaga uchdik. Mehmonxonani tez tanlab berdilar — transfer, hech qanday kutilmagan to'lovlar yo'q." } },
  { name: 'Тимур / Temur', text: { ru: 'Брали шенген через них в прошлый раз и сразу тур в Италию. Менеджер вёл за руку на каждом шаге. Однозначно вернусь.', uz: 'Shengen vizani ular orqali oldim va darhol Italiyaga tur. Menejer har qadamda yordam berdi. Yana murojaat qilaman.' } },
  { name: 'Марина / Marina', text: { ru: 'Мальдивы — медовый месяц. Подобрали остров под бюджет, который казался нереальным. Спасибо за честность по ценам!', uz: 'Maldiv orollari — asal oyi. Kannotaylmagan byudjetga mos orol tanlab berdilar. Halol narxlar uchun rahmat!' } },
  { name: 'Азиз / Aziz', text: { ru: 'Горящий тур в ОАЭ за день до вылета — реальность. Всё организовали за сутки, экономия вышла почти треть бюджета.', uz: 'Uchishdan bir kun oldin BAAga arzon tur — haqiqat. Bir sutkada tashkil berdilar, byudjetdan deyarli uchdan birini tejadim.' } },
]

export const WHY = [
  { n: '01', ru: { t: 'Честные цены', d: 'Итоговая стоимость известна до оплаты. Никаких доплат «по приезду» и скрытых наценок.' }, uz: { t: "Halol narxlar", d: "To'lovdan oldin yakuniy summa ma'lum. Qo'shimcha to'lovlar va yashirin usteqmlar yo'q." } },
  { n: '02', ru: { t: 'Подбор под бюджет', d: 'Находим вариант под ваш бюджет: от экономных туров до премиального отдыха.' }, uz: { t: 'Byudjetga mos tanlov', d: 'Har qanday byudjetga mos variant topamiz: iqtisodiy turdan premium dam olishgacha.' } },
  { n: '03', ru: { t: 'Поддержка 24/7', d: 'На связи в Telegram в любой точке планета — до вылета, в поездке и после возвращения.' }, uz: { t: "24/7 qo'llab-quvvatlash", d: "Telegramda har doim aloqadamiz — uchishgacha, safarda va qaytishdan keyin." } },
  { n: '04', ru: { t: 'Визы и документы', d: 'Поможем с шенгеном, анкетами и страховкой. Полное сопровождение до результата.' }, uz: { t: 'Vizalar va hujjatlar', d: 'Shengen, anketa va sug‘urtada yordam beramiz. Natijagacha to‘liq hamrohlik.' } },
]

export const VISA_FREE = ['turkey', 'georgia', 'malaysia', 'issyk-kul', 'indonesia', 'thailand']

export const CONTACTS = {
  phone1: '+998 97 745-03-09',
  phone2: '+998 94 642-48-03',
  email: 'info@tez-travel.uz',
  tg: 'https://t.me/Agency360Travel',
  tgChannel: 'https://t.me/traveltashkent360',
  address: {
    ru: 'Ташкент, Шайхантахурский район, массив Лабзак (парк «Навруз»)',
    uz: "Toshkent, Shayxontohur tumani, Labzak massivi (Navro'z bog'i)",
  },
  coords: '41.3168,69.2400',
}
