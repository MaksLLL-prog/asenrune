import Reveal from './Reveal'
import Section from './Section'

export default function Story() {
  return (
    <Section id="story" title="THE UNFINISHED STORY">
      <Reveal>
        <div className="box story-box">
          <p>
            ASCENRUNE is a dark fantasy adventure RPG set inside a mysterious world trapped between reality and the pages
            of an unfinished story.
          </p>
          <p>
            You awaken in an unfamiliar castle, far from home. A strange princess calls you the Chosen One, forgotten
            spirits wander the halls, and an ancient book seems to know more about you than it should.
          </p>
          <p>
            <span className="strike">But this is no ordinary fairy tale.</span>
          </p>
          <p>
            Explore forgotten halls, uncover buried secrets, and encounter mysterious beings whose memories have faded
            into darkness. Face enemies through a unique combat system where you can fight, rewrite, or restore what has
            been lost.
          </p>
          <p className="your-story">YOUR STORY. YOUR CHOICES.</p>
        </div>
      </Reveal>
    </Section>
  )
}
