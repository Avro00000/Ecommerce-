import AdminLayout from '../../components/AdminLayout'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    revenue: 0
  })

  useEffect(() => {
    async function fetchStats() {
      // 1. Total Products
      const { count: pCount } = await supabase.from('products').select('*', { count: 'exact', head: true })
      
      // 2. Total Orders & Revenue
      const { data: orders } = await supabase.from('orders').select('total_price')
      
      const totalRevenue = orders?.reduce((acc, order) => acc + Number(order.total_price), 0) || 0
      
      setStats({
        totalProducts: pCount || 0,
        totalOrders: orders?.length || 0,
        revenue: totalRevenue
      })
    }
    fetchStats()
  }, [])

  return (
    <AdminLayout>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <p style={{ color: '#64748b', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Total Products</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalProducts}</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <p style={{ color: '#64748b', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Total Orders</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalOrders}</p>
        </div>
        <div style={{ background: 'white', padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <p style={{ color: '#64748b', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Total Revenue</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>${stats.revenue.toFixed(2)}</p>
        </div>
      </div>

      <div style={{ marginTop: '4rem', padding: '4rem', background: '#fff', border: '1px dashed #cbd5e1', borderRadius: '12px', textAlign: 'center' }}>
        <h2 style={{ color: '#64748b' }}>Recent Activity Placeholder</h2>
        <p style={{ color: '#94a3b8' }}>Analytics charts and recent orders will appear here.</p>
      </div>
    </AdminLayout>
  )
}
