import { ShopperNavigation } from '@/components/shared/ShopperNavigation'
import { Link } from 'react-router'

export function HomePage() {
  return (
    <>
      <ShopperNavigation />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="font-heading text-4xl font-bold">Your neighbourhood market</h1>
        <section className="mt-8 rounded-lg border bg-card p-4 md:hidden">
          <h2 className="font-heading text-lg font-semibold">Run a local business?</h2>
          <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4" to="/sell">
            Sell on Chiro
          </Link>
        </section>
      </main>
    </>
  )
}
