import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }, [user])

  const login = async (email, password) => {
    const res = await api.post('/users/login', { email, password })
    if (res.data && res.data.success) {
      localStorage.setItem('token', res.data.token)
      setUser(res.data.user)
    }
    return res.data
  }

  const register = async (fullname, email, password) => {
    const res = await api.post('/users/register', { fullname, email, password })
    if (res.data && res.data.success) {
      localStorage.setItem('token', res.data.token)
      setUser(res.data.user)
    }
    return res.data
  }

  const logout = async () => {
    try {
      await api.get('/users/logout')
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('token')
    setUser(null)
  }

  const value = { user, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
