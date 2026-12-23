// Plum Pixel — three small charts in plain SVG/HTML (no chart library):
// RadarChart (a skill profile), BarList (ranked bars), ColumnChart (daily columns).
// Responsive across desktop panels and 360px–390px phone cards.
import { cn } from "@/lib/utils"

export type RadarAxis = { name: string; /** What the axis measures: legend and hover. */ desc?: string }

/** Four faint rings, a primary-tinted area with an ink edge, labels with the score ×100. */
export function RadarChart({
  axes,
  values,
  size = 260,
  legend = true,
  className,
}: {
  /** 3 or more axes (6 make a hexagon). */
  axes: RadarAxis[]
  /** One value per axis, 0–1. */
  values: number[]
  size?: number
  legend?: boolean
  className?: string
}) {
  const n = axes.length
  const vb = 280
  const c = vb / 2
  const r = vb * 0.31
  const pt = (k: number, v: number) => {
    const a = (-90 + (k * 360) / n) * (Math.PI / 180)
    return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v]
  }
  const poly = (v: (k: number) => number) => axes.map((_, k) => pt(k, v(k)).join(",")).join(" ")
  return (
    <div
      data-slot="radar-chart"
      className={cn(
        "@container flex w-full min-w-0 flex-col items-center justify-center gap-4 @[28rem]:flex-row @[28rem]:gap-8 mobile:flex-col mobile:gap-3",
        className
      )}
    >
      <svg
        viewBox={`0 0 ${vb} ${vb}`}
        style={{ maxWidth: size }}
        className="block h-auto w-full shrink-0"
        role="img"
        aria-label={axes.map((x, k) => `${x.name} ${Math.round(values[k] * 100)}`).join("，")}
      >
        {[0.25, 0.5, 0.75, 1].map((s) => (
          <polygon key={s} points={poly(() => s)} className="fill-none stroke-current stroke-opacity-15" />
        ))}
        {axes.map((_, k) => {
          const [x, y] = pt(k, 1)
          return <line key={k} x1={c} y1={c} x2={x} y2={y} className="stroke-current stroke-opacity-15" />
        })}
        <polygon points={poly((k) => values[k])} className="fill-(--pp-primary)/45 stroke-(--pp-neutral) stroke-2" />
        {axes.map((axis, k) => {
          const [x, y] = pt(k, 1.27)
          return (
            <text key={axis.name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-current text-[11.5px] font-bold">
              {axis.desc && <title>{`${axis.name}——${axis.desc}`}</title>}
              {axis.name} {Math.round(values[k] * 100)}
            </text>
          )
        })}
      </svg>
      {legend && axes.some((a) => a.desc) && (
        <dl className="m-0 grid w-full min-w-0 gap-1.5 text-xs @[28rem]:w-60 mobile:w-full">
          {axes.map((axis) => (
            <div key={axis.name} className="flex items-baseline gap-2">
              <dt className="w-9 flex-none font-bold">{axis.name}</dt>
              <dd className="m-0 min-w-0 flex-1 text-muted-foreground">{axis.desc}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

/** Ranked horizontal bars: a label column, a teal bar, the number after it. */
export function BarList({
  rows,
  scale = 0.82,
  className,
}: {
  rows: { label: string; value: number }[]
  /** Share of the track the longest bar takes. */
  scale?: number
  className?: string
}) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <ul data-slot="bar-list" className={cn("@container m-0 flex w-full min-w-0 list-none flex-col gap-2.5 p-0", className)}>
      {rows.map((r) => (
        <li
          key={r.label}
          title={`${r.label}：${r.value}`}
          className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-2.5 text-sm @[22rem]:grid-cols-[8rem_minmax(0,1fr)] mobile:grid-cols-[5.5rem_minmax(0,1fr)]"
        >
          <span className="truncate">{r.label}</span>
          <span className="flex min-w-0 items-center gap-2">
            <span
              className="h-3 rounded-r-sm bg-(--pp-chart-teal)"
              style={{ width: `${(r.value / max) * scale * 100}%`, minWidth: r.value > 0 ? 3 : 0 }}
            />
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{r.value}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Daily columns in teal with gridlines; the highest and the latest column carry their number. */
export function ColumnChart({
  data,
  ticks,
  className,
}: {
  /** One column per day (or bucket): its label, an optional second line, the value. */
  data: { label: string; sub?: string; value: number }[]
  /** Gridline values, bottom to top; the last one is the top of the scale. */
  ticks?: number[]
  className?: string
}) {
  const peak = Math.max(1, ...data.map((d) => d.value))
  const t = ticks ?? [0, Math.ceil(peak / 2 / 10) * 10, Math.ceil(peak / 10) * 10]
  const top = t[t.length - 1] || peak
  const peakIdx = data.findIndex((d) => d.value === peak)
  return (
    <div data-slot="column-chart" className={cn("w-full min-w-0 pt-3", className)}>
      <div className="relative ml-7 h-44 mobile:h-36">
        {t.map((v) => (
          <div key={v} className="absolute inset-x-0 border-t border-(--pp-base-300)" style={{ bottom: `${(v / top) * 100}%` }}>
            <span className="absolute -left-7 w-5 -translate-y-1/2 text-right text-[11px] text-(--pp-ink-subtle) tabular-nums">{v}</span>
          </div>
        ))}
        <div className="absolute inset-0 flex">
          {data.map((d, i) => (
            <div key={d.label} title={`${d.label}：${d.value}`} className="relative flex min-w-0 flex-1 items-end justify-center px-0.5 hover:bg-muted/60">
              {(i === peakIdx || i === data.length - 1) && (
                <span className="absolute text-[11px] font-semibold tabular-nums" style={{ bottom: `calc(${(d.value / top) * 100}% + 3px)` }}>
                  {d.value}
                </span>
              )}
              <div className="w-5 max-w-[68%] rounded-t-sm bg-(--pp-chart-teal) mobile:w-3.5" style={{ height: `${(d.value / top) * 100}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 ml-7 flex text-xs text-muted-foreground">
        {data.map((d) => (
          <span key={d.label} className="min-w-0 flex-1 truncate px-0.5 text-center text-[11px] leading-tight tabular-nums">
            {d.label}
            {d.sub && <small className="block truncate text-[10px] text-foreground/50">{d.sub}</small>}
          </span>
        ))}
      </div>
    </div>
  )
}
