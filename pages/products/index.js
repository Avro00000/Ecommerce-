import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
        
        if (error) throw error
        setProducts(data || [])
      } catch (error) {
        console.error('Error fetching products:', error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="section-title">All Products</h1>
        <p style={{ color: 'var(--secondary)' }}>{products.length} items</p>
      </header>
      
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.length === 0 ? (
            // Fallback for empty DB
            [1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="product-card">
                <div className="product-image-wrapper"></div>
                <div className="product-info">
                  <p className="product-name">Collection Item {i}</p>
                  <p className="product-price">$120.00</p>
                </div>
              </div>
            ))
          ) : (
            products.map(product => (
              <Link href={`/products/${product.id}`} key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img 
                    src={product.image_url || 'https://via.placeholder.com/600x800'} 
                    alt={product.name} 
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <p className="product-name">{product.name}</p>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  )
}
