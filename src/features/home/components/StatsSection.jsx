import { STATS } from '@/features/home/constants'

export default function StatsSection() {
  return (
    <section className="max-w-3xl w-full pb-24">
      <dl className="grid grid-cols-3 divide-x divide-base-content/10 rounded-2xl bg-base-200 py-6 shadow-sm">
        {STATS.map((s) => (
          <div key={s.label} className="px-3 text-center">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-3xl md:text-4xl font-serif font-bold">
                {s.value}
              </span>
              <span className="block text-sm text-base-content/60 mt-1">
                {s.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
