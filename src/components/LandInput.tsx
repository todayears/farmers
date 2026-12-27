import { PYEONG_IN_M2 } from '../data/crops'
import { fmtNum } from '../lib/calc'

const PRESETS = [300, 1000, 3000, 10000]

interface Props {
  value: number
  used: number
  onChange: (v: number) => void
}

export function LandInput({ value, used, onChange }: Props) {
  const ratio = value > 0 ? Math.min(1, used / value) : 0
  const over = used > value

  return (
    <section className="rounded-3xl bg-white/80 backdrop-blur border border-soil-200/70 shadow-[0_8px_30px_-12px_rgba(45,36,25,0.15)] p-6 md:p-8 animate-rise">
      <div className="flex items-center gap-3 mb-5">
        <span className="flex items-center justify-center size-8 rounded-full bg-leaf-500 text-white text-sm font-bold">1</span>
        <h2 className="text-lg md:text-xl font-bold tracking-tight">농지 면적</h2>
      </div>

      <label className="block">
        <span className="text-sm text-soil-800/70">총 땅 면적</span>
        <div className="mt-2 flex items-end gap-2 border-b-2 border-soil-200 focus-within:border-leaf-500 transition-colors pb-2">
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={value || ''}
            placeholder="0"
            onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
            className="w-full bg-transparent text-4xl md:text-5xl font-extrabold tracking-tighter outline-none placeholder:text-soil-200"
          />
          <span className="text-xl font-semibold text-soil-800/60 pb-1">평</span>
        </div>
      </label>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-soil-800/70">
        <span>≈ {fmtNum(value * PYEONG_IN_M2)} ㎡ · {fmtNum(value / 300, 1)} 마지기(300평)</span>
        <span>{fmtNum(value * PYEONG_IN_M2 / 10000, 2)} ha</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all active:scale-95 ${
              value === p
                ? 'bg-leaf-600 text-white border-leaf-600 shadow-sm'
                : 'bg-white border-soil-200 hover:border-leaf-400 hover:text-leaf-700'
            }`}
          >
            {fmtNum(p)}평
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span className={over ? 'text-red-600' : 'text-soil-800/70'}>
            배분 {fmtNum(used)}평 / {fmtNum(value)}평
          </span>
          <span className={over ? 'text-red-600 font-semibold' : 'text-leaf-700'}>
            {over ? `${fmtNum(used - value)}평 초과` : `${fmtNum(value - used)}평 남음`}
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-soil-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-red-500' : 'bg-gradient-to-r from-leaf-400 to-leaf-600'}`}
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
      </div>
    </section>
  )
}
