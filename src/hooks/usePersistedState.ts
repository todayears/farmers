import { useEffect, useState } from 'react'
import type { Plot } from '../lib/calc'

const KEY = 'farmers-calc:v1'

export interface PersistedState {
  totalArea: number
  plots: Plot[]
}

const DEFAULT: PersistedState = {
  totalArea: 1000,
  plots: [
    { cropId: 'rice', area: 600 },
    { cropId: 'pepper', area: 200 },
    { cropId: 'garlic', area: 200 },
  ],
}

export function usePersistedState() {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState
        if (typeof parsed.totalArea === 'number' && Array.isArray(parsed.plots)) return parsed
      }
    } catch {
      /* ignore */
    }
    return DEFAULT
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const reset = () => setState(DEFAULT)
  return [state, setState, reset] as const
}
