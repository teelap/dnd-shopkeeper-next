'use server'

import { auth } from '@clerk/nextjs/server'
import { sql } from '@/lib/db'
import type { Item } from '@/lib/types'

export async function getItems(): Promise<Item[]> {
  const rows = await sql`
    SELECT
      id,
      name,
      category,
      rarity,
      base_price       AS "basePrice",
      race_affiliation AS "raceAffiliation",
      description,
      weight,
      book,
      page
    FROM items
    ORDER BY name
  `
  return rows as Item[]
}

export async function uploadItems(items: Omit<Item, 'id'>[]): Promise<void> {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')

  for (const item of items) {
    await sql`
      INSERT INTO items (name, category, rarity, base_price, race_affiliation, description, weight, book, page)
      VALUES (
        ${item.name},
        ${item.category},
        ${item.rarity},
        ${item.basePrice},
        ${item.raceAffiliation},
        ${item.description ?? null},
        ${item.weight ?? null},
        ${item.book ?? null},
        ${item.page ?? null}
      )
    `
  }
}

export async function deleteAllItems(): Promise<void> {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')
  await sql`TRUNCATE TABLE items RESTART IDENTITY`
}
