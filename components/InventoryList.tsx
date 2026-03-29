'use client'

import { useAppContext } from './AppContext'
import InventoryItemCard from './InventoryItem'

export default function InventoryList() {
  const { inventory, goldOnHand, options } = useAppContext()

  if (inventory.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-700 p-10 text-center">
        <p className="text-zinc-500 text-sm">Configure the merchant above and hit Generate.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-amber-400">
          Inventory <span className="text-zinc-500 font-normal text-sm">({inventory.length} items)</span>
        </h2>
        <div className="text-sm text-zinc-400">
          <span className="text-zinc-500">Gold on hand: </span>
          <span className="text-amber-400 font-medium">{goldOnHand} gp</span>
          <span className="ml-3 text-zinc-600 text-xs">{options.merchantType}</span>
        </div>
      </div>
      <div className="space-y-2">
        {inventory.map((item, i) => (
          <InventoryItemCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  )
}
