type Props = { grid: string[]; size?: number; className?: string; title?: string }

/** Renders a grid of '#' / '.' as crisp SVG pixels in currentColor. */
export default function Pixel({ grid, size = 6, className, title }: Props) {
  const rows = grid.length
  const cols = grid[0].length
  return (
    <svg
      className={className}
      width={cols * size}
      height={rows * size}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {grid.flatMap((row, y) =>
        row.split('').map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
      )}
    </svg>
  )
}

export const ICONS = {
  heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
  diamond: ['...#...', '..###..', '.#####.', '..###..', '...#...'],
  castle: ['#.#..#.#', '########', '.######.', '.##..##.', '.##..##.', '.######.', '.######.', '########'],
  sword: ['......##', '.....###', '....###.', '#..###..', '.####...', '..##....', '.####...', '##..##..'],
  book: ['########', '#......#', '#.####.#', '#......#', '#.####.#', '#......#', '########', '########'],
  quill: ['.....###', '....####', '...####.', '..####..', '.####...', '###.....', '##......', '#.......'],
  hourglass: ['########', '.#....#.', '..#..#..', '...##...', '...##...', '..#..#..', '.#.##.#.', '########'],
  ghost: [
    '...######...',
    '..########..',
    '.##########.',
    '.##..##..##.',
    '.##..##..##.',
    '.##########.',
    '.##########.',
    '.##########.',
    '.##########.',
    '.##.##.##.##',
    '.#...#..#...',
  ],
}
