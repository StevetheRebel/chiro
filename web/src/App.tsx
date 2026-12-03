import { Link, Route, Routes } from 'react-router'
import { BrowseLayout } from '@/layouts/BrowseLayout'
import { ShopperFlowLayout } from '@/layouts/ShopperFlowLayout'
import { HomePage } from '@/pages/shopper/HomePage'
import { PendingShopperPage } from '@/pages/shopper/PendingShopperPage'

const pendingRoutes = [
  { path: '/help', title: 'Help & support' },
  { path: '/account/orders', title: 'My orders' },
  { path: '/sign-in', title: 'Sign in' },
  { path: '/cart', title: 'Cart' },
]

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<BrowseLayout />}>
        <Route path="/products" element={<PendingShopperPage title="Shop products" />} />
        <Route path="/products/:productId" element={<PendingShopperPage title="Product details" />} />
        <Route path="/services" element={<PendingShopperPage title="Find services" />} />
        <Route path="/errands" element={<PendingShopperPage title="Hire a tasker" />} />
      </Route>
      <Route element={<ShopperFlowLayout section="Sell on Chiro" />}>
        <Route path="/sell" element={<PendingShopperPage title="Sell on Chiro" />} />
      </Route>
      <Route element={<ShopperFlowLayout />}>
        {pendingRoutes.map(({ path, title }) => (
          <Route key={path} path={path} element={<PendingShopperPage title={title} />} />
        ))}
      </Route>
      <Route
        path="*"
        element={
          <main className="flex min-h-dvh flex-col items-center justify-center p-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
            <Link to="/" className="mt-4 font-semibold underline underline-offset-4">
              Back to Chiro
            </Link>
          </main>
        }
      />
    </Routes>
  )
}

export default App
