const userModel = require('../models/user-model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { generateToken } = require('../utils/generateToken')



module.exports.authController = async function (req, res) {
    try {
        let { email, password, fullname } = req.body;

        let user = await userModel.findOne({ email: email })
        if (user) return res.status(401).json({ 
            success: false, 
            message: "You already have an account, please login." 
        })

        bcrypt.genSalt(10, function (err, salt) {
            bcrypt.hash(password, salt, async function (err, hash) {
                if (err) return res.status(500).json({ 
                    success: false, 
                    message: err.message 
                });
                else {
                    let user = await userModel.create({
                        email,
                        password: hash,
                        fullname,
                    });
                    let token = generateToken(user)
                    res.cookie("token", token, { 
                        httpOnly: true, 
                        secure: process.env.NODE_ENV === 'production' 
                    })
                    
                    res.status(201).json({ 
                        success: true, 
                        message: "User created successfully",
                        token,
                        user: {
                            id: user._id,
                            email: user.email,
                            fullname: user.fullname
                        }
                    })
                }
            })
        });


    }
    catch (err) {
        console.log(err.message);
        res.status(500).json({ 
            success: false, 
            message: "Server error" 
        })
    }
}

module.exports.loginUser = async function (req, res) {
    try {
        let { email, password } = req.body;

        let user = await userModel.findOne({ email: email })
        if (!user) return res.status(401).json({ 
            success: false, 
            message: "Email or Password incorrect" 
        })

        bcrypt.compare(password, user.password, function(err, result){
            if(result){
              let token =  generateToken(user);
              res.cookie("token", token, { 
                  httpOnly: true, 
                  secure: process.env.NODE_ENV === 'production' 
              })
              
              res.json({ 
                  success: true, 
                  message: "Login successful",
                  token,
                  user: {
                      id: user._id,
                      email: user.email,
                      fullname: user.fullname
                  }
              })

            }
            else{
                return res.status(401).json({ 
                    success: false, 
                    message: "Email or Password incorrect" 
                })
            }
        })
    }
    catch (err) {
        console.log(err.message);
        res.status(500).json({ 
            success: false, 
            message: "Server error" 
        })
    }
}

module.exports.logout = function(req, res){
    res.cookie("token", "", { maxAge: 0 })
    res.json({ 
        success: true, 
        message: "Logged out successfully" 
    })
}