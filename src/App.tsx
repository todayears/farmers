import { useMemo, useState } from 'react'
import { Plus, RotateCcw, Sprout } from 'lucide-react'
import { CropCard } from './components/CropCard'
import { CropPicker } from './components/CropPicker'
import { LandInput } from './components/LandInput'
import { ResultsPanel } from './components/ResultsPanel'
import { PRICE_REFERENCE_DATE, PRICE_SOURCE } from './data/crops'
import { usePersistedState } from './hooks/usePersistedState'
import { summarize, type Plot } from './lib/calc'

export default function App() {
  const [state, setState, reset] = usePersistedState()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [priceFactor, setPriceFactor] = useState(1)

  const summary = useMemo(
    () => summarize(state.totalArea, state.plots, priceFactor),
    [state.totalArea, state.plots, priceFactor],
  )

  const setTotalArea = (totalArea: number) => setState((s) => ({ ...s, totalArea }))

  const updatePlot = (cropId: string, patch: Partial<Plot>) =>
    setState((s) => ({
      ...s,
      plots: s.plots.map((p) => {
        if (p.cropId !== cropId) return p
        const next = { ...p, ...patch }
        if (patch.price === undefined && 'price' in patch) delete next.price
        return next
      }),
    }))

  const removePlot = (cropId: string) =>
    setState((s) => ({ ...s, plots: s.plots.filter((p) => p.cropId !== cropId) }))

  const addPlot = (cropId: string) => {
    const remaining = Math.max(0, summary.remainingArea)
    setState((s) => ({ ...s, plots: [...s.plots, { cropId, area: Math.round(remaining) }] }))
    setPickerOpen(false)
  }

  return (
    <div className="min-h-dvh">
      <header className="max-w-6xl mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-6 flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-leaf-700 font-semibold text-sm">
            <span className="flex items-center justify-center size-7 rounded-lg bg-leaf-500 text-white">
              <Sprout className="size-4" />
            </span>
            농부 계산기
          </div>
          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            내 땅에 무엇을 심으면<br className="sm:hidden" /> 연 매출이 얼마나 나올까?
          </h1>
          <p className="mt-2 text-sm md:text-base text-soil-800/70 max-w-xl">
            땅 평수와 품종별 재배 면적을 입력하면 확인 시점 시세를 기준으로 연 매출을 바로 계산합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="hidden sm:inline-flex items-center gap-1.5 text-sm text-soil-800/60 hover:text-soil-900 px-3 py-2 rounded-xl hover:bg-white/70 transition-colors"
        >
          <RotateCcw className="size-4" /> 초기화
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-8 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div className="space-y-6">
          <LandInput value={state.totalArea} used={summary.usedArea} onChange={setTotalArea} />

          <section className="rounded-3xl bg-white/80 backdrop-blur border border-soil-200/70 shadow-[0_8px_30px_-12px_rgba(45,36,25,0.15)] p-6 md:p-8 animate-rise" style={{ animationDelay: '60ms' }}>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center size-8 rounded-full bg-leaf-500 text-white text-sm font-bold">2</span>
                <h2 className="text-lg md:text-xl font-bold tracking-tight">품종별 재배 계획</h2>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-soil-900 text-white text-sm font-semibold px-4 py-2.5 hover:bg-soil-800 active:scale-[0.98] transition-all shadow-sm"
              >
                <Plus className="size-4" /> 품종 추가
              </button>
            </div>

            {state.plots.length === 0 ? (
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="w-full rounded-2xl border-2 border-dashed border-soil-200 py-14 text-center hover:border-leaf-400 hover:bg-leaf-50/50 transition-colors"
              >
                <div className="text-4xl mb-2">🌱</div>
                <p className="font-semibold">아직 선택한 품종이 없어요</p>
                <p className="text-sm text-soil-800/60 mt-1">품종을 추가하고 재배 면적을 배분해 보세요</p>
              </button>
            ) : (
              <div className="space-y-3">
                {summary.results.map((r) => (
                  <CropCard
                    key={r.crop.id}
                    result={r}
                    maxArea={state.totalArea}
                    remaining={Math.max(0, summary.remainingArea)}
                    onChange={(patch) => updatePlot(r.crop.id, patch)}
                    onRemove={() => removePlot(r.crop.id)}
                  />
                ))}
              </div>
            )}

            <p className="mt-6 text-[11px] leading-relaxed text-soil-800/50">
              기준 시세 {PRICE_REFERENCE_DATE} · {PRICE_SOURCE}. 수확량은 표준 재배 기준 평균치로, 실제 작황·품질·유통 경로에 따라 달라질 수 있습니다. 각 품종 카드에서 확인 시점 시세를 직접 입력하면 그 값으로 계산됩니다.
            </p>
          </section>
        </div>

        <ResultsPanel summary={summary} priceFactor={priceFactor} onPriceFactor={setPriceFactor} />
      </main>

      {pickerOpen && (
        <CropPicker
          selectedIds={state.plots.map((p) => p.cropId)}
          onAdd={addPlot}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  )
}
