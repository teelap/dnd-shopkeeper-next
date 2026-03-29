'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Item, InventoryItem, MerchantOptions } from '@/lib/types'
import { DEFAULT_OPTIONS } from '@/lib/constants'

interface AppContextValue {
  options: MerchantOptions
  setOptions: React.Dispatch<React.SetStateAction<MerchantOptions>>
  items: Item[]
  inventory: InventoryItem[]
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>
  goldOnHand: string
  setGoldOnHand: React.Dispatch<React.SetStateAction<string>>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({
  children,
  initialItems,
}: {
  children: React.ReactNode
  initialItems: Item[]
}) {
  const [options, setOptions] = useState<MerchantOptions>(() => {
    if (typeof window === 'undefined') return DEFAULT_OPTIONS
    try {
      const saved = localStorage.getItem('merchant-options')
      return saved ? JSON.parse(saved) : DEFAULT_OPTIONS
    } catch {
      return DEFAULT_OPTIONS
    }
  })

  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [goldOnHand, setGoldOnHand] = useState('0')

  useEffect(() => {
    localStorage.setItem('merchant-options', JSON.stringify(options))
  }, [options])

  return (
    <AppContext.Provider
      value={{
        options,
        setOptions,
        items: initialItems,
        inventory,
        setInventory,
        goldOnHand,
        setGoldOnHand,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider')
  return ctx
}
