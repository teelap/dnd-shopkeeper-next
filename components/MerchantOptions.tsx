'use client'

import { useAppContext } from './AppContext'
import { defaultRarityPercentages } from '@/lib/constants'

const RACES = ['Any', 'Human', 'Elf', 'Dwarf', 'Orc', 'Gnome', 'Halfling', 'Dragonborn', 'Tiefling']
const CATEGORIES = ['Weapon', 'Armor', 'Potion', 'Scroll', 'Wondrous Item']
const RARITIES = ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary']
const MERCHANT_TYPES = [
  { label: 'Street Vendor / Opportunist',         value: 'Street Vendor' },
  { label: 'Small Shopkeeper / Local Artisan',     value: 'Small Shopkeeper' },
  { label: 'Successful Merchant / Regional Trader',value: 'Successful Merchant' },
  { label: 'Wealthy Merchant / Guild Official',    value: 'Wealthy Merchant' },
  { label: 'High Merchant / Merchant Prince',      value: 'High Merchant' },
]

export default function MerchantOptions() {
  const { options, setOptions } = useAppContext()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const { name, value } = e.target
    setOptions((prev) => ({ ...prev, [name]: value }))
  }

  function handleCategoriesChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selected = Array.from(e.target.selectedOptions).map((o) => o.value)
    setOptions((prev) => ({ ...prev, categories: selected }))
  }

  function handleRarityChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    const num = parseInt(value, 10)
    setOptions((prev) => {
      const next = { ...prev.rarityPercentages, [name]: isNaN(num) ? 0 : num }
      const total = Object.values(next).reduce((s, v) => s + v, 0)
      return {
        ...prev,
        rarityPercentages: next,
        rarityPercentageError: total !== 100 ? `Percentages must sum to 100% (currently ${total}%)` : '',
      }
    })
  }

  function handleReset() {
    setOptions((prev) => ({
      ...prev,
      rarityPercentages: defaultRarityPercentages,
      rarityPercentageError: '',
    }))
  }

  const select = 'w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500'
  const label = 'block text-sm font-medium text-zinc-400 mb-1'

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-amber-400">Merchant Options</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Merchant Race</label>
          <select name="merchantRace" value={options.merchantRace} onChange={handleChange} className={select}>
            {RACES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className={label}>Merchant Type</label>
          <select name="merchantType" value={options.merchantType} onChange={handleChange} className={select}>
            {MERCHANT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={label}>Stock Level</label>
          <select name="stockLevel" value={options.stockLevel} onChange={handleChange} className={select}>
            <option>Well Stocked</option>
            <option>Normal</option>
            <option>Slim Pickens</option>
          </select>
        </div>

        <div>
          <label className={label}>General Price</label>
          <select name="generalPrice" value={options.generalPrice} onChange={handleChange} className={select}>
            <option>Cheap</option>
            <option>Low</option>
            <option>Normal</option>
            <option>High</option>
            <option>Expensive</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={label}>Categories <span className="text-zinc-500">(hold Ctrl/Cmd to multi-select)</span></label>
          <select multiple value={options.categories} onChange={handleCategoriesChange} className={`${select} h-28`}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-zinc-400">Rarity Distribution</h3>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-2"
          >
            Reset to defaults
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {RARITIES.map((rarity) => (
            <div key={rarity}>
              <label className="block text-xs text-zinc-500 mb-1">{rarity}</label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  name={rarity}
                  min={0}
                  max={100}
                  value={options.rarityPercentages[rarity] ?? 0}
                  onChange={handleRarityChange}
                  className="w-full rounded border border-zinc-700 bg-zinc-800 px-2 py-1 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <span className="text-zinc-500 text-xs">%</span>
              </div>
            </div>
          ))}
        </div>
        {options.rarityPercentageError && (
          <p className="mt-2 text-sm text-red-400">{options.rarityPercentageError}</p>
        )}
      </div>
    </div>
  )
}
