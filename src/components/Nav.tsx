import { motion, useScroll, useSpring } from 'framer-motion'
import { ITCH_URL, X_URL } from '../links'

const links = [
  { href: '#story', label: 'STORY' },
  { href: '#features', label: 'FEATURES' },
  { href: '#cast', label: 'CAST' },
  { href: '#battle', label: 'COMBAT' },
  { href: '#screens', label: 'WORLD' },
  { href: '#join', label: 'WISHLIST' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })

  return (
    <header className="nav">
      <motion.div className="nav-progress" style={{ scaleX }} />
      <nav className="nav-links" aria-label="Primary">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-social">
        <a href={ITCH_URL} target="_blank" rel="noopener noreferrer" aria-label="ASCENRUNE on itch.io">
          ITCH
        </a>
        <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow on X">
          X
        </a>
      </div>
    </header>
  )
}
