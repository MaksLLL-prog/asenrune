import { ITCH_URL, X_URL } from '../links'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer-logo">ASCENRUNE™</span>
      <nav className="footer-links" aria-label="Social">
        <a href={ITCH_URL} target="_blank" rel="noopener noreferrer">
          ITCH.IO
        </a>
        <a href={X_URL} target="_blank" rel="noopener noreferrer">
          X
        </a>
      </nav>
      <p>© 2026 ASCENRUNE. All rights reserved.</p>
    </footer>
  )
}
