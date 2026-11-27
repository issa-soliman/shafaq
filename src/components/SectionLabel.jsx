export default function SectionLabel({ children }) {
  return (
    <span className="section-label mb-4">
      <span className="relative flex h-2 w-2 ml-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
      </span>
      {children}
    </span>
  )
}
