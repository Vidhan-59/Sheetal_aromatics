const CAS_NUMBER = /(\b\d{2,7}-\d{2}-\d\b)/

/** Running text in which a CAS number never splits across two lines, so it can be read and copied whole. */
export function CasText({ children }: { children: string }) {
  if (!CAS_NUMBER.test(children)) return children
  return children.split(CAS_NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
