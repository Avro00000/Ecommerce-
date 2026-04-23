import Link from 'next/link'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, cartTotal } = useCart()

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <h1 style={{ marginBottom: '3rem', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Your Cart</h1>
      
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <p style={{ color: 'var(--secondary)', marginBottom: '2rem' }}>Your cart is empty</p>
          <Link href="/products" className="btn btn-black">Continue Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem' }}>
          <div>
            <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 100px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--secondary)' }}>
              <span>Product</span>
              <span style={{ textAlign: 'right' }}>Total</span>
            </div>
            
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '100px 1fr 100px', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="product-image-wrapper" style={{ marginBottom: 0 }}>
                  <img src={item.image_url || 'https://via.placeholder.com/200x250'} alt={item.name} className="product-image" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '1rem' }}>${item.price.toFixed(2)}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.875rem' }}>Qty: {item.quantity}</span>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ fontSize: '0.75rem', textDecoration: 'underline', color: 'var(--secondary)' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontWeight: '500' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--muted)', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', textTransform: 'uppercase' }}>Order Summary</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Shipping</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Calculated at checkout</span>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '1.25rem' }}>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="btn btn-black" style={{ width: '100%', marginTop: '2rem' }}>
              Check Out
            </Link>
            <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--secondary)', textAlign: 'center' }}>
              Taxes and shipping calculated at checkout
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
