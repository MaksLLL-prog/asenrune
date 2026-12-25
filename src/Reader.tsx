import { useEffect, useState } from 'react'
import { UI } from './i18n'
import type { Lang } from './i18n'

/** Reading aids: progress line, back-to-top and a petals switch. */
export default function Reader({ lang, petals, onToggle }: { lang: Lang; petals: boolean; onToggle: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="tools">
        <button type="button" onClick={onToggle} aria-pressed={petals}>
          {UI[lang].petals} {petals ? UI[lang].on : UI[lang].off}
        </button>
        {progress > 0.04 && (
          <button type="button" aria-label={UI[lang].top} onClick={() => window.scrollTo({ top: 0 })}>
            ↑
          </button>
        )}
      </div>
    </>
  )
}
