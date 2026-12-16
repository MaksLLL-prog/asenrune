import { ITCH_URL, X_URL } from '../links'

export default function Socials({ className = '' }: { className?: string }) {
  return (
    <div className={`socials ${className}`}>
      <a className="btn btn-ghost" href={ITCH_URL} target="_blank" rel="noopener noreferrer">
        ITCH.IO ↗
      </a>
      <a className="btn btn-ghost" href={X_URL} target="_blank" rel="noopener noreferrer">
        X / TWITTER ↗
      </a>
    </div>
  )
}
