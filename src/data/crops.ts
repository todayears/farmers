export type CropCategory = '곡물' | '채소' | '과일' | '특용작물' | '시설채소'

export interface Crop {
  id: string
  name: string
  emoji: string
  category: CropCategory
  /** 평당 연간 1작기 수확량 (kg) */
  yieldPerPyeong: number
  /** 기준 시세 (원/kg) — 도매·산지 평균 참고치 */
  basePrice: number
  /** 연간 작기 수 */
  cyclesPerYear: number
  note?: string
}

/** 기준 시세 확인일 (참고치). 실제 확인 시점 시세는 화면에서 직접 수정 가능 */
export const PRICE_REFERENCE_DATE = '2025-12-27'
export const PRICE_SOURCE = 'KAMIS 농산물유통정보·농업기술포털 표준수확량 참고 (참고용 근사치)'

export const PYEONG_IN_M2 = 3.3058

export const CROPS: Crop[] = [
  { id: 'rice', name: '벼(쌀)', emoji: '🌾', category: '곡물', yieldPerPyeong: 1.7, basePrice: 2500, cyclesPerYear: 1, note: '10a당 약 520kg' },
  { id: 'soybean', name: '콩', emoji: '🫘', category: '곡물', yieldPerPyeong: 0.67, basePrice: 5500, cyclesPerYear: 1 },
  { id: 'potato', name: '감자', emoji: '🥔', category: '채소', yieldPerPyeong: 8.3, basePrice: 1800, cyclesPerYear: 1 },
  { id: 'sweetpotato', name: '고구마', emoji: '🍠', category: '채소', yieldPerPyeong: 6.7, basePrice: 2500, cyclesPerYear: 1 },
  { id: 'onion', name: '양파', emoji: '🧅', category: '채소', yieldPerPyeong: 20, basePrice: 900, cyclesPerYear: 1 },
  { id: 'garlic', name: '마늘', emoji: '🧄', category: '채소', yieldPerPyeong: 4, basePrice: 4500, cyclesPerYear: 1 },
  { id: 'cabbage', name: '배추', emoji: '🥬', category: '채소', yieldPerPyeong: 33, basePrice: 500, cyclesPerYear: 1, note: '봄·가을 2기작 시 작기 수 조정' },
  { id: 'radish', name: '무', emoji: '🥗', category: '채소', yieldPerPyeong: 23, basePrice: 450, cyclesPerYear: 1 },
  { id: 'lettuce', name: '상추(노지)', emoji: '🥬', category: '채소', yieldPerPyeong: 8.3, basePrice: 3000, cyclesPerYear: 3, note: '연 3작기 기준' },
  { id: 'pepper', name: '건고추', emoji: '🌶️', category: '채소', yieldPerPyeong: 0.83, basePrice: 16000, cyclesPerYear: 1 },
  { id: 'strawberry', name: '딸기(시설)', emoji: '🍓', category: '시설채소', yieldPerPyeong: 11.7, basePrice: 12000, cyclesPerYear: 1 },
  { id: 'tomato', name: '토마토(시설)', emoji: '🍅', category: '시설채소', yieldPerPyeong: 33, basePrice: 2500, cyclesPerYear: 1 },
  { id: 'cucumber', name: '오이(시설)', emoji: '🥒', category: '시설채소', yieldPerPyeong: 40, basePrice: 2000, cyclesPerYear: 1 },
  { id: 'apple', name: '사과', emoji: '🍎', category: '과일', yieldPerPyeong: 8.3, basePrice: 3500, cyclesPerYear: 1 },
  { id: 'pear', name: '배', emoji: '🍐', category: '과일', yieldPerPyeong: 10, basePrice: 3000, cyclesPerYear: 1 },
  { id: 'grape', name: '포도(샤인머스캣)', emoji: '🍇', category: '과일', yieldPerPyeong: 6, basePrice: 8000, cyclesPerYear: 1 },
  { id: 'sesame', name: '참깨', emoji: '🌱', category: '특용작물', yieldPerPyeong: 0.2, basePrice: 20000, cyclesPerYear: 1 },
  { id: 'perilla', name: '들깨', emoji: '🌿', category: '특용작물', yieldPerPyeong: 0.33, basePrice: 12000, cyclesPerYear: 1 },
]

export const CROP_MAP: Record<string, Crop> = Object.fromEntries(CROPS.map((c) => [c.id, c]))

export const CATEGORIES: CropCategory[] = ['곡물', '채소', '시설채소', '과일', '특용작물']
