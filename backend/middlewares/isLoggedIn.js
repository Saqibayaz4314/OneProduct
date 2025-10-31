const jwt = require('jsonwebtoken')
const userModel = require('../models/user-model')


module.exports = async function (req, res, next) {
    // Check for token in cookies or Authorization header
    let token = req.cookies.token;
    
    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(' ')[1]; // Bearer token
    }
    
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: "You need to login first" 
        })
    }

    try {
        let decoded = jwt.verify(token, process.env.JWT_KEY)
        let user = await userModel
            .findOne({ email: decoded.email })
            .select("-password")
        req.user = user;
        next();
    }
    catch (err) {
        return res.status(401).json({ 
            success: false, 
            message: "Invalid or expired token" 
        })
    }

}