import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold tracking-widest">
          FutKits
        </Link>

        <div className="flex items-center gap-6 text-sm uppercase tracking-wide">
          <Link href="/">Inicio</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/carrito">
            <ShoppingCart />
          </Link>
        </div>
      </div>
    </nav>
  )
}