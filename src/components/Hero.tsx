import { motion } from 'framer-motion'
import RuneField from './RuneField'
import { ITCH_URL } from '../links'

/** Left → right. The Chosen One stands in the middle. */
const LINEUP = [
  { src: '/art/knight.gif', alt: 'Dark Knight' },
  { src: '/art/ghost.gif', alt: 'Forgotten Spirit' },
  { src: '/art/chosen.gif', alt: 'The Chosen One' },
  { src: '/art/princess.gif', alt: 'The Princess' },
  { src: '/art/slime.gif', alt: 'Ink Slime' },
]

export default function Hero() {
  return (
    <section className="hero" id="top">
      <RuneField />

      <div className="hero-inner">
        <motion.img
          className="logo pxl"
          src="/logo-wordmark.png"
          width={523}
          height={80}
          alt="ASCENRUNE"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}>
          A dark fantasy adventure RPG
        </motion.p>

        <div className="lineup" aria-hidden="false">
          {LINEUP.map((c, i) => (
            <motion.div
              key={c.src}
              className="lineup-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.14, duration: 0.7, ease: 'easeOut' }}
            >
              <img className="pxl" src={c.src} alt={c.alt} width={44} height={44} />
              <span className="lineup-shadow" />
            </motion.div>
          ))}
        </div>

        <motion.div className="hero-tag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}>
          <p>Some stories are meant to be written.</p>
          <p>
            Others are meant to be <span className="re">re</span>written.
          </p>
        </motion.div>

        <motion.div className="hero-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8, duration: 0.8 }}>
          <a className="btn" href="#join">
            ADD TO WISHLIST
          </a>
          <a className="btn btn-ghost" href={ITCH_URL} target="_blank" rel="noopener noreferrer">
            VIEW ON ITCH.IO
          </a>
        </motion.div>
      </div>
    </section>
  )
}
