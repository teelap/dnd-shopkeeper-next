import type { Item, InventoryItem, MerchantOptions } from './types'
import {
  PREFERRED_ITEM_RATIO,
  UNSATISFIED_PRICE_MULTIPLIER,
  FAVORED_PRICE_MULTIPLIER,
  STOCK_LEVELS,
  PRICE_MULTIPLIERS,
} from './constants'

export function generateInventory(options: MerchantOptions, items: Item[]): InventoryItem[] {
  let filteredItems = items

  if (options.categories.length > 0) {
    filteredItems = filteredItems.filter((item) => options.categories.includes(item.category))
  }

  const rarityPercentages = options.rarityPercentages
  const selectedRarities = Object.keys(rarityPercentages).filter(
    (rarity) => rarityPercentages[rarity] > 0
  )

  filteredItems = filteredItems.filter((item) => selectedRarities.includes(item.rarity))

  const itemsByRarity: Record<string, { preferred: Item[]; nonPreferred: Item[] }> = {}
  for (const rarity of selectedRarities) {
    itemsByRarity[rarity] = { preferred: [], nonPreferred: [] }
  }

  const { merchantRace } = options

  function isPreferred(item: Item): boolean {
    if (!item.raceAffiliation || item.raceAffiliation.length === 0) return false
    return item.raceAffiliation.includes(merchantRace) || item.raceAffiliation.includes('None')
  }

  for (const item of filteredItems) {
    if (!itemsByRarity[item.rarity]) continue
    if (merchantRace && merchantRace !== 'Any') {
      if (isPreferred(item)) {
        itemsByRarity[item.rarity].preferred.push(item)
      } else {
        itemsByRarity[item.rarity].nonPreferred.push(item)
      }
    } else {
      itemsByRarity[item.rarity].preferred.push(item)
    }
  }

  const itemCount = determineItemCount(options.stockLevel, filteredItems.length)

  const rarityProbs = selectedRarities.map((rarity) => ({
    rarity,
    probability: parseFloat(String(rarityPercentages[rarity])) / 100,
  }))

  const totalProb = rarityProbs.reduce((sum, e) => sum + e.probability, 0)
  const normalised = rarityProbs.map((e) => ({ ...e, adj: e.probability / totalProb }))

  let cumulative = 0
  const cumProbs = normalised.map((e) => {
    cumulative += e.adj
    return { ...e, cum: cumulative }
  })

  const inventory: Item[] = []
  for (let i = 0; i < itemCount; i++) {
    const rand = Math.random()
    const entry = cumProbs.find((e) => rand <= e.cum) ?? cumProbs[cumProbs.length - 1]
    const rarityItems = itemsByRarity[entry.rarity]
    if (!rarityItems) continue

    const preferredItems = rarityItems.preferred
    const nonPreferredItems = rarityItems.nonPreferred
    const pickPreferred = Math.random() < PREFERRED_ITEM_RATIO

    let selected: Item | undefined
    if (pickPreferred && preferredItems.length > 0) {
      selected = preferredItems.splice(Math.floor(Math.random() * preferredItems.length), 1)[0]
    } else if (nonPreferredItems.length > 0) {
      selected = nonPreferredItems.splice(Math.floor(Math.random() * nonPreferredItems.length), 1)[0]
    } else if (preferredItems.length > 0) {
      selected = preferredItems.splice(Math.floor(Math.random() * preferredItems.length), 1)[0]
    }

    if (selected) inventory.push(selected)
  }

  const multiplier = getPriceMultiplier(options.generalPrice)

  return inventory.map((item) => {
    const base = item.basePrice * multiplier
    return {
      ...item,
      mainPrice: base.toFixed(2),
      unsatisfiedPrice: (base * UNSATISFIED_PRICE_MULTIPLIER).toFixed(2),
      favoredPrice: (base * FAVORED_PRICE_MULTIPLIER).toFixed(2),
    }
  })
}

function getPriceMultiplier(option: string): number {
  const config = PRICE_MULTIPLIERS[option as keyof typeof PRICE_MULTIPLIERS] ?? PRICE_MULTIPLIERS.Normal
  if (config.delta === 0) return config.base
  const randomDelta = Math.random() * config.delta * 2 - config.delta
  return Math.max(config.base + config.base * randomDelta, 0.1)
}

function determineItemCount(stockLevel: string, available: number): number {
  const range = STOCK_LEVELS[stockLevel as keyof typeof STOCK_LEVELS] ?? STOCK_LEVELS.Normal
  const max = Math.min(range.max, available)
  const min = Math.min(range.min, max)
  if (min === max) return min
  return Math.floor(Math.random() * (max - min + 1) + min)
}
