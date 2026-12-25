import { siBluesky, siItchdotio, siX } from 'simple-icons'
import { UI } from './i18n'
import type { Lang } from './i18n'
import { BSKY_URL, ITCH_URL, X_URL } from './devlog'

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function Links({ lang }: { lang: Lang }) {
  return (
    <nav className="links" aria-label={UI[lang].links}>
      <a className="btn" href={ITCH_URL} {...external}>
        <Icon path={siItchdotio.path} />
        {UI[lang].play}
      </a>
      <div className="links-social">
        <a className="icon-btn" href={X_URL} aria-label="X" title="X" {...external}>
          <Icon path={siX.path} />
        </a>
        <a className="icon-btn" href={BSKY_URL} aria-label="Bluesky" title="Bluesky" {...external}>
          <Icon path={siBluesky.path} />
        </a>
      </div>
    </nav>
  )
}
