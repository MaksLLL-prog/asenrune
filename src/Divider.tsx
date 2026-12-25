/** Two blades meeting at a sakura blossom. */
export default function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="blade" />
      <svg viewBox="-12 -12 24 24" width="34" height="34">
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} transform={`rotate(${r})`} d="M0 -1.5 C -6 -4 -6 -10 -1.8 -11 L0 -8.8 L1.8 -11 C 6 -10 6 -4 0 -1.5Z" />
        ))}
        <circle r="1.2" />
      </svg>
      <span className="blade blade-r" />
    </div>
  )
}
