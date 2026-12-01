import { useEffect } from 'react'
import { COLLEGES } from '../colleges.js'
import { useDocumentTitle } from '../useDocumentTitle.js'
import { useLanguage } from '../i18n.jsx'

// Unlisted: nothing links here, it's not in the sitemap, and the robots
// meta keeps it out of search results.
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
}

export default function Colleges() {
  const { t } = useLanguage()
  useDocumentTitle(`${t('colleges.title')} · ${t('site.name')}`)
  useNoIndex()

  return (
    <section className="page-section tracker-page">
      <div className="section-head">
        <h1>{t('colleges.title')}</h1>
        <p className="section-sub">{t('colleges.sub')}</p>
      </div>
      {COLLEGES.length === 0 ? (
        <p className="tracker-empty">{t('tracker.empty')}</p>
      ) : (
        <ul className="tracker-list">
          {COLLEGES.map((c) => (
            <li key={c.name}>
              <div className="tracker-main">
                {c.link ? (
                  <a href={c.link} target="_blank" rel="noreferrer">
                    {c.name}
                  </a>
                ) : (
                  <span>{c.name}</span>
                )}
                {c.place && <span className="tracker-meta">{c.place}</span>}
                {c.people?.length > 0 && (
                  <p className="tracker-note">{c.people.join(' · ')}</p>
                )}
                {c.note && <p className="tracker-note">{c.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
