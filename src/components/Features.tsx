import Pixel, { ICONS } from './Pixel'
import Reveal from './Reveal'
import Section from './Section'

const FEATURES = [
  {
    icon: ICONS.castle,
    title: 'Explore a forgotten world',
    text: 'Discover mysterious locations, abandoned castles, and secrets hidden between the pages.',
  },
  {
    icon: ICONS.sword,
    title: 'Fight or rewrite',
    text: 'Face strange creatures using combat, special abilities, and the power to alter time itself.',
  },
  {
    icon: ICONS.book,
    title: 'Uncover the truth',
    text: 'Piece together the history of a forgotten kingdom and the mysterious connection between your world and its past.',
  },
  {
    icon: ICONS.quill,
    title: 'Shape the story',
    text: 'Your choices influence the characters you meet and the fate of this unfinished world.',
  },
]

export default function Features() {
  return (
    <Section id="features" title="WHAT AWAITS">
      <div className="features">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 2) * 0.1}>
            <article className="feature">
              <Pixel grid={f.icon} size={5} className="feature-icon" />
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
