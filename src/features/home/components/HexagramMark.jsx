// Same yang/yin colors used on the hexagram and casting pages
const YANG = '#60a5fa'
const YIN = '#ea580c'

// Colored hexagram used only for landing-page decoration.
// lines: top line first. true = yang (solid), false = yin (broken)
export default function HexagramMark({ lines, className = '' }) {
  return (
    <div
      className={`flex flex-col gap-2.5 ${className}`}
      role="img"
      aria-label="A hexagram"
    >
      {lines.map((yang, i) =>
        yang ? (
          <div
            key={i}
            className="h-2.5 rounded-full"
            style={{ backgroundColor: YANG }}
          />
        ) : (
          <div key={i} className="flex gap-3">
            <div
              className="h-2.5 flex-1 rounded-full"
              style={{ backgroundColor: YIN }}
            />
            <div
              className="h-2.5 flex-1 rounded-full"
              style={{ backgroundColor: YIN }}
            />
          </div>
        )
      )}
    </div>
  )
}
