import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Pixel, { ICONS } from './Pixel'
import Reveal from './Reveal'
import Section from './Section'
import { useTypewriter } from '../useTypewriter'

type ActionId = 'fight' | 'rewrite' | 'restore'

const ACTIONS: { id: ActionId; label: string; log: string }[] = [
  {
    id: 'fight',
    label: 'FIGHT',
    log: 'You strike. The spirit unravels into ink and silence — and with it, whatever it remembered.',
  },
  {
    id: 'rewrite',
    label: 'REWRITE',
    log: 'You change a single line in the book. The spirit forgets it ever hated you… but the castle shifts around you.',
  },
  {
    id: 'restore',
    label: 'RESTORE',
    log: 'You return a missing page. The spirit remembers its name, and whispers a secret it should not know.',
  },
]

const IDLE = 'A Forgotten Spirit blocks the hall. Its memories have faded into darkness. What will you do?'

const spriteVariants = {
  idle: { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
  fight: { x: [0, -14, 14, -10, 0], opacity: 0.15, filter: 'blur(3px)', transition: { duration: 0.6 } },
  rewrite: { opacity: [1, 0.2, 1, 0.4, 1], x: [0, 5, -5, 3, 0], transition: { duration: 0.9 } },
  restore: { scale: [1, 1.12, 1], opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9 } },
}

export default function Battle() {
  const [action, setAction] = useState<ActionId | null>(null)
  const text = action ? ACTIONS.find((a) => a.id === action)!.log : IDLE
  const typed = useTypewriter(text)

  return (
    <Section id="battle" title="FIGHT. REWRITE. RESTORE." lead="Every encounter is a choice. Try it.">
      <Reveal>
        <div className="battle" role="group" aria-label="Interactive combat demo">
          <div className="box battle-stage">
            <motion.div className="sprite" variants={spriteVariants} animate={action ?? 'idle'}>
              <img className="pxl" src="/art/ghost.gif" width={220} height={220} alt="A forgotten spirit" />
            </motion.div>
            <div className="sprite-shadow" aria-hidden="true" />
          </div>

          <div className="box dialog" aria-live="polite">
            <p>
              {typed}
              <span className="caret" aria-hidden="true" />
            </p>
          </div>

          <div className="battle-menu">
            {ACTIONS.map((a) => (
              <button key={a.id} className={`menu-btn ${action === a.id ? 'is-active' : ''}`} onClick={() => setAction(a.id)}>
                <Pixel grid={ICONS.heart} size={3} className="soul" />
                {a.label}
              </button>
            ))}
            <AnimatePresence>
              {action && (
                <motion.button
                  className="menu-btn menu-reset"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setAction(null)}
                >
                  <Pixel grid={ICONS.heart} size={3} className="soul" />
                  RESET
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
