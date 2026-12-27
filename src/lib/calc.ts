import { CROP_MAP, type Crop } from '../data/crops'

export interface Plot {
  cropId: string
  /** 재배 면적 (평) */
  area: number
  /** 확인 시점 시세 (원/kg). 미입력 시 기준 시세 사용 */
  price?: number
  /** 작기 수 재정의 */
  cycles?: number
}

export interface PlotResult {
  plot: Plot
  crop: Crop
  price: number
  cycles: number
  /** 연간 총 수확량 (kg) */
  yieldKg: number
  /** 연 매출 (원) */
  revenue: number
  /** 평당 연 매출 (원) */
  revenuePerPyeong: number
}

export interface Summary {
  results: PlotResult[]
  totalArea: number
  usedArea: number
  remainingArea: number
  totalRevenue: number
  totalYieldKg: number
  /** 평당 평균 연 매출 (사용 면적 기준) */
  avgRevenuePerPyeong: number
}

export function effectivePrice(plot: Plot): number {
  const crop = CROP_MAP[plot.cropId]
  return plot.price ?? crop?.basePrice ?? 0
}

export function calcPlot(plot: Plot, priceFactor = 1): PlotResult | null {
  const crop = CROP_MAP[plot.cropId]
  if (!crop) return null
  const price = Math.max(0, effectivePrice(plot) * priceFactor)
  const cycles = plot.cycles ?? crop.cyclesPerYear
  const area = Math.max(0, plot.area || 0)
  const yieldKg = area * crop.yieldPerPyeong * cycles
  const revenue = yieldKg * price
  return {
    plot,
    crop,
    price,
    cycles,
    yieldKg,
    revenue,
    revenuePerPyeong: area > 0 ? revenue / area : 0,
  }
}

export function summarize(totalArea: number, plots: Plot[], priceFactor = 1): Summary {
  const results = plots.map((p) => calcPlot(p, priceFactor)).filter((r): r is PlotResult => r !== null)
  const usedArea = results.reduce((s, r) => s + Math.max(0, r.plot.area || 0), 0)
  const totalRevenue = results.reduce((s, r) => s + r.revenue, 0)
  const totalYieldKg = results.reduce((s, r) => s + r.yieldKg, 0)
  return {
    results,
    totalArea,
    usedArea,
    remainingArea: totalArea - usedArea,
    totalRevenue,
    totalYieldKg,
    avgRevenuePerPyeong: usedArea > 0 ? totalRevenue / usedArea : 0,
  }
}

export const fmtWon = (n: number) => `${Math.round(n).toLocaleString('ko-KR')}원`

/** 1억 2,345만원 형식 */
export function fmtWonKorean(n: number): string {
  const v = Math.round(n)
  if (v === 0) return '0원'
  const eok = Math.floor(v / 100_000_000)
  const man = Math.floor((v % 100_000_000) / 10_000)
  const rest = v % 10_000
  const parts: string[] = []
  if (eok) parts.push(`${eok.toLocaleString('ko-KR')}억`)
  if (man) parts.push(`${man.toLocaleString('ko-KR')}만`)
  if (!eok && !man) parts.push(rest.toLocaleString('ko-KR'))
  return parts.join(' ') + '원'
}

export const fmtNum = (n: number, digits = 0) =>
  n.toLocaleString('ko-KR', { maximumFractionDigits: digits })
