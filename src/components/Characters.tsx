import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import Section from './Section'
import { useTypewriter } from '../useTypewriter'

/** Sprites live in /public/art. Names and lines are placeholders — edit freely. */
const CAST = [
  { src: '/art/chosen.gif', name: 'The Chosen One', line: '…Where am I? This is not my home.' },
  { src: '/art/princess.gif', name: 'The Princess', line: 'At last. The Chosen One has arrived. The book said you would.' },
  { src: '/art/ghost.gif', name: 'Forgotten Spirit', line: 'I had a name once. I think. Do you remember it?' },
  { src: '/art/knight.gif', name: 'Dark Knight', line: 'Turn back. The next page is not meant for you.' },
  { src: '/art/slime.gif', name: 'Ink Slime', line: '*bubbles quietly, leaving a trail of ink*' },
]

export default function Characters() {
  const [active, setActive] = useState(0)
  const current = CAST[active]
  const typed = useTypewriter(current.line, 26)

  return (
    <Section id="cast" title="THOSE WHO WANDER THE PAGES" lead="Choose someone to speak with.">
      <div className="cast-row" role="tablist" aria-label="Characters">
        {CAST.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.07}>
            <motion.button
              role="tab"
              aria-selected={i === active}
              className={`cast-item ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            >
              <img className="pxl" src={c.src} alt="" width={44} height={44} />
              <span className="cast-name">{c.name}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="box dialogue" aria-live="polite">
          <span className="nametag">{current.name.toUpperCase()}</span>
          <p>
            {typed}
            <span className="caret" aria-hidden="true" />
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
