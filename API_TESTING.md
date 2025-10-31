# API Testing Guide

Quick reference for testing the OneProduct API endpoints.

## Base URL
```
http://localhost:3000/api
```

## 📋 Authentication Endpoints

### 1. Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "fullname": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "fullname": "John Doe"
  }
}
```

### 2. Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "fullname": "John Doe"
  }
}
```

### 3. Logout User
```http
GET /api/users/logout
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## 📦 Product Endpoints

### 1. Get All Products
```http
GET /api/products
```

**Response:**
```json
{
  "success": true,
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Product 1",
      "price": 999,
      "discount": 10,
      "bgcolor": "#ffffff",
      "panelcolor": "#000000",
      "textcolor": "#333333",
      "image": {
        "type": "Buffer",
        "data": [...]
      }
    }
  ]
}
```

### 2. Get Single Product
```http
GET /api/products/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Product 1",
    "price": 999,
    "discount": 10,
    "bgcolor": "#ffffff",
    "panelcolor": "#000000",
    "textcolor": "#333333"
  }
}
```

### 3. Create Product (Admin) 🔒
```http
POST /api/products/create
Content-Type: multipart/form-data
Authorization: Bearer {token}

name: Product Name
price: 999
discount: 10
bgcolor: #ffffff
panelcolor: #000000
textcolor: #333333
image: [file]
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Product Name",
    "price": 999
  }
}
```

## 🛒 Shopping Endpoints

### 1. Get Shop Products 🔒
```http
GET /api/shop
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "products": [...]
}
```

### 2. Get Cart 🔒
```http
GET /api/cart
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "fullname": "John Doe",
    "email": "john@example.com",
    "cart": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Product 1",
        "price": 999
      }
    ]
  }
}
```

### 3. Add to Cart 🔒
```http
POST /api/addtocart/507f1f77bcf86cd799439011
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Added to cart"
}
```

### 4. Remove from Cart 🔒
```http
DELETE /api/removefromcart/507f1f77bcf86cd799439011
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Removed from cart"
}
```

## 👨‍💼 Admin/Owner Endpoints

### 1. Create Owner (Development Only)
```http
POST /api/owners/create
Content-Type: application/json

{
  "fullname": "Admin User",
  "email": "admin@example.com",
  "password": "adminpass123"
}
```

**Note:** Only works when `NODE_ENV=development` and no owners exist.

### 2. Admin Panel Access
```http
GET /api/owners/admin
```

## 🔑 Authentication Header Format

For protected endpoints (marked with 🔒), include the JWT token:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"fullname":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Products
```bash
curl http://localhost:3000/api/products
```

### Get Cart (with token)
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Add to Cart
```bash
curl -X POST http://localhost:3000/api/addtocart/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🧪 Testing with Postman

1. **Create a Collection**: "OneProduct API"

2. **Set Environment Variables**:
   - `base_url`: http://localhost:3000/api
   - `token`: (will be set after login)

3. **Set Authorization**:
   - Type: Bearer Token
   - Token: `{{token}}`

4. **Test Flow**:
   1. Register/Login → Save token
   2. Get Products
   3. Add to Cart
   4. View Cart
   5. Remove from Cart

## ⚠️ Error Responses

### Authentication Error
```json
{
  "success": false,
  "message": "You need to login first"
}
```

### Validation Error
```json
{
  "success": false,
  "message": "Please upload an image"
}
```

### Not Found Error
```json
{
  "success": false,
  "message": "Product not found"
}
```

### Server Error
```json
{
  "success": false,
  "message": "Server error"
}
```

## 📝 Notes

- All responses are in JSON format
- Protected routes require valid JWT token
- Tokens are sent in both cookies and Authorization header
- Image data is returned as Buffer (array of bytes)
- Timestamps are in ISO format

## 🔗 Quick Links

- Frontend: http://localhost:5174
- Backend: http://localhost:3000
- API Base: http://localhost:3000/api
