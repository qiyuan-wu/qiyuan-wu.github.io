import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { auth, db, isOwner } from './firebase.js'

// The books and papers live in reading.js; how far I've got through each is
// one Firestore document, `reading/progress`:
//   { [itemKey]: { status: 'want' | 'reading' | 'done', at?: 'ch. 4' } }
// A paper's key is its PAPERS key; a book's is `book:` + the slug of its title.
// Public read, owner-only write, like everything else on the site.
export const READING_STATUSES = ['want', 'reading', 'done']

export function useReadingProgress() {
  const [progress, setProgress] = useState({})
  const [user, setUser] = useState(null)

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  useEffect(
    () =>
      onSnapshot(
        doc(db, 'reading', 'progress'),
        (snap) => setProgress(snap.data() ?? {}),
        () => setProgress({}),
      ),
    [],
  )

  const save = async (next) => {
    const previous = progress
    setProgress(next) // optimistic
    try {
      await setDoc(doc(db, 'reading', 'progress'), next)
    } catch (error) {
      setProgress(previous)
      throw error
    }
  }

  // Clearing the status forgets the item entirely, position included.
  const update = (key, patch) => {
    const entry = { ...progress[key], ...patch }
    if (!entry.at) delete entry.at
    const next = { ...progress }
    if (entry.status) next[key] = entry
    else delete next[key]
    return save(next)
  }

  return { progress, canEdit: isOwner(user), update }
}
