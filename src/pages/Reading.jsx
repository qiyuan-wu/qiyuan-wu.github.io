import { TOPICS, PAPERS, BOOKS } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

// In progress first, then the pile, then what's finished. Untagged entries
// sit with the pile, so the order they're written in otherwise holds.
const ORDER = { reading: 0, want: 1, done: 2 }
const byStatus = (items) =>
  [...items].sort((a, b) => (ORDER[a.status] ?? 1) - (ORDER[b.status] ?? 1))

function Item({ item }) {
  const { t } = useLanguage()
  const meta = item.book ?? [item.by, item.year].filter(Boolean).join(', ')
  return (
    <li className={item.status === 'done' ? 'is-done' : undefined}>
      <div className="tracker-main">
        {item.link ? (
          <a href={item.link} target="_blank" rel="noreferrer">
            {item.title}
          </a>
        ) : (
          <span>{item.title}</span>
        )}
        {meta && <span className="tracker-meta">{meta}</span>}
        {item.sub?.length > 0 && <p className="tracker-note">{item.sub.join(' · ')}</p>}
        {item.note && <p className="tracker-note">{item.note}</p>}
      </div>
      {item.status && (
        <span className={`tracker-status status-${item.status}`}>
          {t(`reading.status.${item.status}`)}
        </span>
      )}
    </li>
  )
}

function List({ items }) {
  const { t } = useLanguage()
  if (items.length === 0) return <p className="tracker-empty">{t('tracker.empty')}</p>
  return (
    <ul className="tracker-list">
      {byStatus(items).map((item) => (
        <Item key={item.title} item={item} />
      ))}
    </ul>
  )
}

export default function Reading() {
  const { t } = useLanguage()
  useDocumentTitle(`${t('nav.reading')} · ${t('site.name')}`)

  return (
    <section className="page-section tracker-page">
      <div className="section-head">
        <h1>{t('nav.reading')}</h1>
        <p className="section-sub">{t('reading.sub')}</p>
      </div>

      <div className="tracker-group">
        <h2>{t('reading.topics')}</h2>
        {TOPICS.map(({ area, items }) => (
          <div key={area} className="tracker-area">
            <h3>{area}</h3>
            <List items={items} />
          </div>
        ))}
      </div>

      <div className="tracker-group">
        <h2>{t('reading.papers')}</h2>
        <List items={PAPERS} />
      </div>

      <div className="tracker-group">
        <h2>{t('reading.books')}</h2>
        <List items={BOOKS} />
      </div>
    </section>
  )
}
