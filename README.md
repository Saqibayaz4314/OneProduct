# OneProduct - MERN Stack E-commerce Application

A complete MERN (MongoDB, Express, React, Node.js) stack e-commerce application with user authentication, product management, shopping cart, and admin panel.

## 📁 Project Structure

```
OneProduct/
├── backend/              # Express.js backend API
│   ├── app.js           # Main application entry
│   ├── config/          # Database & configuration files
│   ├── controllers/     # Request handlers
│   ├── middlewares/     # Authentication & validation
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   └── utils/           # Helper functions
│
├── frontend/            # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context (Auth)
│   │   ├── services/    # API service layer
│   │   └── App.jsx      # Main app component
│   └── package.json
│
└── package.json         # Root scripts for running both servers
```

## 🚀 Features

### User Features
- **Authentication**: User registration and login with JWT
- **Product Browsing**: View all available products in the shop
- **Shopping Cart**: Add products to cart, view cart, remove items
- **Responsive Design**: Works on desktop and mobile devices
- **Currency Display**: Prices shown in Indian Rupees (Rs)

### Admin Features
- **Secure Admin Login**: Separate admin authentication system
- **Admin Registration**: Create first admin account (development mode only)
- **Product Management**: Create new products with image upload
- **Image Upload**: Support for product images stored as Buffer in MongoDB
- **Protected Admin Routes**: Admin panel accessible only after login

### Technical Features
- **REST API**: Express.js backend with JSON responses
- **JWT Authentication**: Secure authentication with token-based auth (separate for users and admins)
- **CORS Enabled**: Frontend-backend communication from different origins
- **File Upload**: Multer for handling multipart/form-data
- **Protected Routes**: Middleware for authenticated endpoints
- **Modern UI**: Professional gradient-based design with animations

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd OneProduct
```

### 2. Install all dependencies
```bash
npm run install:all
```

Or install manually:
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Configuration

Create a `.env` file in the `backend` folder:

```env
MONGODB_URI=mongodb://localhost:27017/oneproduct
JWT_KEY=your_super_secret_jwt_key_here
NODE_ENV=development
PORT=3000
```

## 🏃 Running the Application

### Option 1: Run both servers concurrently (Recommended)
```bash
npm run dev
```

### Option 2: Run servers separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173 or http://localhost:5174
- **Backend API**: http://localhost:3000

## 📡 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/logout` - Logout user

### Admin Authentication
- `POST /api/owners/create` - Create first admin (development only)
- `POST /api/owners/login` - Admin login
- `GET /api/owners/logout` - Admin logout

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products/create` - Create product (requires admin auth, multipart/form-data)

### Shopping
- `GET /api/shop` - Get shop products (requires auth)
- `GET /api/cart` - Get user's cart (requires auth)
- `POST /api/addtocart/:productid` - Add product to cart (requires auth)
- `DELETE /api/removefromcart/:productid` - Remove from cart (requires auth)

### Admin
- `GET /api/owners/admin` - Admin panel access
- `POST /api/owners/create` - Create owner (development only)
- `POST /api/owners/login` - Admin login
- `GET /api/owners/logout` - Admin logout

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- **User Authentication**: Separate tokens for regular users
- **Admin Authentication**: Separate tokens for admin users
- Tokens are stored in both cookies and localStorage
- Protected routes require the `Authorization: Bearer <token>` header
- Tokens are automatically attached by the Axios interceptor

### Admin Setup (First Time)
1. Start the application in development mode (`NODE_ENV=development`)
2. Navigate to `/admin/register` to create the first admin account
3. Only ONE admin account can be created this way
4. After creation, login at `/admin/login` to access admin panel

## 🎨 Frontend Routes

- `/` - Home/Shop page (product listing)
- `/shop` - Shop page (product listing)
- `/login` - User login
- `/register` - User registration
- `/cart` - Shopping cart
- `/admin/login` - Admin login
- `/admin/register` - Admin registration (development only)
- `/admin/create` - Admin product creation (requires admin login)

## 🗄️ Database Models

### User
- fullname
- email
- password (hashed)
- cart (array of product references)
- orders
- contact
- picture

### Product
- image (Buffer)
- name
- price
- discount
- bgcolor
- panelcolor
- textcolor

### Owner
- fullname
- email
- password
- products (array of product references)

## 🧪 Testing the Application

1. **Register a new user**
   - Go to http://localhost:5174/register
   - Fill in the registration form
   - You'll be redirected to the shop

2. **Browse products**
   - Navigate to the Shop page
   - View all available products

3. **Add to cart**
   - Click "Add to cart" on any product
   - View your cart at /cart

4. **Create Admin Account (First Time)**
   - Go to http://localhost:5174/admin/register (development only)
   - Create the first admin account
   - Login at /admin/login

5. **Create Products (Admin)**
   - Login as admin at /admin/login
   - Go to /admin/create
   - Fill in product details and upload an image
   - Product will be added to the database

## 🔧 Development Scripts

### Root Level
- `npm run dev` - Run both frontend and backend
- `npm run dev:frontend` - Run only frontend
- `npm run dev:backend` - Run only backend
- `npm run install:all` - Install all dependencies

### Backend
- `npm start` - Start backend server
- `npm run dev` - Start with nodemon (auto-reload)

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📦 Technologies Used

### Backend
- Express.js - Web framework
- MongoDB & Mongoose - Database
- JWT - Authentication
- Bcrypt - Password hashing
- Multer - File upload
- CORS - Cross-origin requests
- Dotenv - Environment variables

### Frontend
- React 19 - UI library
- Vite - Build tool
- React Router DOM - Routing
- Axios - HTTP client

## 🚧 Future Enhancements

- [ ] Add Tailwind CSS for better styling
- [ ] Implement protected routes on frontend
- [ ] Add product search and filtering
- [ ] Implement order management
- [ ] Add payment integration
- [ ] User profile management
- [ ] Product reviews and ratings
- [ ] Admin dashboard with analytics
- [ ] Image optimization and CDN integration
- [ ] Email notifications

## 📝 Notes

- The first admin must be created in development mode via `/admin/register`
- Only ONE admin account can be created through the registration endpoint
- Admin panel is protected - requires admin login
- Images are stored as Buffer in MongoDB (base64 encoding for display)
- Default ports: Backend (3000), Frontend (5173/5174)
- JWT tokens expire based on configuration in generateToken utility
- Prices are displayed in Indian Rupees (Rs)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Your Name

## 🙏 Acknowledgments

- Express.js team
- React team
- MongoDB team
- All open source contributors
