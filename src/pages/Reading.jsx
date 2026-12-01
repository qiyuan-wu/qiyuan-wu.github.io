import { TOPICS, PAPERS, BOOKS } from '../reading.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

const GROUPS = [
  { key: 'topics', items: TOPICS },
  { key: 'papers', items: PAPERS },
  { key: 'books', items: BOOKS },
]

// In progress first, then the pile, then what's finished.
const ORDER = { reading: 0, want: 1, done: 2 }

export default function Reading() {
  const { t } = useLanguage()
  useDocumentTitle(`${t('nav.reading')} · ${t('site.name')}`)

  return (
    <section className="page-section tracker-page">
      <div className="section-head">
        <h1>{t('nav.reading')}</h1>
        <p className="section-sub">{t('reading.sub')}</p>
      </div>
      {GROUPS.map(({ key, items }) => (
        <div key={key} className="tracker-group">
          <h2>{t(`reading.${key}`)}</h2>
          {items.length === 0 ? (
            <p className="tracker-empty">{t('tracker.empty')}</p>
          ) : (
            <ul className="tracker-list">
              {[...items]
                .sort((a, b) => (ORDER[a.status] ?? 1) - (ORDER[b.status] ?? 1))
                .map((item) => (
                  <li key={item.title} className={item.status === 'done' ? 'is-done' : undefined}>
                    <div className="tracker-main">
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        <span>{item.title}</span>
                      )}
                      {(item.by || item.year) && (
                        <span className="tracker-meta">
                          {[item.by, item.year].filter(Boolean).join(', ')}
                        </span>
                      )}
                      {item.note && <p className="tracker-note">{item.note}</p>}
                    </div>
                    {item.status && (
                      <span className={`tracker-status status-${item.status}`}>
                        {t(`reading.status.${item.status}`)}
                      </span>
                    )}
                  </li>
                ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  )
}
