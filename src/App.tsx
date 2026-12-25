import { Fragment, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { CONTENT, UI, initialLang } from './i18n'
import type { Lang } from './i18n'
import Art from './Art'
import Links from './Links'
import Spider from './Spider'
import Petals from './Petals'
import Divider from './Divider'
import Reader from './Reader'

/** Renders `**bold**` spans inside a plain string. */
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  )
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={i}>{rich(t)}</p>
      ))}
    </>
  )
}

export default function App() {
  const [petals, setPetals] = useState(true)
  const [lang, setLang] = useState<Lang>(initialLang)
  const { INTRO, ENTRIES, OUTRO } = CONTENT[lang]
  const t = UI[lang]
  const minutes = Math.round(
    [...INTRO, ...OUTRO, ...ENTRIES.flatMap((e) => [...e.body, ...(e.after ?? [])])].join(' ').split(/\s+/).length / 220,
  )

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  return (
    <>
    <Petals on={petals} />
    <div className="slash" aria-hidden="true" />
    <Reader lang={lang} petals={petals} onToggle={() => setPetals((v) => !v)} />
    <div className="letter">
      <header className="masthead">
        <div className="lang" role="group" aria-label={t.lang}>
          {(['en', 'ru'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="title">
          <img className="logo pxl" src="/logo-wordmark.png" width={523} height={80} alt="ASCENRUNE" />
          <Spider />
        </div>
        <p className="issue">
          PROTOTYPE v0.1.0 <span>·</span> {t.diary}
        </p>
        <h1 className="sr-only">ASCENRUNE — Prototype v0.1.0, Developer’s Diary: The Story Behind the First Prototype</h1>
        <p className="kicker">{t.kicker}</p>
        <Links lang={lang} />
      </header>

      <main>
        <section className="intro">
          <Paragraphs items={INTRO} />
        </section>

        <Divider />
        <nav className="toc" aria-labelledby="toc-title">
          <p id="toc-title" className="toc-title">{t.toc} · {minutes} {t.min}</p>
          <ol>
            {ENTRIES.map((e) => (
              <li key={e.n}>
                <a href={`#s${e.n}`}>
                  <span>{e.n}</span>
                  {e.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {ENTRIES.map((e) => (
          <Fragment key={e.n}>
          <Divider />
          <article className="entry" id={`s${e.n}`}>
            <header className="chapter">
              <span>
                {t.chapter} {e.n}
              </span>
              <h2>{e.title}</h2>
            </header>

            {e.q && (
              <p className="q">
                <span aria-hidden="true">Q:</span> {e.q}
              </p>
            )}

            <Paragraphs items={e.body} />

            {e.list && (
              <ul className="list">
                {e.list.map((li) => (
                  <li key={li.head}>
                    <strong>{li.head}</strong> — {li.text}
                  </li>
                ))}
              </ul>
            )}

            {e.after && <Paragraphs items={e.after} />}
            <Art chapter={e.n} lang={lang} />
          </article>
          </Fragment>
        ))}

        <Divider />

        <section className="outro">
          <Paragraphs items={OUTRO} />
          <p className="sign">{t.sign}</p>
        </section>

        <section className="cta">
          <Links lang={lang} />
        </section>
      </main>

      <footer className="footer">
        <p>ASCENRUNE™</p>
        <p>Prototype v0.1.0</p>
      </footer>
    </div>
    </>
  )
}
