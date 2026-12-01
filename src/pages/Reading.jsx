import { TOPICS } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

export default function Reading() {
  const { t } = useLanguage()
  useDocumentTitle(`${t('reading.title')} · ${t('site.name')}`)

  return (
    <section className="page-section tracker-page">
      <div className="topics-card">
        <h1>{t('reading.title')}</h1>
        {TOPICS.map(({ area, items }) => (
          <div key={area} className="topics-area">
            <h2>{area}</h2>
            <p>{items.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
