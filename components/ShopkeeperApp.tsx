'use client'

import { useAppContext } from './AppContext'
import MerchantOptions from './MerchantOptions'
import InventoryList from './InventoryList'
import { generateInventory } from '@/lib/generateInventory'
import { calculateGoldOnHand } from '@/lib/calculateGoldOnHand'

export default function ShopkeeperApp({ isAdmin }: { isAdmin: boolean }) {
  const { options, items, setInventory, setGoldOnHand } = useAppContext()

  function handleGenerate() {
    if (options.rarityPercentageError) {
      alert('Fix the rarity percentages before generating.')
      return
    }
    if (items.length === 0) {
      alert('No items in the database yet. An admin needs to upload a CSV first.')
      return
    }
    setInventory(generateInventory(options, items))
    setGoldOnHand(calculateGoldOnHand(options.merchantType).toFixed(2))
  }

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-zinc-700 bg-zinc-800/60 p-5">
        <MerchantOptions />
        <div className="mt-6">
          <button
            onClick={handleGenerate}
            className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm transition-colors"
          >
            Generate Inventory
          </button>
        </div>
      </div>

      <InventoryList />

      {isAdmin && (
        <div className="pt-4 border-t border-zinc-800">
          <AdminSection />
        </div>
      )}
    </div>
  )
}

// Lazy-load so Clerk + papaparse don't bloat the main bundle for regular users
function AdminSection() {
  const ItemDataManagement = require('./ItemDataManagement').default
  return <ItemDataManagement />
}
