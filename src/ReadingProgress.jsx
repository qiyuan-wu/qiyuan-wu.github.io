import { useEffect, useState } from 'react'
import { READING_STATUSES } from './useReadingProgress.js'
import { useLanguage } from './i18n.jsx'

// How far I've got through one book or paper. The owner gets a status picker
// and, while reading, a free-text position ("ch. 4", "p. 120"); everyone else
// sees a chip, or nothing if it hasn't been marked.
export default function ReadingProgress({ entry, canEdit, onChange }) {
  const { t } = useLanguage()
  const status = entry?.status
  const [at, setAt] = useState(entry?.at ?? '')
  useEffect(() => setAt(entry?.at ?? ''), [entry?.at])

  if (!canEdit) {
    if (!status) return null
    return (
      <span className={`reading-progress courses-status is-${status}`}>
        {t(`reading.status.${status}`)}
        {status === 'reading' && entry.at ? ` · ${entry.at}` : ''}
      </span>
    )
  }

  const commitAt = () => {
    if (at.trim() !== (entry?.at ?? '')) onChange({ at: at.trim() })
  }

  return (
    <span className="reading-progress">
      {status === 'reading' && (
        <input
          className="reading-at"
          value={at}
          placeholder={t('reading.at')}
          onChange={(e) => setAt(e.target.value)}
          onBlur={commitAt}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
      )}
      <select
        className={`courses-status${status ? ` is-${status}` : ''}`}
        value={status ?? ''}
        onChange={(e) => onChange({ status: e.target.value || null })}
      >
        <option value="">{t('reading.mark')}</option>
        {READING_STATUSES.map((s) => (
          <option key={s} value={s}>
            {t(`reading.status.${s}`)}
          </option>
        ))}
      </select>
    </span>
  )
}
