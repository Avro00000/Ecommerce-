import AdminLayout from '../../components/AdminLayout'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({ name: '', price: '', stock: '', description: '', image_url: '' })

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
  }

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setLoading(true)
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, file)

    if (uploadError) {
      alert('Error uploading image: ' + uploadError.message)
    } else {
      const { data } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath)
      
      setFormData({ ...formData, image_url: data.publicUrl })
    }
    setLoading(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    }

    if (editingProduct) {
      const { error } = await supabase.from('products').update(payload).eq('id', editingProduct.id)
      if (!error) {
        setEditingProduct(null)
        setFormData({ name: '', price: '', stock: '', description: '', image_url: '' })
        fetchProducts()
      }
    } else {
      const { error } = await supabase.from('products').insert([payload])
      if (!error) {
        setFormData({ name: '', price: '', stock: '', description: '', image_url: '' })
        fetchProducts()
      }
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      const { error } = await supabase.from('products').delete().eq('id', id)
      if (!error) fetchProducts()
    }
  }

  const startEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      description: product.description || '',
      image_url: product.image_url || ''
    })
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Products Management</h1>
        <button className="btn btn-black" onClick={() => {
          setEditingProduct(null)
          setFormData({ name: '', price: '', stock: '', description: '', image_url: '' })
        }}>
          New Product
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Table */}
        <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <tr style={{ textAlign: 'left' }}>
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Price</th>
                <th style={{ padding: '1rem' }}>Stock</th>
                <th style={{ padding: '1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '1rem' }}>{p.name}</td>
                  <td style={{ padding: '1rem' }}>${p.price.toFixed(2)}</td>
                  <td style={{ padding: '1rem' }}>{p.stock}</td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => startEdit(p)} style={{ color: '#0f172a', textDecoration: 'underline', fontSize: '0.875rem' }}>Edit</button>
                    <button onClick={() => handleDelete(p.id)} style={{ color: '#ef4444', textDecoration: 'underline', fontSize: '0.875rem' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>{editingProduct ? 'Edit' : 'Add'} Product</h2>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input placeholder="Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #cbd5e1' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <input type="number" step="0.01" placeholder="Price" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #cbd5e1' }} />
              <input type="number" placeholder="Stock" required value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #cbd5e1' }} />
            </div>
            <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #cbd5e1', minHeight: '100px' }} />
            <input placeholder="Image URL" value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #cbd5e1' }} />
            
            <div style={{ border: '1px dashed #cbd5e1', padding: '1rem', borderRadius: '4px', textAlign: 'center' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: '#64748b' }}>Upload Image</label>
              <input type="file" accept="image/*" onChange={handleUpload} style={{ fontSize: '0.75rem' }} />
              {formData.image_url && (
                <img src={formData.image_url} alt="Preview" style={{ width: '100px', marginTop: '1rem', borderRadius: '4px' }} />
              )}
            </div>

            <button className="btn btn-black" style={{ width: '100%' }} disabled={loading}>{loading ? 'Saving...' : 'Save Product'}</button>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
