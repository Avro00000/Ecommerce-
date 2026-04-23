import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useCart } from '../../context/CartContext'

export default function ProductDetails() {
  const router = useRouter()
  const { id } = router.query
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    if (!id) return

    async function fetchProduct() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single()
        
        if (error) throw error
        setProduct(data)
      } catch (error) {
        console.error('Error fetching product:', error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading product...</div>
  if (!product) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Product not found.</div>

  return (
    <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '4rem' }}>
      <div className="product-image-wrapper" style={{ background: 'var(--muted)', width: '100%' }}>
        <img 
          src={product.image_url || 'https://via.placeholder.com/1200x1600'} 
          alt={product.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>
      <div style={{ paddingTop: '2rem' }}>
        <nav style={{ marginBottom: '2rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--secondary)' }}>
          Home / Catalog / {product.name}
        </nav>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '400' }}>{product.name}</h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
          ${product.price.toFixed(2)}
        </p>
        <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '2rem 0', marginBottom: '2rem' }}>
          <p style={{ color: 'var(--secondary)', lineHeight: '1.8' }}>
            {product.description || 'Our signature piece designed for everyday versatility.'}
          </p>
        </div>
        <button 
          className="btn btn-black" 
          style={{ width: '100%', padding: '1.25rem' }}
          onClick={() => {
            addToCart(product)
            router.push('/cart')
          }}
        >
          Add to Cart
        </button>
        <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--secondary)', textAlign: 'center' }}>
          Free shipping on all domestic orders.
        </p>
      </div>
    </div>
  )
}
