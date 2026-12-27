import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { fmtNum, fmtWon, fmtWonKorean, type Summary } from '../lib/calc'

const COLORS = ['#44933d', '#67b05f', '#97cd91', '#2a5d27', '#c3e3bf', '#32762d', '#e6d9c3', '#4a3b2a']

interface Props {
  summary: Summary
  priceFactor: number
  onPriceFactor: (f: number) => void
}

export function ResultsPanel({ summary, priceFactor, onPriceFactor }: Props) {
  const { results, totalRevenue, usedArea, totalYieldKg, avgRevenuePerPyeong } = summary
  const sorted = [...results].filter((r) => r.revenue > 0).sort((a, b) => b.revenue - a.revenue)
  const pct = Math.round((priceFactor - 1) * 100)

  return (
    <aside className="lg:sticky lg:top-6 space-y-4 animate-rise" style={{ animationDelay: '120ms' }}>
      {/* 메인 KPI */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf-700 via-leaf-800 to-soil-900 text-white p-6 md:p-8 shadow-[0_20px_50px_-20px_rgba(42,93,39,0.6)]">
        <div className="absolute -right-10 -top-10 size-48 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute right-6 bottom-6 text-7xl opacity-10 select-none">🌾</div>
        <p className="text-sm text-white/70 font-medium">예상 연 매출</p>
        <p className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tighter tabular-nums">
          {fmtWonKorean(totalRevenue)}
        </p>
        <p className="mt-1 text-sm text-white/60 tabular-nums">{fmtWon(totalRevenue)}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3 py-2.5">
            <dt className="text-[11px] text-white/60">월 평균</dt>
            <dd className="font-bold tabular-nums">{fmtWonKorean(totalRevenue / 12)}</dd>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3 py-2.5">
            <dt className="text-[11px] text-white/60">평당 매출</dt>
            <dd className="font-bold tabular-nums">{fmtWonKorean(avgRevenuePerPyeong)}</dd>
          </div>
          <div className="rounded-2xl bg-white/10 backdrop-blur px-3 py-2.5">
            <dt className="text-[11px] text-white/60">총 수확량</dt>
            <dd className="font-bold tabular-nums">{fmtNum(totalYieldKg)}kg</dd>
          </div>
        </dl>
      </section>

      {/* 시세 시나리오 */}
      <section className="rounded-3xl bg-white/80 backdrop-blur border border-soil-200/70 p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm">시세 변동 시나리오</h3>
          <span
            className={`inline-flex items-center gap-1 text-sm font-bold tabular-nums px-2 py-0.5 rounded-full ${
              pct > 0 ? 'bg-leaf-100 text-leaf-800' : pct < 0 ? 'bg-red-50 text-red-700' : 'bg-soil-100 text-soil-800'
            }`}
          >
            {pct > 0 ? <TrendingUp className="size-3.5" /> : pct < 0 ? <TrendingDown className="size-3.5" /> : null}
            {pct > 0 ? '+' : ''}{pct}%
          </span>
        </div>
        <input
          type="range"
          min={-50}
          max={50}
          step={5}
          value={pct}
          onChange={(e) => onPriceFactor(1 + Number(e.target.value) / 100)}
          className="mt-4"
          aria-label="전체 시세 변동률"
        />
        <div className="mt-1.5 flex justify-between text-[11px] text-soil-800/50">
          <span>-50%</span>
          <button type="button" onClick={() => onPriceFactor(1)} className="hover:text-leaf-700 font-medium">
            현재 시세
          </button>
          <span>+50%</span>
        </div>
      </section>

      {/* 품종별 매출 */}
      {sorted.length > 0 && (
        <section className="rounded-3xl bg-white/80 backdrop-blur border border-soil-200/70 p-5">
          <h3 className="font-bold text-sm mb-3">품종별 연 매출</h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sorted} layout="vertical" margin={{ left: 0, right: 8, top: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="crop.name"
                  width={84}
                  tick={{ fontSize: 12, fill: '#4a3b2a' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0,0,0,0.03)' }}
                  formatter={(v) => [fmtWon(Number(v)), '연 매출']}
                  contentStyle={{ borderRadius: 12, border: '1px solid #e6d9c3', fontSize: 12 }}
                />
                <Bar dataKey="revenue" radius={[0, 8, 8, 0]} maxBarSize={22}>
                  {sorted.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* 면적 배분 */}
      {usedArea > 0 && (
        <section className="rounded-3xl bg-white/80 backdrop-blur border border-soil-200/70 p-5">
          <h3 className="font-bold text-sm mb-1">면적 배분</h3>
          <div className="flex items-center gap-4">
            <div className="size-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={results.filter((r) => r.plot.area > 0)}
                    dataKey="plot.area"
                    nameKey="crop.name"
                    innerRadius={38}
                    outerRadius={60}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {results.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => [`${fmtNum(Number(v))}평`, '면적']}
                    contentStyle={{ borderRadius: 12, border: '1px solid #e6d9c3', fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex-1 space-y-1.5 text-xs">
              {results.map((r, i) => (
                <li key={r.crop.id} className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="flex-1 truncate">{r.crop.emoji} {r.crop.name}</span>
                  <span className="tabular-nums text-soil-800/70">
                    {fmtNum(r.plot.area)}평 · {usedArea ? Math.round((r.plot.area / usedArea) * 100) : 0}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </aside>
  )
}
