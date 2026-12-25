import type { Lang } from './i18n'

type Pic = { src: string; w: number; h: number; scale?: number; en: string; ru: string }
type Group = { pics: Pic[]; en: string; ru: string }

const sprite = (name: string, en: string, ru: string, size = 44): Pic => ({
  src: `/art/${name}.gif`, w: size, h: size, scale: 2, en, ru,
})

/** Artwork shown at the end of a chapter, keyed by chapter number. */
const ART: Record<string, Group[]> = {
  '01': [
    {
      en: 'The first objects: a bed, a carpet, a bookshelf',
      ru: 'Первые предметы: кровать, ковёр, книжный шкаф',
      pics: [
        { src: '/art/bed.png', w: 79, h: 130, scale: 1.6, en: 'Pixel-art bed', ru: 'Пиксельная кровать' },
        { src: '/art/carpet.png', w: 129, h: 64, scale: 1.6, en: 'Pixel-art carpet', ru: 'Пиксельный ковёр' },
        { src: '/art/bookshelf.png', w: 114, h: 98, scale: 1.6, en: 'Pixel-art bookshelf', ru: 'Пиксельный книжный шкаф' },
      ],
    },
    {
      en: 'Early character sprites',
      ru: 'Ранние спрайты персонажей',
      pics: ['south', 'west', 'north'].flatMap((d) => [
        sprite(`man-${d}`, 'Hero walking', 'Герой идёт'),
        sprite(`girl-${d}`, 'Girl walking', 'Девушка идёт'),
      ]),
    },
  ],
  '02': [
    {
      en: 'A sketch of the room',
      ru: 'Эскиз комнаты',
      pics: [{ src: '/art/room-sketch.png', w: 751, h: 556, en: 'Hand-drawn sketch of a room seen from above', ru: 'Набросок комнаты с видом сверху' }],
    },
    {
      en: 'The window',
      ru: 'Окно',
      pics: [{ src: '/art/window.png', w: 386, h: 362, scale: 0.75, en: 'Pixel window with the moon and a castle', ru: 'Пиксельное окно с луной и замком' }],
    },
  ],
  '03': [
    {
      en: 'Dwellers of the fallen kingdom',
      ru: 'Обитатели павшего королевства',
      pics: [sprite('knight', 'Knight', 'Рыцарь'), sprite('ghost', 'Ghost', 'Призрак'), sprite('slime', 'Slime', 'Слизь', 40)],
    },
  ],
  '08': [
    {
      en: 'Work in progress in Aseprite',
      ru: 'Работа в процессе, Aseprite',
      pics: [{ src: '/art/door.png', w: 323, h: 324, scale: 0.75, en: 'Pixel-art door with a button panel', ru: 'Пиксельная дверь с панелью кнопок' }],
    },
  ],
}

export default function Art({ chapter, lang }: { chapter: string; lang: Lang }) {
  return (
    <>
      {ART[chapter]?.map((g) => (
        <figure className="art" key={g.en}>
          <div className="art-row">
            {g.pics.map((p) => (
              <img
                key={p.src}
                className={p.src.endsWith('room-sketch.png') ? '' : 'pxl'}
                src={p.src}
                alt={p[lang]}
                width={Math.round(p.w * (p.scale ?? 1))}
                height={Math.round(p.h * (p.scale ?? 1))}
                loading="lazy"
              />
            ))}
          </div>
          <figcaption>{g[lang]}</figcaption>
        </figure>
      ))}
    </>
  )
}
