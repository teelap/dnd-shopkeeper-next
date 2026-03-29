import { auth } from '@clerk/nextjs/server'
import { getItems } from '@/actions/items'
import { AppProvider } from '@/components/AppContext'
import ShopkeeperApp from '@/components/ShopkeeperApp'

export default async function HomePage() {
  const { userId } = await auth()

  // Fetch items server-side — no loading spinner, no client fetch
  let items = []
  try {
    items = await getItems()
  } catch {
    // DB not set up yet — app still renders, just with no items
  }

  return (
    <AppProvider initialItems={items}>
      <ShopkeeperApp isAdmin={!!userId} />
    </AppProvider>
  )
}
