function Blossom({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-17"
          rx="10"
          ry="18"
          transform={`rotate(${angle})`}
          fill="var(--petal)"
          stroke="var(--petal-edge)"
          strokeWidth=".7"
        />
      ))}
      <circle r="6" fill="var(--pollen)" />
      <circle r="2.5" fill="var(--paper)" opacity=".7" />
    </g>
  );
}
export function FlowerMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`flower-mark ${className}`}
      viewBox="0 0 80 80"
      aria-hidden="true"
      focusable="false"
    >
      <Blossom x={40} y={40} size={1} />
    </svg>
  );
}
export default function Botanical({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`botanical ${className}`}
      viewBox="0 0 240 340"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M119 327C91 267 146 193 118 111C110 88 115 62 132 38M110 262C91 226 70 215 53 193M125 198C147 170 170 145 185 113M116 119C99 94 76 81 60 62"
        stroke="var(--stem)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <g fill="var(--leaf)" opacity=".72">
        <path d="M110 274C71 279 53 253 57 239C86 240 105 252 110 274Z" />
        <path d="M116 241C143 231 163 240 167 254C145 266 123 258 116 241Z" />
        <path d="M122 210C91 212 80 194 83 181C107 180 120 194 122 210Z" />
        <path d="M145 172C152 144 173 141 185 149C178 170 163 178 145 172Z" />
        <path d="M117 143C91 145 78 125 84 112C106 114 116 127 117 143Z" />
        <path d="M118 97C136 75 154 79 160 91C145 106 131 107 118 97Z" />
      </g>
      <Blossom x={54} y={189} size={0.8} />
      <Blossom x={185} y={109} size={0.7} />
      <Blossom x={60} y={59} size={0.62} />
      <Blossom x={134} y={36} size={0.44} />
      <circle cx="85" cy="306" r="2" fill="var(--petal-edge)" />
      <circle cx="175" cy="224" r="2.5" fill="var(--petal)" />
      <path
        d="M205 54v10m-5-5h10M42 272v8m-4-4h8"
        stroke="var(--pollen)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
