const express = require('express')
const router = express.Router();
const {authController, loginUser, logout} = require('../controllers/authController')  

router.get('/', function (req, res) {
    res.send("hey This is Working Great user")
})


router.post('/register', authController)


router.post('/login', loginUser)

router.get("/logout", logout)

module.exports = router;