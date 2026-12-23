import { useState } from 'react'

const W = 800
const PAD_RIGHT = 52
const PAD_TOP = 20
const PAD_BOTTOM = 28
const GRID = [0, 25, 50, 75, 100]

// Stepped line chart of the DA probability (0–100) over time.
export default function PriceChart({ data, labels, height = 300 }) {
  const [hover, setHover] = useState(null)
  const plotW = W - PAD_RIGHT
  const plotH = height - PAD_TOP - PAD_BOTTOM
  const x = (i) => (i * plotW) / (data.length - 1)
  const y = (p) => PAD_TOP + plotH * (1 - p / 100)

  let path = `M0 ${y(data[0])}`
  data.forEach((p, i) => {
    if (i > 0 && p !== data[i - 1]) path += ` H${x(i)} V${y(p)}`
  })
  path += ` H${plotW}`

  const last = data.length - 1

  const handleMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = Math.round((((e.clientX - box.left) / box.width) * W * (data.length - 1)) / plotW)
    setHover(i >= 0 && i <= last ? i : null)
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      className="price-chart"
      role="img"
      aria-label={`Evoluția probabilității DA: de la ${data[0]}% la ${data[last]}%`}
      onMouseMove={handleMove}
      onMouseLeave={() => setHover(null)}
    >
      {GRID.map((p) => (
        <g key={p}>
          <line x1="0" x2={plotW} y1={y(p)} y2={y(p)} className="chart-grid" />
          <text x={plotW + 12} y={y(p) + 4} className="chart-label">{p}%</text>
        </g>
      ))}
      {labels.map((label, k) => (
        <text
          key={label}
          x={(k * plotW) / (labels.length - 1)}
          y={height - 6}
          className="chart-label"
          textAnchor={k === 0 ? 'start' : k === labels.length - 1 ? 'end' : 'middle'}
        >
          {label}
        </text>
      ))}

      <path d={path} className="chart-line" />
      <circle cx={plotW} cy={y(data[last])} r="9" className="chart-halo" />
      <circle cx={plotW} cy={y(data[last])} r="4.5" className="chart-dot" />

      {hover !== null && (
        <g>
          <line x1={x(hover)} x2={x(hover)} y1={PAD_TOP} y2={height - PAD_BOTTOM} stroke="#0F172A" />
          <circle cx={x(hover)} cy={y(data[hover])} r="5" fill="#fff" stroke="#059669" strokeWidth="2.5" />
          <g transform={`translate(${Math.min(x(hover) + 12, plotW - 96)} ${PAD_TOP + 4})`}>
            <rect width="88" height="30" rx="8" fill="#0F172A" />
            <text x="12" y="20" fill="#fff" fontSize="13" fontWeight="600">DA {data[hover]}%</text>
          </g>
        </g>
      )}
    </svg>
  )
}
