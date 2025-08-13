import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './App'
import './index.css'

const Home: React.FC = () => (
  <section className="bg-black text-white">
    <div className="mx-auto max-w-7xl px-4 py-24">
      <h1 className="text-4xl md:text-6xl font-semibold">Performance Marketing that Delivers Growth</h1>
      <p className="mt-6 text-lg text-gray-300 max-w-2xl">A fast, global, NP Digital-inspired clone scaffold. Replace this with the actual hero content.</p>
      <div className="mt-8 flex gap-4">
        <a href="#" className="inline-flex items-center rounded-md bg-white px-4 py-2 text-black hover:bg-gray-100">Contact Us</a>
        <a href="#" className="inline-flex items-center rounded-md ring-1 ring-white/30 px-4 py-2 hover:bg-white/10">Our Solutions</a>
      </div>
    </div>
  </section>
)

const Page: React.FC<{ title: string }> = ({ title }) => (
  <div className="mx-auto max-w-7xl px-4 py-16">
    <h2 className="text-3xl font-semibold">{title}</h2>
    <p className="mt-4 text-gray-600">Placeholder page. Content to be implemented.</p>
  </div>
)

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <Page title="About" /> },
      { path: 'solutions', element: <Page title="Solutions" /> },
      { path: 'solutions/data-analytics', element: <Page title="Data & Analytics" /> },
      { path: 'solutions/earned-media', element: <Page title="Earned Media" /> },
      { path: 'solutions/paid-media', element: <Page title="Paid Media" /> },
      { path: 'solutions/creative', element: <Page title="Creative" /> },
      { path: 'work', element: <Page title="Work" /> },
      { path: 'recognition', element: <Page title="Recognition" /> },
      { path: 'news', element: <Page title="News & Insights" /> },
      { path: 'careers', element: <Page title="Careers" /> },
      { path: 'ai-tech', element: <Page title="AI & Technology" /> },
      { path: 'contact', element: <Page title="Contact" /> },
      { path: 'au', element: <Page title="Australia" /> },
      { path: 'uk', element: <Page title="United Kingdom" /> },
      { path: 'latam', element: <Page title="LATAM" /> },
      { path: 'jp', element: <Page title="Japan" /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
