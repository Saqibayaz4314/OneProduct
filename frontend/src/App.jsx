import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Shop from './pages/Shop'
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import AdminCreate from './pages/AdminCreate'
import AdminLogin from './pages/AdminLogin'
import AdminRegister from './pages/AdminRegister'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/admin/create" element={<AdminCreate />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
