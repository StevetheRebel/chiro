import { Link, Route, Routes } from 'react-router'

function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-market-paper p-6 text-center text-ink">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <img src="/chiro-mark.svg" alt="" width="72" height="72" />
              <h1 className="mt-3 text-5xl font-bold tracking-tight text-forest">
                Chiro
              </h1>
              <p className="mt-3 text-lg">Find products from nearby shops.</p>
            </>
          }
        />
        <Route
          path="*"
          element={
            <>
              <h1 className="text-4xl font-bold tracking-tight text-forest">
                Page not found
              </h1>
              <Link
                to="/"
                className="mt-4 font-semibold text-forest underline underline-offset-4"
              >
                Back to Chiro
              </Link>
            </>
          }
        />
      </Routes>
    </main>
  )
}

export default App
