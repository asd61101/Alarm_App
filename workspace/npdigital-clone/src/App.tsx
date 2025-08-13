import { Link, Outlet } from 'react-router-dom'

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-semibold text-xl">NP Digital</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/about" className="hover:text-gray-900 text-gray-600">About</Link>
          <Link to="/solutions" className="hover:text-gray-900 text-gray-600">Solutions</Link>
          <Link to="/work" className="hover:text-gray-900 text-gray-600">Work</Link>
          <Link to="/recognition" className="hover:text-gray-900 text-gray-600">Recognition</Link>
          <Link to="/news" className="hover:text-gray-900 text-gray-600">News & Insights</Link>
          <Link to="/careers" className="hover:text-gray-900 text-gray-600">Careers</Link>
          <Link to="/ai-tech" className="hover:text-gray-900 text-gray-600">AI & Technology</Link>
          <Link to="/contact" className="ml-2 inline-flex items-center rounded-md bg-black px-3 py-2 text-white hover:bg-gray-800">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t mt-24">
      <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-gray-500">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="font-semibold text-gray-900">NP Digital</div>
            <p className="mt-3">Global performance marketing agency.</p>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Company</div>
            <ul className="mt-3 space-y-2">
              <li><Link to="/about" className="hover:text-gray-900">About</Link></li>
              <li><Link to="/careers" className="hover:text-gray-900">Careers</Link></li>
              <li><Link to="/news" className="hover:text-gray-900">News & Insights</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Solutions</div>
            <ul className="mt-3 space-y-2">
              <li><Link to="/solutions/data-analytics" className="hover:text-gray-900">Data & Analytics</Link></li>
              <li><Link to="/solutions/earned-media" className="hover:text-gray-900">Earned Media</Link></li>
              <li><Link to="/solutions/paid-media" className="hover:text-gray-900">Paid Media</Link></li>
              <li><Link to="/solutions/creative" className="hover:text-gray-900">Creative</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Regions</div>
            <ul className="mt-3 space-y-2">
              <li><Link to="/au" className="hover:text-gray-900">Australia</Link></li>
              <li><Link to="/uk" className="hover:text-gray-900">United Kingdom</Link></li>
              <li><Link to="/latam" className="hover:text-gray-900">LATAM</Link></li>
              <li><Link to="/jp" className="hover:text-gray-900">Japan</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10">© {new Date().getFullYear()} NP Digital Clone. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default function AppLayout() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
