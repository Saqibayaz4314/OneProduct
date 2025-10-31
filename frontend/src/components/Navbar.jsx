import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAdmin } from '../context/AdminContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth() || {}
  const { admin, logout: adminLogout } = useAdmin() || {}
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleAdminLogout = async () => {
    await adminLogout()
    navigate('/admin/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🛍️ OneProduct
        </Link>
        
        <div className="navbar-links">
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/cart" className="nav-link">Cart</Link>
          
          {user ? (
            <>
              <span className="nav-user">👋 {user.fullname}</span>
              <button onClick={handleLogout} className="nav-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
          
          {admin ? (
            <>
              <Link to="/admin/create" className="nav-link admin-link">Admin Panel</Link>
              <button onClick={handleAdminLogout} className="nav-button admin-button">
                Admin Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="nav-link admin-link">Admin</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
