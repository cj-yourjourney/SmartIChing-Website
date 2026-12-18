import HexagramGlyph from '@/shared/components/hexagram/HexagramGlyph'

const STEPS = [
  {
    title: 'Ask your question',
    text: 'Type what is on your mind.',
    visual: (
      <span
        className="text-5xl font-serif text-primary leading-none"
        aria-hidden="true"
      >
        ?
      </span>
    )
  },
  {
    title: 'Cast your hexagram',
    text: 'Six lines form your hexagram.',
    visual: <HexagramGlyph pattern="yyynnn" label="Peace" />
  },
  {
    title: 'Read your answer',
    text: 'The AI master explains it in plain words.',
    visual: (
      <div className="w-14 flex flex-col gap-2" aria-hidden="true">
        <div className="h-2 rounded-full bg-base-content/30" />
        <div className="h-2 rounded-full bg-base-content/30 w-4/5" />
        <div className="h-2 rounded-full bg-base-content/30 w-3/5" />
      </div>
    )
  }
]

export default function HowItWorks() {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 w-full">
      {STEPS.map((step, i) => (
        <li
          key={step.title}
          className="rounded-box border border-base-300 p-6 flex flex-col items-center text-center"
        >
          <span className="badge badge-primary badge-sm mb-4">{i + 1}</span>
          <div className="h-16 flex items-center justify-center mb-4">
            {step.visual}
          </div>
          <h3 className="font-serif text-xl">{step.title}</h3>
          <p className="text-sm opacity-70 mt-1">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
