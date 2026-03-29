import type { Metadata } from 'next'
import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import './globals.css'

export const metadata: Metadata = {
  title: 'D&D Shopkeeper',
  description: 'Random merchant inventory generator for D&D 5e',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
          <header className="border-b border-zinc-800 bg-zinc-900">
            <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
              <h1 className="font-bold text-amber-400 tracking-wide">⚔️ D&D Shopkeeper</h1>
              <div className="text-sm">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm transition-colors">
                      Sign in
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton afterSignOutUrl="/" />
                </SignedIn>
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-4xl px-4 py-8">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}
