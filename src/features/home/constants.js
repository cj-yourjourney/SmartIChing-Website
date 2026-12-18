import { ROUTES } from '@/shared/constants/routes'

// Swap `src` for a real image when ready, e.g. '/images/home/hexagrams.webp'
// (served from the CloudFront images/* behavior). With no src, a placeholder shows.
export const IMAGES = {
  hexagrams: {
    src: '/images/home/hexagrams.webp',
    label: 'Hexagram page',
    alt: 'A hexagram page showing its meaning, judgment, image, and six lines'
  },
  casting: {
    src: '/images/home/casting.webp',
    label: 'Casting result',
    alt: 'A casting result with the hexagram, changing lines, and an AI reading'
  }
}

export const STATS = [
  { value: '64', label: 'hexagrams' },
  { value: '384', label: 'lines' },
  { value: '3,000+', label: 'years of wisdom' }
]

// Rendered in order by FeaturesSection; the image side alternates automatically.
export const FEATURES = [
  {
    id: 'hexagrams',
    title: 'Hexagrams',
    text: 'Explore all 64 hexagrams. Each page covers the overall meaning, the judgment, the image, and all six lines, written so anyone can follow.',
    cta: 'Browse hexagrams',
    href: ROUTES.HEXAGRAM,
    image: IMAGES.hexagrams
  },
  {
    id: 'casting',
    title: 'Casting',
    text: 'Ask your question and cast. You get your hexagram, your changing lines, and a reading from the AI master, with practical guidance on what to do next.',
    cta: 'Cast your hexagram',
    href: ROUTES.CASTING,
    image: IMAGES.casting
  }
]
