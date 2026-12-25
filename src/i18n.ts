import * as en from './devlog'
import * as ru from './devlog.ru'

export type Lang = 'en' | 'ru'

export const CONTENT = { en, ru }

export const UI = {
  en: {
    diary: 'Developer’s Diary', kicker: 'The Story Behind the First Prototype', play: 'PLAY THE GAME',
    toc: 'In this letter', min: 'min read', chapter: 'Chapter', sign: '— The Developer of ASCENRUNE',
    petals: 'Petals', on: 'on', off: 'off', top: 'Back to top', lang: 'Language', links: 'Game and social links',
  },
  ru: {
    diary: 'Дневник разработчика', kicker: 'История первого прототипа', play: 'ИГРАТЬ',
    toc: 'В этом письме', min: 'мин чтения', chapter: 'Глава', sign: '— Разработчик ASCENRUNE',
    petals: 'Лепестки', on: 'вкл', off: 'выкл', top: 'Наверх', lang: 'Язык', links: 'Игра и соцсети',
  },
}

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'ru') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en'
}
