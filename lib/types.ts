export interface Item {
  id: number
  name: string
  category: string
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Legendary'
  basePrice: number
  raceAffiliation: string[]
  description?: string
  weight?: string
  book?: string
  page?: string
}

export interface InventoryItem extends Item {
  mainPrice: string
  unsatisfiedPrice: string
  favoredPrice: string
}

export interface MerchantOptions {
  merchantRace: string
  categories: string[]
  stockLevel: 'Well Stocked' | 'Normal' | 'Slim Pickens'
  generalPrice: 'Cheap' | 'Low' | 'Normal' | 'High' | 'Expensive'
  merchantType: string
  rarityPercentages: Record<string, number>
  rarityPercentageError: string
}
