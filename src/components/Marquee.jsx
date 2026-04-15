export default function Marquee({ items, className = '', reverse = false }) {
  const doubled = [...items, ...items]

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="inline-flex gap-8"
        style={{
          animation: `marquee ${reverse ? '22s' : '28s'} linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 group">
            <span className="text-coral/40 text-sm transition-colors group-hover:text-coral">◆</span>
            <span className="tag text-text-secondary hover:text-coral transition-colors duration-300 cursor-default">
              {item}
            </span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  )
}