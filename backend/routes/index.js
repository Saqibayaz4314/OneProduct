const express = require('express')
const router = express.Router()
const isLoggedIn = require('../middlewares/isLoggedIn')
const productModel = require('../models/product-model')
const userModel = require('../models/user-model')


router.get('/', function(req, res){
    res.json({ 
        success: true, 
        message: "API is working" 
    })
})

router.get('/shop', isLoggedIn, async function(req, res){
    try {
        let products = await productModel.find()
        res.json({ 
            success: true, 
            products 
        })
    }
    catch (err) {
        res.status(500).json({ 
            success: false, 
            message: err.message 
        })
    }
})


router.get('/cart', isLoggedIn, async function(req, res){
    try {
        let user = await userModel.findOne({email: req.user.email}).populate("cart")
        res.json({ 
            success: true, 
            user: {
                fullname: user.fullname,
                email: user.email,
                cart: user.cart
            }
        })
    }
    catch (err) {
        res.status(500).json({ 
            success: false, 
            message: err.message 
        })
    }
})


router.post('/addtocart/:productid', isLoggedIn, async function(req, res){
    try {
        let user = await userModel.findOne({email: req.user.email})
        user.cart.push(req.params.productid);
        await user.save()
        
        res.json({ 
            success: true, 
            message: "Added to cart" 
        })
    }
    catch (err) {
        res.status(500).json({ 
            success: false, 
            message: err.message 
        })
    }
})

router.delete('/removefromcart/:productid', isLoggedIn, async function(req, res){
    try {
        let user = await userModel.findOne({email: req.user.email})
        user.cart = user.cart.filter(item => item.toString() !== req.params.productid)
        await user.save()
        
        res.json({ 
            success: true, 
            message: "Removed from cart" 
        })
    }
    catch (err) {
        res.status(500).json({ 
            success: false, 
            message: err.message 
        })
    }
})


module.exports = router;