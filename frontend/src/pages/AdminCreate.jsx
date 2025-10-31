import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import api from '../services/api'
import './AdminCreate.css'

export default function AdminCreate() {
  const { admin } = useAdmin()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [discount, setDiscount] = useState('0')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!admin) {
      alert('⚠️ Please login as admin to access this page')
      navigate('/admin/login')
    }
  }, [admin, navigate])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    setImage(file)
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', name)
    fd.append('price', price)
    fd.append('discount', discount)
    if (image) fd.append('image', image)

    setLoading(true)
    try {
      const res = await api.post('/products/create', fd, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
      })
      if (res.data.success) {
        alert('✅ Product created successfully!')
        setName('')
        setPrice('')
        setDiscount('0')
        setImage(null)
        setPreview(null)
        e.target.reset()
      } else {
        alert(res.data.message)
      }
    } catch (err) {
      alert(err?.response?.data?.message || 'Error creating product')
    } finally {
      setLoading(false)
    }
  }

  if (!admin) {
    return null
  }

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h1>🎨 Create New Product</h1>
        <p className="admin-subtitle">Add a new product to your store</p>
        
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Product Name *</label>
              <input 
                id="name"
                type="text"
                placeholder="Enter product name"
                value={name} 
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="price">Price (₹) *</label>
              <input 
                id="price"
                type="number"
                placeholder="Enter price"
                value={price} 
                onChange={(e) => setPrice(e.target.value)}
                required
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="discount">Discount (%)</label>
            <input 
              id="discount"
              type="number"
              placeholder="Enter discount percentage"
              value={discount} 
              onChange={(e) => setDiscount(e.target.value)}
              min="0"
              max="100"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="image">Product Image *</label>
            <input 
              id="image"
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              required
            />
            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Preview" />
              </div>
            )}
          </div>
          
          <button type="submit" className="admin-button" disabled={loading}>
            {loading ? '⏳ Creating Product...' : '✅ Create Product'}
          </button>
        </form>
      </div>
    </div>
  )
}
