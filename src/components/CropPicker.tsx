import { useMemo, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { CATEGORIES, CROPS, type CropCategory } from '../data/crops'
import { fmtWon } from '../lib/calc'

interface Props {
  selectedIds: string[]
  onAdd: (cropId: string) => void
  onClose: () => void
}

export function CropPicker({ selectedIds, onAdd, onClose }: Props) {
  const [cat, setCat] = useState<CropCategory | '전체'>('전체')
  const [q, setQ] = useState('')

  const list = useMemo(
    () =>
      CROPS.filter((c) => (cat === '전체' || c.category === cat) && c.name.includes(q.trim())),
    [cat, q],
  )

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label="품종 선택">
      <div className="absolute inset-0 bg-soil-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-2xl max-h-[88vh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col animate-rise">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h3 className="text-lg font-bold">품종 추가</h3>
          <button type="button" onClick={onClose} aria-label="닫기" className="p-2 -m-2 rounded-lg hover:bg-soil-50">
            <X className="size-5" />
          </button>
        </div>

        <div className="px-6 pb-3 space-y-3">
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="품종 검색"
            className="w-full rounded-xl bg-soil-50 px-4 py-3 outline-none focus:ring-2 ring-leaf-400"
          />
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-6 px-6">
            {(['전체', ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  cat === c ? 'bg-soil-900 text-white' : 'bg-soil-100 hover:bg-soil-200 text-soil-800'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="overflow-y-auto px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {list.map((c) => {
            const picked = selectedIds.includes(c.id)
            return (
              <li key={c.id}>
                <button
                  type="button"
                  disabled={picked}
                  onClick={() => onAdd(c.id)}
                  className="w-full flex items-center gap-3 text-left rounded-xl border border-soil-200/70 px-4 py-3 hover:border-leaf-400 hover:bg-leaf-50 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-soil-200/70 transition-colors"
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold">{c.name}</span>
                    <span className="block text-xs text-soil-800/60">
                      {c.category} · 평당 {c.yieldPerPyeong}kg · {fmtWon(c.basePrice)}/kg
                    </span>
                  </span>
                  {picked ? (
                    <span className="text-xs font-medium text-soil-800/50">추가됨</span>
                  ) : (
                    <Plus className="size-4 text-leaf-600" />
                  )}
                </button>
              </li>
            )
          })}
          {list.length === 0 && (
            <li className="col-span-full py-10 text-center text-sm text-soil-800/50">검색 결과가 없습니다</li>
          )}
        </ul>
      </div>
    </div>
  )
}
