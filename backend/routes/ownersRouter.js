const express = require('express')
const router = express.Router();
const ownerModel = require("../models/owner-models")
const bcrypt = require('bcrypt')
const { generateToken } = require('../utils/generateToken')

// Create first owner (development only)
if(process.env.NODE_ENV === 'development'){
    router.post('/create', async function(req, res){
        try {
            let owners = await ownerModel.find();
            if(owners.length > 0){ 
                return res.status(403).json({ 
                    success: false, 
                    message: "You don't have permission to create a new owner." 
                })
            }
            let {fullname, email, password} = req.body;
            
            bcrypt.genSalt(10, function(err, salt) {
                bcrypt.hash(password, salt, async function(err, hash) {
                    if(err) {
                        return res.status(500).json({ 
                            success: false, 
                            message: err.message 
                        })
                    }
                    
                    let createOwner = await ownerModel.create({
                        fullname,
                        email,
                        password: hash,
                    })
                    
                    res.status(201).json({ 
                        success: true, 
                        message: "Owner created successfully",
                        owner: {
                            id: createOwner._id,
                            fullname: createOwner.fullname,
                            email: createOwner.email
                        }
                    })
                })
            })
        }
        catch (err) {
            res.status(500).json({ 
                success: false, 
                message: err.message 
            })
        }
    })
}

// Admin Login
router.post('/login', async function(req, res) {
    try {
        let { email, password } = req.body;
        
        let owner = await ownerModel.findOne({ email: email })
        if (!owner) {
            return res.status(401).json({ 
                success: false, 
                message: "Email or Password incorrect" 
            })
        }

        bcrypt.compare(password, owner.password, function(err, result) {
            if(result) {
                let token = generateToken(owner);
                res.cookie("adminToken", token, { 
                    httpOnly: true, 
                    secure: process.env.NODE_ENV === 'production' 
                })
                
                res.json({ 
                    success: true, 
                    message: "Admin login successful",
                    token,
                    admin: {
                        id: owner._id,
                        email: owner.email,
                        fullname: owner.fullname
                    }
                })
            } else {
                return res.status(401).json({ 
                    success: false, 
                    message: "Email or Password incorrect" 
                })
            }
        })
    }
    catch (err) {
        res.status(500).json({ 
            success: false, 
            message: "Server error" 
        })
    }
})

// Admin Logout
router.get('/logout', function(req, res) {
    res.cookie("adminToken", "", { maxAge: 0 })
    res.json({ 
        success: true, 
        message: "Admin logged out successfully" 
    })
})

router.get('/admin', function(req, res) {
    res.json({ 
        success: true, 
        message: "Admin panel access" 
    })
})

module.exports = router;