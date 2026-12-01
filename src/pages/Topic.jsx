import { Link, useParams } from 'react-router-dom'
import { PAPERS, findTopic } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

function Paper({ id }) {
  const p = PAPERS[id]
  return (
    <li>
      {p.authors} ({p.year}). {p.title}. <cite>{p.journal}</cite>, {p.details}.{' '}
      <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">
        DOI
      </a>
    </li>
  )
}

// The resources behind one topic on /reading: textbooks, papers, further reading.
export default function Topic() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const topic = findTopic(slug)
  const heading = topic ? (topic.title ?? topic.name[0].toUpperCase() + topic.name.slice(1)) : ''
  useDocumentTitle(`${heading || t('notfound.title')} · ${t('site.name')}`)

  return (
    <section className="page-section tracker-page">
      <p className="topic-back">
        <Link to="/reading">{t('reading.back')}</Link>
      </p>
      <div className="topics-card">
        {!topic ? (
          <h1>{t('notfound.title')}</h1>
        ) : (
          <>
            <h1>{heading}</h1>
            {topic.books?.length > 0 && (
              <div className="topics-area">
                <h2>{t('reading.textbooks')}</h2>
                <ul className="paper-list">
                  {topic.books.map((b) => (
                    <li key={b.title}>
                      <cite>{b.title}</cite> — {b.by}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {topic.papers?.length > 0 && (
              <div className="topics-area">
                <h2>{t('reading.papers')}</h2>
                <ul className="paper-list">
                  {topic.papers.map((id) => (
                    <Paper key={id} id={id} />
                  ))}
                </ul>
              </div>
            )}
            {topic.further?.map((f) => (
              <div key={f.heading} className="topics-area">
                <h2>{f.heading}</h2>
                <ul className="paper-list">
                  {f.papers.map((id) => (
                    <Paper key={id} id={id} />
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  )
}
