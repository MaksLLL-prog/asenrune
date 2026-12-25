export const ITCH_URL = 'https://sillmanee.itch.io/asenrune'
export const X_URL = 'https://x.com/sillmanee'
export const BSKY_URL = 'https://bsky.app/profile/sillmanee.bsky.social'

export type Entry = {
  n: string
  title: string
  q: string
  /** Paragraphs. `**bold**` is supported. */
  body: string[]
  /** Optional bullet list shown after the paragraphs. */
  list?: { head: string; text: string }[]
  /** Paragraphs shown after the list. */
  after?: string[]
}

export const INTRO: string[] = [
  'Every project has a beginning. Some begin with a clear vision. Others begin with a handful of pixels, countless doubts, and a stubborn desire to create something meaningful.',
  'After a long journey of experimenting, rewriting, breaking things, and questioning almost every decision I made, I’m finally publishing the first public prototype of **ASCENRUNE**.',
  'It’s a strange feeling, honestly. Part of me is happy that I can finally share something I’ve been working on for so long. Another part looks at this build and sees everything that’s still missing. But I think that’s exactly why I wanted to publish this. I don’t want to show you only the finished result someday. I want you to see where it all started. So, I’d like to tell you a little about the journey behind this project — the ideas, the mistakes, the changes, and the moments when I almost lost my motivation.',
  'This isn’t a story about perfect development. It’s a story about **not giving up.**',
]

export const ENTRIES: Entry[] = [
  {
    n: '01',
    title: 'Where It All Began',
    q: 'How did you originally imagine ASCENRUNE?',
    body: [
      'When I first started, I didn’t have a particularly clear vision of what the game would become. My strongest sides were programming and writing. Art, on the other hand, was something I had to learn along the way.',
      'I remember starting with incredibly simple pixel-art objects in a 16×16 style. A bed, a carpet, a bookshelf — little things that probably wouldn’t impress anyone, but they were my first attempts at building the visual identity of my own game. I spent quite some time looking at other pixel artists, studying their work, and trying to understand how they created such beautiful environments. Eventually, I realized that I shouldn’t spend all my energy trying to become a professional artist before I could even make a prototype. I needed to start somewhere.',
      'Originally, ASCENRUNE was supposed to be a top-down RPG, with Deltarune being one of its inspirations. I had ideas for characters, dialogue, locations, and a story I genuinely wanted to tell. For a while, I was excited about it. But that excitement slowly turned into frustration.',
    ],
  },
  {
    n: '02',
    title: 'The First Dead End',
    q: 'Why did you abandon the original direction?',
    body: [
      'Because I got stuck. Top-down level design turned out to be much more difficult for me than I expected. I struggled with creating convincing environments, buildings, and locations. I didn’t have proper drafts, and I wasn’t confident enough in my artistic abilities to bring those ideas to life.',
      'I kept trying to push forward, but it felt like I was spending more time fighting the limitations of my own workflow than actually making a game. And that’s a terrible feeling. You have an idea in your head. You can almost see how wonderful it could look, but when you try to recreate it, everything falls apart.',
      'I started questioning the foundations of the project. Was the genre right? Was the gameplay interesting? Was I even capable of making the game I had imagined? Eventually, I had to accept that something needed to change. And changing direction meant letting go of weeks of work. It wasn’t easy, but I didn’t want to abandon ASCENRUNE itself. **I still had a story to tell.**',
    ],
  },
  {
    n: '03',
    title: 'The Story That Kept Me Going',
    q: 'Did the narrative change alongside the genre?',
    body: [
      'The story went through quite a few changes, but I always wanted ASCENRUNE to have a distinct atmosphere. I began developing a darker fantasy setting centered around a fallen kingdom, an ancient knight whose soul lives inside a sword, and a protagonist who has lost their original form.',
      'The world gradually became more tragic and mysterious. I explored ideas involving a princess, ancient blessings, forgotten warriors, and creatures that feed on people’s despair and take away their will to live. One of the concepts I became particularly attached to was the idea of a protagonist who is nothing more than a black shadow. It felt strangely fitting for the atmosphere I wanted to create.',
      'I won’t reveal too much about the actual story here. Most of it is still being developed, rewritten, and reconsidered. But having this world and its characters gave me something to hold on to when the gameplay side wasn’t going particularly well. Sometimes, having a reason to continue is more important than knowing exactly how to continue.',
    ],
  },
  {
    n: '04',
    title: 'A Night That Changed Everything',
    q: 'How did ASCENRUNE become a 2D platformer?',
    body: [
      'Rather unexpectedly. One night, while thinking about the project before going to sleep, I started imagining something completely different. What if ASCENRUNE wasn’t a top-down RPG? What if it was a **2D platformer** instead?',
      'A side-view perspective, more direct movement, jumping, exploration, and action-based gameplay. For some reason, everything suddenly started making sense. I began experimenting with modular environments, parallax backgrounds, character movement, and pogo-style jumping mechanics.',
      'The new direction gave me much more freedom to build the world without having to draw every single building and environment from scratch.',
      'There were still plenty of obstacles. I also encountered problems purchasing some assets because of payment restrictions affecting my Russian bank card. I had to rethink how I would approach the game’s visuals and work with the resources available to me. But that limitation pushed me to experiment further with my own ideas.',
      'And so, little by little, ASCENRUNE started becoming something different. Not the game I originally imagined, but perhaps something I could finally bring to life.',
    ],
  },
  {
    n: '05',
    title: 'The Part I Never Expected',
    q: 'What was the hardest part of development?',
    body: [
      'Honestly, my health. For the first time in my life, I started experiencing significant fatigue and discomfort in my wrists. I had spent countless hours programming, writing, and working with a keyboard and mouse before. It had never really been a problem. And then, suddenly, it was.',
      'My wrists started getting tired much faster than I expected. Even relatively small development sessions could become uncomfortable. I remember trying to finish just one more mechanic, fix one more bug, or complete one more little task before stopping. Sometimes I pushed myself much further than I should have.',
      'It was frustrating because I wanted to work. I had ideas, motivation, and things I genuinely wanted to implement. But my body wasn’t keeping up with my ambitions. Developing a game alone already comes with plenty of difficulties. You’re responsible for the programming, design, writing, visuals, testing, and practically everything else. There isn’t always someone who can take over when you’re exhausted. And I think I underestimated just how much pressure that could create.',
      'Looking back, I know that pushing through physical discomfort wasn’t the right decision. I don’t want to sacrifice my health for a project, no matter how much it means to me. Publishing this prototype is also a way for me to take a step back, slow down, and approach development more carefully. **ASCENRUNE deserves time. And so do I.**',
    ],
  },
  {
    n: '06',
    title: 'Bugs, Breakdowns, and Small Victories',
    q: 'Were there any particularly frustrating technical problems?',
    body: [
      'Oh, there were plenty. The transition to a platformer introduced a completely different set of technical challenges. Collision detection became one of my biggest headaches. Sometimes the character would get stuck against walls, behave strangely near corners, or simply refuse to interact with the environment correctly.',
      'I also encountered unexpected issues with Steam authentication in GameMaker, which interrupted my workflow at a particularly inconvenient moment. There were days when fixing one problem seemed to create two more. And sometimes, after spending hours trying to solve something, the solution turned out to be a tiny mistake.',
      'But there were good moments, too. Getting the first movement working properly. Seeing the character animations finally come together. Watching the physics behave the way I intended. They might seem like insignificant achievements to someone playing the game, but for me, they were genuine milestones. Every little improvement made the project feel a little more real. And eventually, I had something I could actually launch and play. That feeling was worth a lot.',
    ],
  },
  {
    n: '07',
    title: 'What Is Actually Included in v0.1.0?',
    q: 'What can players expect from this release?',
    body: [
      'I want to be completely honest about this. ASCENRUNE v0.1.0 is an **early development prototype.** It is not a finished game, a demo, or a polished vertical slice.',
      'There isn’t much content to experience yet. This build currently includes:',
    ],
    list: [
      { head: 'Player Movement', text: 'The first implementation of character movement, smooth animations, and basic physics.' },
      { head: 'A Small Parkour Section', text: 'There isn’t a proper game world yet. Instead, you’ll find a short section designed to demonstrate the current movement and platforming mechanics.' },
      { head: 'Early Technical Experiments', text: 'A first glimpse of some of the gameplay foundations I’m experimenting with.' },
    ],
    after: [
      'There is currently no actual storyline, no combat system, and no fully developed world to explore. I know this isn’t much. And I don’t expect anyone to spend hours playing it. This build simply isn’t capable of providing that kind of experience yet. It’s rough, limited, and still very much a work in progress. But that’s okay.',
      'Because the purpose of this release is something different.',
    ],
  },
  {
    n: '08',
    title: 'Why Am I Publishing It Now?',
    q: 'Why release such an unfinished version?',
    body: [
      'Because I didn’t want to keep everything locked away on my hard drive anymore. I wanted people to see the actual development process. Not just the polished screenshots or carefully prepared announcements, but the real progress — the experiments, the unfinished mechanics, the ideas that might eventually become something much bigger.',
      'ASCENRUNE is still evolving. Its story is being developed. Its gameplay direction is being explored. Its visual identity is gradually taking shape. I want this prototype to become a starting point that we can look back on someday.',
      'Perhaps in the future, when ASCENRUNE has a proper world, a complete combat system, and an actual story to experience, someone will download this old version and see just how far everything has come. And I think that would be wonderful.',
      'This release isn’t about showing you how much content I’ve made. It’s about showing you that the project exists, that development is happening, and that I’m still working towards something I believe in.',
    ],
  },
  {
    n: '09',
    title: 'What’s Next?',
    q: 'Does this mean development is finally moving forward?',
    body: [
      'I hope so. There are still countless things I want to experiment with. I want to improve the movement, expand the platforming mechanics, establish a more recognizable visual style, and eventually begin bringing the world and its characters into the game.',
      'But I also want to approach everything at a healthier pace. I don’t want to rush just because I feel like I have to show progress every week. I want to enjoy making this game again.',
      'There will probably be more mistakes, more rewrites, and more moments when I’ll question my own decisions. That’s simply part of creating something from scratch. But I’ve already changed direction once. I’ve rebuilt things that didn’t work. I’ve spent nights wondering whether this project was worth continuing. And despite all of that, I’m still here. **I haven’t let go of ASCENRUNE. And I don’t intend to just yet.**',
    ],
  },
  {
    n: '10',
    title: 'A Message to Everyone Following ASCENRUNE',
    q: '',
    body: [
      'I want to end this devlog with something personal. To everyone who downloads this prototype, gives it a try, follows the development, leaves feedback, or simply watches from a distance:',
      '**Thank you. Truly.**',
      'I know that the current build isn’t particularly impressive. I know there isn’t much to play, and I completely understand if you decide that this prototype isn’t for you. But even a small amount of support means more than you might think. Developing a game alone can sometimes feel like shouting into an empty room.',
      'You spend hours working on something. You struggle with problems nobody else sees. You rewrite ideas, throw away entire sections, and sometimes wonder whether all that effort will ever mean anything. And then someone downloads your game. Someone takes a moment to look at what you’ve created. Someone leaves a comment.',
      'Suddenly, the project feels a little less lonely. I don’t need thousands of players to tell me that ASCENRUNE is worth making. Even knowing that a few people are interested in watching its development gives me a reason to keep going. Your support reminds me that this project is alive. That it exists beyond my own computer. That all these ideas and experiments might eventually become something meaningful.',
      'I’m happy that I can finally share this first little piece of ASCENRUNE with you. I’m also a little sad knowing how much is still missing, and how much work lies ahead. But perhaps that’s what makes this moment special.',
      'This isn’t the end of a journey. It’s barely the beginning.',
    ],
  },
]

export const OUTRO: string[] = [
  'Thank you for being here at the very first step.',
  'The story is unfinished. The world is not yet built. But **ASCENRUNE is alive.**',
  'And I’ll keep writing its next chapter.',
]
