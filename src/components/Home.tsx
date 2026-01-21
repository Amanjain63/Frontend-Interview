import { Link, Outlet, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const Home = () => {
  const location = useLocation()
  const [searchId, setSearchId] = useState("")

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-100 to-slate-200">
      
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors"
        >
          MyBlog
        </Link>

        {location.pathname !== "/create-blog" && (
          <Button
            asChild
            className="
              rounded-xl
              bg-gradient-to-r from-blue-600 to-indigo-600
              hover:from-blue-700 hover:to-indigo-700
              text-white font-semibold
              px-4 py-2
              shadow-md hover:shadow-lg
              transition-all duration-300
            "
          >
            <Link to="/create-blog">Upload Blog</Link>
          </Button>
        )}
      </nav>

      {/* ===== HERO / SEARCH ===== */}
      <header className="text-center py-10 px-4 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Welcome to MyBlog
        </h1>
        <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto">
          Explore latest blogs or search by Blog ID
        </p>

        {/* SEARCH BAR */}
        <div className="mt-4 flex justify-center">
          <input
            type="text"
            placeholder="Enter Blog ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </header>

      {/* ===== PAGE CONTENT ===== */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Pass searchId to child routes */}
        <Outlet context={{ searchId }} />
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </footer>
    </div>
  )
}

export default Home
