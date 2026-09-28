import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Menu', to: '/menu' },
  { label: 'Our story', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#3e2723] text-[#fff8e7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 sm:items-start md:px-8">
        <div>
          <Link
            to="/"
            className="inline-block rounded-sm font-serif text-2xl font-semibold tracking-wide hover:text-[#f3d7a6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d7a6]"
          >
            Café Lumière
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            A little coffee, a lot of warmth. Your neighborhood spot for slow mornings and good company.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="sm:justify-self-end sm:text-right">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-[#f3d7a6]">Explore</h2>
          <ul className="mt-4 flex flex-col items-start gap-4 text-sm sm:flex-row sm:flex-wrap sm:justify-end sm:gap-8">
            {footerLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="rounded-sm text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d7a6]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-white/60 md:px-8">
          © {new Date().getFullYear()} Café Lumière. Made with care.
        </p>
      </div>
    </footer>
  )
}
