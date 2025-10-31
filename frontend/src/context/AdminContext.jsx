import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AdminContext = createContext(null)

export function useAdmin() {
  return useContext(AdminContext)
}

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('admin')) || null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (admin) {
      localStorage.setItem('admin', JSON.stringify(admin))
    } else {
      localStorage.removeItem('admin')
    }
  }, [admin])

  const login = async (email, password) => {
    const res = await api.post('/owners/login', { email, password })
    if (res.data && res.data.success) {
      localStorage.setItem('adminToken', res.data.token)
      setAdmin(res.data.admin)
    }
    return res.data
  }

  const logout = async () => {
    try {
      await api.get('/owners/logout')
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('adminToken')
    setAdmin(null)
  }

  const value = { admin, login, logout }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}
