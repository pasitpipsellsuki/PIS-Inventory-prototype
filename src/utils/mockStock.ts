import type { StockLocation } from '@/entity/Type/Product/StockLocation'

export type ProductStockSummary = {
  onHand: number // total on-hand across all locations (= sum of location.quantity)
  threshold: number | null
  hasLocation: boolean // false => product has NO location assigned (show "no location" marker)
  loadError: boolean // true => simulate stock load failure for this product
}

// Deterministic scenario buckets. Selection is derived from productId so the same
// product always yields the same scenario (no Math.random / Date.now at module scope).
type StockScenario =
  | 'healthy'
  | 'low-stock'
  | 'negative-oversold'
  | 'zero-at-all-locations'
  | 'no-location'
  | 'load-error'
  | 'single-location'
  | 'many-locations'

const SCENARIOS: StockScenario[] = [
  'healthy',
  'low-stock',
  'negative-oversold',
  'zero-at-all-locations',
  'no-location',
  'load-error'
]

// Explicit per-product overrides so specific demo/QA products always show a
// chosen scenario (single-location, many-locations) regardless of the hash bucket.
const SCENARIO_OVERRIDE: Record<string, StockScenario> = {
  'mock-7': 'single-location',
  'mock-8': 'many-locations'
}

// Deterministic, stable updatedAt so the mock never depends on Date.now at runtime.
const MOCK_UPDATED_AT = '2026-06-01T08:00:00.000Z'

function hashProductId(productId: string): number {
  let sum = 0
  for (let i = 0; i < productId.length; i++) {
    sum += productId.charCodeAt(i)
  }
  return sum
}

function scenarioForProduct(productId: string): StockScenario {
  if (!productId) return 'healthy'
  if (SCENARIO_OVERRIDE[productId]) return SCENARIO_OVERRIDE[productId]
  return SCENARIOS[hashProductId(productId) % SCENARIOS.length]
}

function makeLocation(
  productId: string,
  suffix: string,
  name: string,
  type: StockLocation['type'],
  quantity: number,
  reserve: number,
  threshold: number | null
): StockLocation {
  return {
    id: `${productId}-loc-${suffix}`,
    name,
    type,
    available: quantity - reserve,
    unavailable: 0,
    reserve,
    preorder: 0,
    quantity,
    threshold,
    updatedAt: MOCK_UPDATED_AT
  }
}

export function getMockStockLocations(productId: string): StockLocation[] {
  const scenario = scenarioForProduct(productId)

  switch (scenario) {
    case 'healthy':
      return [
        makeLocation(productId, 'store', 'หน้าร้าน', 'in_store', 48, 3, 10),
        makeLocation(productId, 'wh', 'คลังกลาง', 'warehouse', 132, 12, 20)
      ]
    case 'low-stock':
      // sum onHand (= 8) <= threshold (= 10)
      return [
        makeLocation(productId, 'store', 'หน้าร้าน', 'in_store', 5, 1, 10),
        makeLocation(productId, 'wh', 'คลังกลาง', 'warehouse', 3, 0, 10)
      ]
    case 'negative-oversold':
      // one location oversold so summed onHand is negative
      return [
        makeLocation(productId, 'store', 'หน้าร้าน', 'in_store', -15, 4, 5),
        makeLocation(productId, 'wh', 'คลังกลาง', 'warehouse', 3, 0, 5)
      ]
    case 'zero-at-all-locations':
      return [
        makeLocation(productId, 'store', 'หน้าร้าน', 'in_store', 0, 0, 5),
        makeLocation(productId, 'wh', 'คลังกลาง', 'warehouse', 0, 0, 5)
      ]
    case 'single-location':
      return [makeLocation(productId, 'store', 'หน้าร้าน', 'in_store', 64, 4, 10)]
    case 'many-locations':
      // 12 locations -> panel body scrolls while the total stays pinned (AC9)
      return Array.from({ length: 12 }, (_, i) =>
        makeLocation(
          productId,
          `wh${i + 1}`,
          `คลังสาขา ${i + 1}`,
          i % 3 === 0 ? 'in_store' : 'warehouse',
          10 + i,
          i % 4,
          20
        )
      )
    case 'no-location':
      return []
    case 'load-error':
      // breakdown also fails to load -> no fabricated locations
      return []
    default:
      return []
  }
}

export function getMockStockSummary(productId: string): ProductStockSummary {
  const scenario = scenarioForProduct(productId)
  const locations = getMockStockLocations(productId)
  const onHand = locations.reduce((acc, loc) => acc + loc.quantity, 0)

  switch (scenario) {
    case 'load-error':
      return { onHand: 0, threshold: null, hasLocation: false, loadError: true }
    case 'no-location':
      return { onHand: 0, threshold: null, hasLocation: false, loadError: false }
    case 'low-stock':
      return { onHand, threshold: 10, hasLocation: true, loadError: false }
    case 'negative-oversold':
      return { onHand, threshold: 5, hasLocation: true, loadError: false }
    case 'zero-at-all-locations':
      return { onHand, threshold: 5, hasLocation: true, loadError: false }
    case 'single-location':
      return { onHand, threshold: 10, hasLocation: true, loadError: false }
    case 'many-locations':
      return { onHand, threshold: 20, hasLocation: true, loadError: false }
    case 'healthy':
    default:
      // threshold derived from first location threshold for consistency with breakdown
      return { onHand, threshold: 10, hasLocation: true, loadError: false }
  }
}
