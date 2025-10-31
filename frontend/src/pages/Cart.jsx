import { useEffect, useState } from 'react'
import api from '../services/api'
import './Cart.css'

export default function Cart() {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get('/cart')
      .then((res) => setCart(res.data.user))
      .catch((err) => {
        console.error(err)
        alert(err?.response?.data?.message || 'Please login to view cart')
      })
      .finally(() => setLoading(false))
  }, [])

  const handleRemove = async (id) => {
    try {
      await api.delete(`/removefromcart/${id}`)
      setCart((c) => ({ ...c, cart: c.cart.filter((i) => i._id !== id) }))
    } catch (err) {
      alert(err?.response?.data?.message || 'Error')
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading cart...</p>
      </div>
    )
  }

  if (!cart) {
    return (
      <div className="empty-cart">
        <h2>🔒 Please Login</h2>
        <p>You need to login to view your cart</p>
      </div>
    )
  }

  const total = cart.cart.reduce((sum, p) => sum + (p.price || 0), 0)

  return (
    <div className="cart-container">
      <h1>🛒 {cart.fullname}'s Shopping Cart</h1>
      
      {cart.cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Start shopping to add items to your cart!</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.cart.map((p) => (
              <div key={p._id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{p.name}</h3>
                  <p className="cart-item-price">Rs {p.price}</p>
                </div>
                <button 
                  className="remove-btn" 
                  onClick={() => handleRemove(p._id)}
                >
                  🗑️ Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Items:</span>
              <strong>{cart.cart.length}</strong>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <strong>Rs {total.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn">
              💳 Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
