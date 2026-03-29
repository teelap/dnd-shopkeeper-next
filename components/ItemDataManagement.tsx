'use client'

import { useRef, useState, useTransition } from 'react'
import { useAppContext } from './AppContext'
import { uploadItems, deleteAllItems } from '@/actions/items'
import Papa from 'papaparse'
import type { Item } from '@/lib/types'

export default function ItemDataManagement() {
  const { items } = useAppContext()
  const fileRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleDownload() {
    const exportable = items.map((item) => ({
      ...item,
      raceAffiliation: item.raceAffiliation.join(', '),
    }))
    const csv = Papa.unparse(exportable)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'items.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const valid = results.data.filter((row) => row.name && row.category && row.rarity && row.basePrice)
        if (valid.length !== results.data.length) {
          setStatus(`Warning: ${results.data.length - valid.length} rows skipped (missing required fields).`)
        }

        const processed: Omit<Item, 'id'>[] = valid.map((row) => ({
          name: row.name,
          category: row.category,
          rarity: row.rarity as Item['rarity'],
          basePrice: parseFloat(row.basePrice),
          raceAffiliation: row.raceAffiliation
            ? row.raceAffiliation.split(',').map((r) => r.trim())
            : [],
          description: row.description || undefined,
          weight: row.weight || undefined,
          book: row.book || undefined,
          page: row.page || undefined,
        }))

        startTransition(async () => {
          try {
            await uploadItems(processed)
            setStatus(`Uploaded ${processed.length} items successfully.`)
          } catch (err) {
            setStatus(`Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`)
          }
        })
      },
      error: (err) => setStatus(`CSV parse error: ${err.message}`),
    })

    // reset input so same file can be re-uploaded
    if (fileRef.current) fileRef.current.value = ''
  }

  function handleDeleteAll() {
    if (!confirm('Delete ALL items from the database? This cannot be undone.')) return
    startTransition(async () => {
      try {
        await deleteAllItems()
        setStatus('All items deleted.')
      } catch (err) {
        setStatus(`Delete failed: ${err instanceof Error ? err.message : 'Unknown error'}`)
      }
    })
  }

  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-800/60 p-5 space-y-4">
      <h2 className="text-lg font-semibold text-amber-400">Item Data Management</h2>
      <p className="text-xs text-zinc-500">Admin only — changes affect all users.</p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleDownload}
          className="px-4 py-2 rounded-md bg-zinc-700 hover:bg-zinc-600 text-sm text-zinc-100 transition-colors"
        >
          Download CSV
        </button>

        <label className="px-4 py-2 rounded-md bg-zinc-700 hover:bg-zinc-600 text-sm text-zinc-100 transition-colors cursor-pointer">
          {isPending ? 'Uploading…' : 'Upload CSV'}
          <input ref={fileRef} type="file" accept=".csv" onChange={handleUpload} className="hidden" />
        </label>

        <button
          onClick={handleDeleteAll}
          disabled={isPending}
          className="px-4 py-2 rounded-md bg-red-900/60 hover:bg-red-800/60 text-sm text-red-300 transition-colors disabled:opacity-50"
        >
          Delete All Items
        </button>
      </div>

      {status && (
        <p className="text-sm text-zinc-400">{status}</p>
      )}
    </div>
  )
}
