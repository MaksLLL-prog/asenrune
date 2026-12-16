import Reveal from './Reveal'
import Section from './Section'

/** Drop real screenshots into /public/screens and set `src` (e.g. '/screens/hall.png'). */
const SHOTS: { title: string; src?: string }[] = [
  { title: 'The Forgotten Halls' },
  { title: 'Between the Pages' },
  { title: 'The Princess' },
]

export default function Gallery() {
  return (
    <Section id="screens" title="GLIMPSES OF THE WORLD">
      <div className="shots">
        {SHOTS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1}>
            <figure className="shot">
              {s.src ? (
                <img className="pxl" src={s.src} alt={s.title} loading="lazy" />
              ) : (
                <div className="shot-empty">
                  <span>?</span>
                  <small>MEMORY NOT YET RESTORED</small>
                </div>
              )}
              <figcaption>{s.title}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
