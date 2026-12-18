import { FEATURES } from '@/features/home/constants'

function FeatureImage({ src, label, alt }) {
  if (src) {
    return (
      <div className="rounded-2xl bg-base-200 p-2 shadow-lg ring-1 ring-base-content/10">
        {/* Static export serves pre-sized WebP from CloudFront, so next/image isn't needed */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full aspect-[4/3] rounded-xl object-cover"
        />
      </div>
    )
  }
  return (
    <div className="rounded-2xl bg-base-200 p-2 shadow-lg ring-1 ring-base-content/10">
      <div
        role="img"
        aria-label={`Placeholder image: ${label}`}
        className="w-full aspect-[4/3] rounded-xl border-2 border-dashed border-base-content/20 bg-base-100 flex flex-col items-center justify-center gap-3 text-base-content/40"
      >
        <span className="text-6xl leading-none" aria-hidden="true">
          ䷀
        </span>
        <span className="text-sm">{label}</span>
      </div>
    </div>
  )
}

function Feature({ title, text, cta, href, image, flip }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
      <div className={flip ? 'md:order-2' : ''}>
        <h3 className="text-3xl font-serif font-bold tracking-tight mb-4">
          {title}
        </h3>
        <p className="text-lg text-base-content/70 leading-relaxed mb-7 max-w-md">
          {text}
        </p>
        <a href={href} className="btn btn-outline rounded-full">
          {cta}
        </a>
      </div>
      <div className={flip ? 'md:order-1' : ''}>
        <FeatureImage {...image} />
      </div>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section className="max-w-5xl w-full space-y-20 md:space-y-28 pb-28">
      {FEATURES.map(({ id, ...feature }, i) => (
        <Feature key={id} flip={i % 2 === 1} {...feature} />
      ))}
    </section>
  )
}
