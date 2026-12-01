import { Fragment } from 'react'
import { TOPICS, PAPERS } from '../reading.js'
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

      <div className="topics-card">
        <h1>{t('reading.papers')}</h1>
        {PAPERS.map(({ group, items }) => (
          <div key={group} className="topics-area">
            <h2>{group}</h2>
            <ul className="paper-list">
              {items.map((p) => (
                <li key={p.doi}>
                  {p.authors} ({p.year}). {p.title}. <cite>{p.journal}</cite>, {p.details}.{' '}
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">
                    DOI
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
