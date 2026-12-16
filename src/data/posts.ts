import raw from './posts.json'
import type { CardKey } from './site'

export type Post = { slug: string; title: string; description: string; date: string; words: number; html: string }

export const POSTS = raw as Post[]

const arts: CardKey[] = ['banana', 'shark', 'pie', 'surfer', 'dunny', 'lifesaver', 'roo', 'lace', 'beach']
const tones = ['wattle', 'galah', 'sky', 'sand', 'mint']

export const postArt = (i: number) => ({ art: arts[i % arts.length], tone: tones[i % tones.length] })

export const readMins = (words: number) => Math.max(1, Math.round(words / 230))

export const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })
