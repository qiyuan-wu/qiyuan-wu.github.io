import { Fragment } from 'react'
import { TOPICS } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

// A topic, with its textbook in parentheses when it has one.
function Topic({ item }) {
  if (typeof item === 'string') return item
  const { name, book } = item
  return (
    <>
      {name}{' '}
      <span className="topic-book">
        (<cite>{book.title}</cite> — {book.by})
      </span>
    </>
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
