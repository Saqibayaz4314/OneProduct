import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import ProductCard from '../components/ProductCard'
import { useAuth } from '../context/AuthContext'
import './Shop.css'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth() || {}
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    api
      .get('/products')
      .then((res) => {
        if (mounted) setProducts(res.data.products || [])
      })
      .catch(console.error)
      .finally(() => mounted && setLoading(false))
    return () => (mounted = false)
  }, [])

  const handleAdd = async (id) => {
    try {
      await api.post(`/addtocart/${id}`)
      alert('✅ Added to cart successfully!')
    } catch (err) {
      if (!user) {
        alert('Please login to add items to cart')
        navigate('/login')
      } else {
        alert(err?.response?.data?.message || 'Error adding to cart')
      }
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    )
  }

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h1>🛍️ Shop Our Products</h1>
        <p>Discover amazing products at great prices</p>
      </div>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <h3>No products available</h3>
          <p>Check back later for new products!</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} onAdd={handleAdd} />
          ))}
        </div>
      )}
    </div>
  )
}
