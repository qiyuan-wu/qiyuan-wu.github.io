import { Link, useParams } from 'react-router-dom'
import { PAPERS, bookKey, findTopic } from '../reading.js'
import { useReadingProgress } from '../useReadingProgress.js'
import ReadingProgress from '../ReadingProgress.jsx'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

// One book or paper, with how far I've got through it on the right.
function Item({ id, reading, children }) {
  const { progress, canEdit, update } = reading
  const status = progress[id]?.status
  return (
    <li>
      {/* The flex row sits inside the li so the bullet stays. */}
      <div className={`reading-item${status ? ` is-${status}` : ''}`}>
        <span className="reading-item-main">{children}</span>
        <ReadingProgress
          entry={progress[id]}
          canEdit={canEdit}
          onChange={(patch) => update(id, patch).catch((e) => alert(e.message))}
        />
      </div>
    </li>
  )
}

function Paper({ id, reading }) {
  const p = PAPERS[id]
  return (
    <Item id={id} reading={reading}>
      {p.authors} ({p.year}). {p.title}. <cite>{p.journal}</cite>, {p.details}.{' '}
      <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">
        DOI
      </a>
    </Item>
  )
}

// The resources behind one topic on /reading: textbooks, papers, further reading.
export default function Topic() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const topic = findTopic(slug)
  const reading = useReadingProgress()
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
                    <Item key={b.title} id={bookKey(b)} reading={reading}>
                      <cite>{b.title}</cite> — {b.by}
                    </Item>
                  ))}
                </ul>
              </div>
            )}
            {topic.papers?.length > 0 && (
              <div className="topics-area">
                <h2>{t('reading.papers')}</h2>
                <ul className="paper-list">
                  {topic.papers.map((id) => (
                    <Paper key={id} id={id} reading={reading} />
                  ))}
                </ul>
              </div>
            )}
            {topic.further?.map((f) => (
              <div key={f.heading} className="topics-area">
                <h2>{f.heading}</h2>
                <ul className="paper-list">
                  {f.papers.map((id) => (
                    <Paper key={id} id={id} reading={reading} />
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
