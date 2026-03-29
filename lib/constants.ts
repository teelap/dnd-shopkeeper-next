export const defaultRarityPercentages: Record<string, number> = {
  Common: 60,
  Uncommon: 30,
  Rare: 6,
  'Very Rare': 3,
  Legendary: 1,
}

export const PREFERRED_ITEM_RATIO = 0.7

export const UNSATISFIED_PRICE_MULTIPLIER = 1.25
export const FAVORED_PRICE_MULTIPLIER = 0.75

export const STOCK_LEVELS = {
  'Well Stocked': { min: 10, max: 16 },
  Normal: { min: 8, max: 12 },
  'Slim Pickens': { min: 3, max: 8 },
} as const

export const PRICE_MULTIPLIERS = {
  Cheap: { base: 0.4, delta: 0.3 },
  Low: { base: 0.75, delta: 0.15 },
  Normal: { base: 1.0, delta: 0.0 },
  High: { base: 1.25, delta: 0.15 },
  Expensive: { base: 1.7, delta: 0.3 },
} as const

export const DEFAULT_OPTIONS = {
  merchantRace: 'Any',
  categories: [] as string[],
  stockLevel: 'Normal' as const,
  generalPrice: 'Normal' as const,
  merchantType: 'Small Shopkeeper',
  rarityPercentages: defaultRarityPercentages,
  rarityPercentageError: '',
}
