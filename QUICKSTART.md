# Quick Start Guide

## 🚀 Start the Application (Both Servers)

```powershell
npm run dev
```

This will start:
- Backend API on http://localhost:3000
- Frontend on http://localhost:5173 or http://localhost:5174

## 🔧 Individual Server Commands

### Start Backend Only
```powershell
cd backend
npm start
```

### Start Frontend Only
```powershell
cd frontend
npm run dev
```

## 📝 First Time Setup

1. **Install all dependencies:**
```powershell
npm run install:all
```

2. **Create `.env` file in backend folder:**
```env
MONGODB_URI=mongodb://localhost:27017/oneproduct
JWT_KEY=your_secret_key_here
NODE_ENV=development
PORT=3000
```

3. **Make sure MongoDB is running**

4. **Start the application:**
```powershell
npm run dev
```

## 🧪 Test the Application

1. **Open browser:** http://localhost:5174

2. **Register a user:**
   - Click "Register"
   - Fill in: Full Name, Email, Password
   - Submit

3. **Browse Shop:**
   - View products on the shop page
   - Click "Add to cart" on products

4. **View Cart:**
   - Click "Cart" in navbar
   - See your cart items
   - Remove items if needed

5. **Create Products (Admin):**
   - Click "Admin" in navbar
   - Fill in product details
   - Upload an image
   - Click "Create"

## 📡 API Testing with cURL or Postman

### Register User
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"fullname":"Test User","email":"test@test.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### Get Products
```bash
curl http://localhost:3000/api/products
```

## 🎯 Current Status

✅ Backend REST API - Running on port 3000
✅ Frontend React App - Running on port 5174
✅ CORS Configuration - Enabled
✅ Authentication - JWT working
✅ User Registration/Login - Working
✅ Product Listing - Working
✅ Shopping Cart - Working
✅ Admin Product Creation - Working

## 🐛 Troubleshooting

### Port already in use
If you see "Port 5173 is in use", the frontend will automatically use port 5174. Update the URL in your browser.

### CORS errors
Make sure both servers are running and the backend CORS configuration includes your frontend port.

### MongoDB connection errors
- Ensure MongoDB is running locally or update `MONGODB_URI` in `.env`
- Check MongoDB connection string format

### Cannot find module errors
Run `npm run install:all` to install all dependencies

## 📱 Access Points

- **Frontend:** http://localhost:5174
- **Backend API:** http://localhost:3000
- **Shop Page:** http://localhost:5174/shop
- **Login:** http://localhost:5174/login
- **Register:** http://localhost:5174/register
- **Cart:** http://localhost:5174/cart
- **Admin:** http://localhost:5174/admin/create
