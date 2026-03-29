'use client'

import { useState } from 'react'
import type { InventoryItem } from '@/lib/types'

const RARITY_COLOURS: Record<string, string> = {
  Common:    'text-zinc-400',
  Uncommon:  'text-green-400',
  Rare:      'text-blue-400',
  'Very Rare':'text-purple-400',
  Legendary: 'text-amber-400',
}

export default function InventoryItemCard({ item }: { item: InventoryItem }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-800/60 overflow-hidden">
      <button
        className="w-full px-4 py-3 text-left flex items-start justify-between gap-4 hover:bg-zinc-700/40 transition-colors"
        onClick={() => setExpanded((e) => !e)}
      >
        <div className="min-w-0">
          <p className="font-medium text-zinc-100 truncate">{item.name}</p>
          <p className="text-xs text-zinc-500 mt-0.5">
            {item.category} •{' '}
            <span className={RARITY_COLOURS[item.rarity] ?? 'text-zinc-400'}>
              {item.rarity}
            </span>
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-semibold text-amber-400 text-sm">{item.mainPrice} gp</p>
          <p className="text-xs text-zinc-600">{expanded ? '▲' : '▼'}</p>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-zinc-700 space-y-1.5 text-sm text-zinc-300">
          {item.description && <p>{item.description}</p>}
          {item.weight && (
            <p><span className="text-zinc-500">Weight:</span> {item.weight}</p>
          )}
          {(item.book || item.page) && (
            <p>
              <span className="text-zinc-500">Source:</span>{' '}
              {item.book}{item.book && item.page && ', '}
              {item.page && `p.${item.page}`}
            </p>
          )}
          <div className="flex gap-6 pt-1">
            <p><span className="text-zinc-500">Unsatisfied:</span> {item.unsatisfiedPrice} gp</p>
            <p><span className="text-zinc-500">Favored:</span> {item.favoredPrice} gp</p>
          </div>
        </div>
      )}
    </div>
  )
}
