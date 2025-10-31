import React from 'react'
import './ProductCard.css'

function getImageSrc(image) {
  if (!image) return null
  if (typeof image === 'string') return image
  // Handle Mongoose Buffer-like object: { data: [..] }
  const data = image?.data || image
  if (!data) return null
  try {
    const bytes = new Uint8Array(data)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
    return 'data:image/png;base64,' + btoa(binary)
  } catch {
    return null
  }
}

export default function ProductCard({ product, onAdd }) {
  const price = product.price || 0
  const discount = product.discount || 0
  const finalPrice = discount > 0 ? price - (price * discount) / 100 : price
  const src = getImageSrc(product.image)
  
  return (
    <div className="product-card">
      <div className="product-image-container">
        {src ? (
          <img 
            alt={product.name} 
            src={src} 
            className="product-image"
          />
        ) : (
          <div className="product-no-image">
            📦 <br />No Image
          </div>
        )}
        {discount > 0 && (
          <div className="discount-badge">{discount}% OFF</div>
        )}
      </div>
      
      <div className="product-details">
        <h3 className="product-name">{product.name || 'Unnamed Product'}</h3>
        
        <div className="product-pricing">
          {discount > 0 ? (
            <>
              <span className="product-price">Rs {finalPrice.toFixed(2)}</span>
              <span className="product-original-price">Rs {price}</span>
            </>
          ) : (
            <span className="product-price">Rs {price}</span>
          )}
        </div>
        
        <button 
          className="add-to-cart-btn" 
          onClick={() => onAdd && onAdd(product._id)}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  )
}
