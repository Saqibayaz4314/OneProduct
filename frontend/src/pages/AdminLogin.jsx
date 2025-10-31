import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import './Auth.css'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAdmin()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await login(email, password)
      if (res.success) {
        navigate('/admin/create')
      } else {
        alert(res.message)
      }
    } catch (err) {
      alert(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>🔐 Admin Login</h2>
        <p className="auth-subtitle">Login to access admin panel</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Admin Email</label>
            <input 
              id="email"
              type="email"
              placeholder="Enter admin email"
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
              placeholder="Enter admin password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? '⏳ Logging in...' : '✅ Admin Login'}
          </button>
        </form>
        
        {process.env.NODE_ENV === 'development' && (
          <div className="auth-footer">
            First time? <Link to="/admin/register">Create admin account</Link>
          </div>
        )}
      </div>
    </div>
  )
}
