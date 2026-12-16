import Reveal from './Reveal'

type Props = { rewritten: boolean; onChoose: (rewrite: boolean) => void }

export default function Finale({ rewritten, onChoose }: Props) {
  return (
    <section className="section finale" id="finale">
      <Reveal>
        <p className="finale-lines">
          Every forgotten memory hides a story.
          <br />
          Every page holds a secret.
          <br />
          And every choice may change how the story ends.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <h2 className="finale-question">
          Will you follow the story written for you,
          <br />
          or <span className="re">rewrite</span> its ending?
        </h2>
      </Reveal>

      <Reveal delay={0.25}>
        <div className="finale-choices">
          <button className={`btn ${!rewritten ? 'is-active' : ''}`} onClick={() => onChoose(false)}>
            FOLLOW THE STORY
          </button>
          <button className={`btn btn-ghost ${rewritten ? 'is-active' : ''}`} onClick={() => onChoose(true)}>
            REWRITE THE ENDING
          </button>
        </div>
        <p className="hint">{rewritten ? 'The page has been rewritten.' : 'Choose carefully. Or don’t.'}</p>
      </Reveal>
    </section>
  )
}
