import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeatured() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .limit(4)
      setFeaturedProducts(data || [])
      setLoading(false)
    }
    fetchFeatured()
  }, [])

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Essential Pieces for the Modern Wardrobe</h1>
          <p style={{ color: 'var(--secondary)', marginBottom: '2rem' }}>
            Curated collections designed for timeless style and ultimate comfort.
          </p>
          <Link href="/products" className="btn btn-black">
            Shop the Collection
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Featured Products</h2>
        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading...</p>
        ) : (
          <div className="product-grid">
            {featuredProducts.length === 0 ? (
              // Empty state placeholders
              [1, 2, 3, 4].map(i => (
                <div key={i} className="product-card">
                  <div className="product-image-wrapper"></div>
                  <div className="product-info">
                    <p className="product-name">Sample Item {i}</p>
                    <p className="product-price">$99.00</p>
                  </div>
                </div>
              ))
            ) : (
              featuredProducts.map(product => (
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
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link href="/products" className="btn btn-outline">View All Products</Link>
        </div>
      </section>
    </div>
  )
}
