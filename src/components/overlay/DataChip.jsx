export default function DataChip({ children, accent = '#f5a623' }) {
  return (
    <span
      className="inline-flex items-center font-mono text-[11px] px-2.5 py-1 rounded-full border"
      style={{ borderColor: `${accent}55`, color: accent, background: `${accent}14` }}
    >
      {children}
    </span>
  )
}
