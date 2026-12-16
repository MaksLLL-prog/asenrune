import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import Socials from './Socials'
import Section from './Section'

type Status = 'idle' | 'loading' | 'done' | 'error'

/**
 * Set VITE_WISHLIST_URL (e.g. a Formspree endpoint) in Render → Environment
 * to collect real emails. Without it the form works as a local demo.
 */
const ENDPOINT = import.meta.env.VITE_WISHLIST_URL as string | undefined

export default function Join({ rewritten }: { rewritten: boolean }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email }),
        })
        if (!res.ok) throw new Error(String(res.status))
      } else {
        await new Promise((r) => setTimeout(r, 600))
      }
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="join"
      className="join"
      title={rewritten ? 'TAKE UP THE QUILL' : 'YOUR PAGE IS WAITING'}
      lead="Join the wishlist and be the first to step into the unfinished story."
    >
      <Reveal delay={0.1}>
        <form className="join-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'loading'}
          />
          <button className="btn" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'WRITING…' : 'JOIN'}
          </button>
        </form>
        <div className="form-msg" aria-live="polite">
          <AnimatePresence mode="wait">
            {status === 'done' && (
              <motion.p key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Your name has been written into the book.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p key="err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                The ink ran dry. Please try again.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <p className="follow">Or follow the development:</p>
        <Socials />
      </Reveal>
    </Section>
  )
}
