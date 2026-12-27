import { RotateCcw, Trash2 } from 'lucide-react'
import { PRICE_REFERENCE_DATE } from '../data/crops'
import { fmtNum, fmtWon, fmtWonKorean, type Plot, type PlotResult } from '../lib/calc'

interface Props {
  result: PlotResult
  maxArea: number
  remaining: number
  onChange: (patch: Partial<Plot>) => void
  onRemove: () => void
}

export function CropCard({ result, maxArea, remaining, onChange, onRemove }: Props) {
  const { crop, plot } = result
  const priceOverridden = plot.price !== undefined && plot.price !== crop.basePrice
  const priceDelta = priceOverridden ? ((plot.price! - crop.basePrice) / crop.basePrice) * 100 : 0
  const sliderMax = Math.max(maxArea, plot.area, 10)

  return (
    <div className="group rounded-2xl bg-white border border-soil-200/70 p-5 hover:shadow-[0_12px_30px_-14px_rgba(45,36,25,0.25)] transition-shadow animate-rise">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl leading-none">{crop.emoji}</span>
          <div>
            <h3 className="font-bold text-base leading-tight">{crop.name}</h3>
            <p className="text-xs text-soil-800/60 mt-0.5">
              평당 {fmtNum(crop.yieldPerPyeong, 2)}kg{crop.note ? ` · ${crop.note}` : ''}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label="삭제"
          className="p-2 -m-2 rounded-lg text-soil-800/40 hover:text-red-600 hover:bg-red-50 transition-colors"
        >
          <Trash2 className="size-4" />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 면적 */}
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <label htmlFor={`area-${plot.cropId}`} className="text-xs font-medium text-soil-800/70">재배 면적</label>
              {remaining > 0 && (
                <button
                  type="button"
                  onClick={() => onChange({ area: plot.area + remaining })}
                  className="text-[11px] font-medium text-leaf-700 hover:text-leaf-900 underline-offset-2 hover:underline"
                >
                  +{fmtNum(remaining)}평 채우기
                </button>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <input
                id={`area-${plot.cropId}`}
                type="number"
                min={0}
                inputMode="numeric"
                value={plot.area || ''}
                placeholder="0"
                onChange={(e) => onChange({ area: Math.max(0, Number(e.target.value)) })}
                className="w-24 text-right font-bold text-lg bg-soil-50 rounded-lg px-2 py-1 outline-none focus:ring-2 ring-leaf-400"
              />
              <span className="text-sm text-soil-800/60">평</span>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={sliderMax}
            step={sliderMax > 1000 ? 10 : 1}
            value={plot.area}
            onChange={(e) => onChange({ area: Number(e.target.value) })}
            className="mt-3"
            aria-label={`${crop.name} 재배 면적`}
          />
        </div>

        {/* 시세 */}
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor={`price-${plot.cropId}`} className="text-xs font-medium text-soil-800/70">확인 시점 시세</label>
            <div className="flex items-baseline gap-1">
              <input
                id={`price-${plot.cropId}`}
                type="number"
                min={0}
                inputMode="numeric"
                value={plot.price ?? crop.basePrice}
                onChange={(e) => onChange({ price: Math.max(0, Number(e.target.value)) })}
                className={`w-28 text-right font-bold text-lg rounded-lg px-2 py-1 outline-none focus:ring-2 ring-leaf-400 ${
                  priceOverridden ? 'bg-amber-50 text-amber-900' : 'bg-soil-50'
                }`}
              />
              <span className="text-sm text-soil-800/60">원/kg</span>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-soil-800/60">
              기준 {fmtWon(crop.basePrice)} · {PRICE_REFERENCE_DATE}
            </span>
            {priceOverridden ? (
              <button
                type="button"
                onClick={() => onChange({ price: undefined })}
                className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-900 font-medium"
              >
                <RotateCcw className="size-3" />
                {priceDelta > 0 ? '+' : ''}{priceDelta.toFixed(0)}% · 초기화
              </button>
            ) : (
              <span className="text-leaf-700">기준 시세 적용</span>
            )}
          </div>
        </div>
      </div>

      {/* 작기 + 결과 */}
      <div className="mt-5 pt-4 border-t border-dashed border-soil-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-soil-800/70">
          <span>연 작기</span>
          <div className="inline-flex rounded-lg bg-soil-50 p-0.5">
            {[1, 2, 3].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onChange({ cycles: c })}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  result.cycles === c ? 'bg-white shadow-sm text-leaf-700' : 'text-soil-800/50 hover:text-soil-800'
                }`}
              >
                {c}회
              </button>
            ))}
          </div>
          <span className="hidden sm:inline">· 수확 {fmtNum(result.yieldKg)}kg</span>
        </div>
        <div className="text-right">
          <div className="text-[11px] text-soil-800/60">연 매출</div>
          <div className="text-xl font-extrabold tracking-tight text-leaf-800">{fmtWonKorean(result.revenue)}</div>
        </div>
      </div>
    </div>
  )
}
