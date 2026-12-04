import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router";
import { BrowseLayout } from "@/layouts/BrowseLayout";
import { ShopperFlowLayout } from "@/layouts/ShopperFlowLayout";
import { HomePage } from "@/pages/shopper/HomePage";
import { PendingShopperPage } from "@/pages/shopper/PendingShopperPage";
import { ProductsPage } from "@/pages/shopper/ProductsPage";
import { CartToast } from "@/pages/shopper/CartToast";
import { RecentFinds } from "@/pages/shopper/RecentFinds";
import { AdminPortal } from "@/pages/admin/AdminPortal";
import { VendorPortal } from "@/pages/vendor/VendorPortal";
import { TaskerPortal } from "@/pages/tasker/TaskerPortal";

const ProductDetailsPage = lazy(
  () => import("@/pages/shopper/ProductDetailsPage"),
);

const AccountPage = lazy(() => import("@/pages/shopper/AccountPage"));
const WishlistPage = lazy(() => import("@/pages/shopper/WishlistPage"));

const AuthPage = lazy(() => import("@/pages/auth/AuthPage"));

const CheckoutPage = lazy(() => import("@/pages/shopper/CheckoutPage"));

const CartPage = lazy(() => import("@/pages/shopper/CartPage"));

const pendingRoutes = [{ path: "/help", title: "Help & support" }];

function App() {
  return (
    <>
      <CartToast />
      <Routes>
        <Route path="/admin" element={<AdminPortal />} />
        <Route path="/vendor" element={<VendorPortal />} />
        <Route path="/vendor/products" element={<VendorPortal />} />
        <Route path="/vendor/insights" element={<VendorPortal />} />
        <Route path="/tasker" element={<TaskerPortal />} />
        <Route path="/tasker/tasks" element={<TaskerPortal />} />
        <Route path="/tasker/history" element={<TaskerPortal />} />
        <Route path="/rider" element={<TaskerPortal />} />
        <Route path="/rider/tasks" element={<TaskerPortal />} />
        <Route path="/rider/history" element={<TaskerPortal />} />
        <Route path="/" element={<HomePage />} />
        <Route
          path="/sign-in"
          element={
            <Suspense fallback={<p role="status">Loading sign in…</p>}>
              <AuthPage key="login" mode="login" />
            </Suspense>
          }
        />
        <Route
          path="/sign-up"
          element={
            <Suspense fallback={<p role="status">Loading account setup…</p>}>
              <AuthPage key="register" mode="register" />
            </Suspense>
          }
        />
        <Route element={<BrowseLayout />}>
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/products/:productId"
            element={
              <Suspense
                fallback={
                  <p role="status" className="text-sm text-muted-foreground">
                    Loading product…
                  </p>
                }
              >
                <ProductDetailsPage />
              </Suspense>
            }
          />
          <Route path="/recent" element={<RecentFinds placement="page" />} />
          <Route
            path="/services"
            element={<PendingShopperPage title="Find services" />}
          />
          <Route
            path="/errands"
            element={<PendingShopperPage title="Hire a tasker" />}
          />
        </Route>
        <Route element={<ShopperFlowLayout section="Sell on Chiro" />}>
          <Route
            path="/sell"
            element={<PendingShopperPage title="Sell on Chiro" />}
          />
        </Route>
        <Route element={<ShopperFlowLayout />}>
          <Route
            path="/wishlist"
            element={
              <Suspense fallback={<p role="status">Loading wishlist…</p>}>
                <WishlistPage standalone />
              </Suspense>
            }
          />
          <Route
            path="/account/*"
            element={
              <Suspense fallback={<p role="status">Loading account…</p>}>
                <AccountPage />
              </Suspense>
            }
          />
          <Route
            path="/checkout"
            element={
              <Suspense fallback={<p role="status">Loading checkout…</p>}>
                <CheckoutPage />
              </Suspense>
            }
          />

          <Route
            path="/cart"
            element={
              <Suspense
                fallback={
                  <p role="status" className="text-sm text-muted-foreground">
                    Loading cart…
                  </p>
                }
              >
                <CartPage />
              </Suspense>
            }
          />
          {pendingRoutes.map(({ path, title }) => (
            <Route
              key={path}
              path={path}
              element={<PendingShopperPage title={title} />}
            />
          ))}
        </Route>
        <Route
          path="*"
          element={
            <main className="flex min-h-dvh flex-col items-center justify-center p-6 text-center">
              <h1 className="text-4xl font-bold tracking-tight">
                Page not found
              </h1>
              <Link
                to="/"
                className="mt-4 font-semibold underline underline-offset-4"
              >
                Back to Chiro
              </Link>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
