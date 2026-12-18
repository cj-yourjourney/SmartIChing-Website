function Reason({ title, children }) {
  return (
    <div className="card bg-base-200 shadow-sm">
      <div className="card-body p-7">
        <h3 className="card-title text-xl font-serif">{title}</h3>
        <p className="text-base-content/70 leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

export default function WhyUseSection() {
  return (
    <section className="max-w-5xl w-full pb-28">
      <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-center mb-10">
        Why use Smart I Ching
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Reason title="Ancient wisdom, made simple">
          The I Ching is over 3,000 years old, and its language can be hard to
          follow. We use simple words to explain every hexagram, every line, and
          every reading. Our content is cross-referenced with classic English
          translations, including Alfred Huang&apos;s{' '}
          <em>The Complete I Ching</em>.
        </Reason>
        <Reason title="An AI I Ching master">
          Each of the 64 hexagrams and 384 lines has its own meaning, which is a
          lot to remember. We use the smartest AI models to interpret your
          casting, so the AI does the heavy lifting and you get your reading
          quickly and easily.
        </Reason>
      </div>
    </section>
  )
}
