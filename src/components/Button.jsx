import { Link } from 'react-router-dom'
export default function Button({ children, to = '/menu', className = '' }) { return <Link to={to} className={`inline-flex items-center justify-center rounded-full bg-[#6B4423] px-6 py-3 font-semibold text-white transition hover:bg-[#4b2e18] ${className}`}>{children}</Link> }
