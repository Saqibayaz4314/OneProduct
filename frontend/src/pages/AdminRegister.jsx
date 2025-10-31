import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import './Auth.css'

export default function AdminRegister() {
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/owners/create', { fullname, email, password })
      if (res.data.success) {
        alert('✅ Admin account created! Please login.')
        navigate('/admin/login')
      } else {
        alert(res.data.message)
      }
    } catch (err) {
      alert(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  if (process.env.NODE_ENV !== 'development') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>⚠️ Access Denied</h2>
          <p>Admin registration is only available in development mode.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>👨‍💼 Create Admin Account</h2>
        <p className="auth-subtitle">Register the first admin account (Development Only)</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="fullname">Full Name</label>
            <input 
              id="fullname"
              type="text"
              placeholder="Enter full name"
              value={fullname} 
              onChange={(e) => setFullname(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              id="email"
              type="email"
              placeholder="Enter email"
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              id="password"
              type="password"
              placeholder="Create a strong password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />
          </div>
          
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? '⏳ Creating Account...' : '✅ Create Admin'}
          </button>
        </form>
        
        <div className="auth-footer">
          <strong>Note:</strong> Only one admin account can be created.
        </div>
      </div>
    </div>
  )
}
