import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { useRouter } from 'next/router'

export default function Account() {
  const { user, profile, loading: authLoading } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
      return
    }

    if (user) {
      fetchUserOrders()
    }
  }, [user, authLoading])

  async function fetchUserOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(name))')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    
    if (!error) setOrders(data || [])
    setLoading(false)
  }

  if (authLoading || loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading your account...</div>

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <header style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Account</h1>
        <p style={{ color: 'var(--secondary)' }}>Welcome back, {profile?.full_name || user.email}</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '4rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Order History</h2>
          
          {orders.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 0' }}>
              <p style={{ color: 'var(--secondary)' }}>You haven't placed any orders yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {orders.map(order => (
                <div key={order.id} className="card" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Order Number</p>
                      <p style={{ fontWeight: '500' }}>#{order.id.slice(0, 8)}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase' }}>Status</p>
                      <p style={{ fontWeight: '600', color: order.status === 'delivered' ? '#166534' : '#854d0e' }}>
                        {order.status.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {order.order_items?.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                        <span>{item.products?.name} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>Total Paid</span>
                    <span>${order.total_price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Profile Details</h2>
          <div className="card">
            <p style={{ marginBottom: '1rem' }}><strong>Name:</strong> {profile?.full_name}</p>
            <p style={{ marginBottom: '1rem' }}><strong>Email:</strong> {user.email}</p>
            <p style={{ marginBottom: '2rem' }}><strong>Role:</strong> {profile?.role}</p>
            <button className="btn btn-outline" style={{ width: '100%', fontSize: '0.75rem' }}>Edit Details</button>
          </div>
        </div>
      </div>
    </div>
  )
}
