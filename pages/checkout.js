import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=checkout')
    }
  }, [user, authLoading])
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zip: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (cart.length === 0) return

    setLoading(true)
    try {
      // 1. Create Order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([{
          user_id: user.id,
          total_price: cartTotal,
          status: 'pending',
          shipping_address: formData
        }])
        .select()
        .single()

      if (orderError) throw orderError

      // 2. Create Order Items
      const orderItems = cart.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      // Success
      clearCart()
      alert('Order placed successfully!')
      router.push('/')
    } catch (error) {
      console.error('Error creating order:', error.message)
      alert('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ paddingTop: '4rem', maxWidth: '1000px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>Contact Information</h1>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '2rem' }}>
              <input 
                type="email" 
                placeholder="Email" 
                required
                className="btn" 
                style={{ width: '100%', textAlign: 'left', textTransform: 'none', fontWeight: '400' }}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <h1 style={{ fontSize: '1.5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>Shipping Address</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="btn" 
                style={{ width: '100%', textAlign: 'left', textTransform: 'none', fontWeight: '400' }}
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Address" 
                required
                className="btn" 
                style={{ width: '100%', textAlign: 'left', textTransform: 'none', fontWeight: '400' }}
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input 
                  type="text" 
                  placeholder="City" 
                  required
                  className="btn" 
                  style={{ width: '100%', textAlign: 'left', textTransform: 'none', fontWeight: '400' }}
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Postal Code" 
                  required
                  className="btn" 
                  style={{ width: '100%', textAlign: 'left', textTransform: 'none', fontWeight: '400' }}
                  value={formData.zip}
                  onChange={(e) => setFormData({...formData, zip: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-black" 
              style={{ width: '100%', marginTop: '3rem', padding: '1.5rem' }}
              disabled={loading || cart.length === 0}
            >
              {loading ? 'Processing...' : 'Complete Purchase'}
            </button>
          </form>
        </div>

        <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '4rem' }}>
          <h2 style={{ fontSize: '1rem', marginBottom: '2rem', textTransform: 'uppercase' }}>Your Order</h2>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.875rem' }}>
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: '600' }}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
