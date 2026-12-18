import { ROUTES } from '@/shared/constants/routes'
import HowItWorks from '@/features/home/components/HowItWorks'

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center text-center max-w-4xl w-full pt-16 md:pt-24 pb-14">
      <h1 className="text-5xl md:text-7xl font-serif tracking-tight leading-tight">
        The I Ching, in plain words
      </h1>
      <p className="text-xl text-base-content/70 mt-6 leading-relaxed max-w-xl">
        Ask a question and an AI I Ching master casts your hexagram, then
        explains what it means, line by line.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
        <a
          href={ROUTES.CASTING}
          className="btn btn-primary btn-lg rounded-full"
        >
          Ask your first question
        </a>
        <a
          href={ROUTES.HEXAGRAM}
          className="btn btn-ghost btn-lg rounded-full"
        >
          Browse hexagrams
        </a>
      </div>
      <p className="text-sm opacity-60 mt-4">Try it free. No card needed.</p>

      <HowItWorks />
    </section>
  )
}
