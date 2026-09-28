import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Coffee, Menu as MenuIcon, X } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['Menu', '/menu'],
  ['Our Story', '/about'],
  ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#6b4423]/10 bg-[#fff8e7]/95 backdrop-blur">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-[#3e2723]">
          <Coffee className="text-[#6b4423]" aria-hidden="true" />
          Café Lumière
        </Link>
        <button
          type="button"
          className="rounded p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4423] md:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? <X aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
        </button>
        <div
          id="primary-navigation"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-5 bg-[#fff8e7] px-6 py-5 shadow-md md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `font-medium hover:text-[#6b4423] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b4423] ${isActive ? 'text-[#6b4423]' : 'text-[#634f44]'}`}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
