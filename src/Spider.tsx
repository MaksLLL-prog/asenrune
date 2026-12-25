/** The developer's pixel spider. '#' is a white pixel. */
const ROWS = [
  '..#####..',
  '.#.#.###.',
  '.#.#.###.',
  '.#######.',
  '#.#####.#',
  '#...#...#',
  '#...#...#',
]

export default function Spider() {
  return (
    <svg className="spider" viewBox="0 0 9 7" shapeRendering="crispEdges" aria-hidden="true">
      {ROWS.flatMap((row, y) =>
        row.split('').map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
      )}
      <g className="spider-lids">
        <rect x="2" y="1" width="1" height="2" />
        <rect x="4" y="1" width="1" height="2" />
      </g>
    </svg>
  )
}
