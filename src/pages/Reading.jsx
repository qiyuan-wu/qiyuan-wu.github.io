import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { TOPICS, allResources, slugOf } from '../reading.js'
import { useReadingProgress } from '../useReadingProgress.js'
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

// What I'm in the middle of, and how much of the whole list is done.
function Progress() {
  const { t } = useLanguage()
  const { progress } = useReadingProgress()
  const all = allResources()
  const done = all.filter((r) => progress[r.key]?.status === 'done').length
  const now = all.filter((r) => progress[r.key]?.status === 'reading')
  if (!done && !now.length) return null
  return (
    <div className="topics-area reading-now">
      <h2>{t('reading.now')}</h2>
      {now.length > 0 && (
        <ul className="paper-list">
          {now.map((r) => (
            <li key={r.key}>
              {r.book ? <cite>{r.book.title}</cite> : r.paper.title}
              {progress[r.key].at && <span className="reading-now-at"> · {progress[r.key].at}</span>}
              {' — '}
              <Link to={`/reading/${slugOf(r.topic.name)}`} className="topic-link">
                {r.topic.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="reading-tally">
        {t('reading.tally', { done, n: all.length })}
      </p>
    </div>
  )
}

export default function Reading() {
  const { t } = useLanguage()
  useDocumentTitle(`${t('reading.title')} · ${t('site.name')}`)

  return (
    <section className="page-section tracker-page">
      <div className="topics-card">
        <h1>{t('reading.title')}</h1>
        <Progress />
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
