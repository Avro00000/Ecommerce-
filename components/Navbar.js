import Link from 'next/link'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const { user, signOut } = useAuth()

  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <Link href="/" className="logo">
          VORA
        </Link>
        <div className="nav-links" style={{ alignItems: 'center' }}>
          <Link href="/products" className="nav-link">Catalog</Link>
          <Link href="/cart" className="nav-link">
            Cart ({cartCount})
          </Link>
          {user ? (
            <>
              <Link href="/account" className="nav-link">Account</Link>
              <Link href="/admin" className="nav-link">Admin</Link>
              <button onClick={signOut} className="nav-link" style={{ fontSize: '1rem' }}>Logout</button>
            </>
          ) : (
            <Link href="/login" className="nav-link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
