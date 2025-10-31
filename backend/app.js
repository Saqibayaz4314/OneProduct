const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')
const path = require('path')
const cors = require('cors')
const db = require("./config/mongoose-connection")
const ownersRouter = require('./routes/ownersRouter')
const usersRouter = require('./routes/usersRouter')
const productsRouter = require('./routes/productsRouter')
const indexRouter = require('./routes/index')

require('dotenv').config();

// CORS Configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Vite ports
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use(express.static(path.join(__dirname, "public")))

// API Routes
app.use('/api', indexRouter)
app.use('/api/owners', ownersRouter)
app.use('/api/users', usersRouter)
app.use('/api/products', productsRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
