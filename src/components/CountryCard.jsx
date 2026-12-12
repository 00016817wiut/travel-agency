import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import SmartImg from './SmartImg'

export default function CountryCard({ country }) {
  const { lang, t } = useLang()
  return (
    <Link to={`/country/${country.slug}`} className="country-card">
      <div className="cc-img">
        <SmartImg src={country.img} alt={country.name[lang] || country.name.ru} className="cc-photo" />
        <span className="cc-price">{country.price}</span>
      </div>
      <div className="cc-body">
        <h3>{country.name[lang] || country.name.ru}</h3>
        <span className="cc-more">{t('cta.more')} →</span>
      </div>
    </Link>
  )
}
