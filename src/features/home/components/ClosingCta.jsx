import { ROUTES } from '@/shared/constants/routes'
import HexagramMark from '@/features/home/components/HexagramMark'

export default function ClosingCta() {
  return (
    <section className="max-w-3xl w-full text-center rounded-3xl bg-base-200 px-6 py-14 mb-24 shadow-sm">
      <HexagramMark
        lines={[true, false, true, false, true, false]}
        className="w-12 mx-auto mb-8 opacity-90"
      />
      <h2 className="text-3xl font-serif font-bold tracking-tight">
        Have a question on your mind?
      </h2>
      <p className="text-base-content/70 mt-3 mb-8">
        Cast a hexagram and get a clear reading in seconds.
      </p>
      <a
        href={ROUTES.CASTING}
        className="btn btn-primary btn-lg rounded-full"
      >
        Cast your hexagram
      </a>
    </section>
  )
}
