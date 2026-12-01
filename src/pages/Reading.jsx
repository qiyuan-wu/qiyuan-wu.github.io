import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { TOPICS, slugOf } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

// A topic with resources links to its own page; the rest are plain text.
function Topic({ item }) {
  if (typeof item === 'string') return item
  return (
    <Link to={`/reading/${slugOf(item.name)}`} className="topic-link">
      {item.name}
    </Link>
  )
}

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
            <p>
              {items.map((item, i) => (
                <Fragment key={i}>
                  {i > 0 && ', '}
                  <Topic item={item} />
                </Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
