const jwt = require('jsonwebtoken');

const verifyToken = (req,res,next) => {

    const authHeaders = req.headers['authorization'];
    if(!authHeaders || !authHeaders.startsWith("Bearer")){
        return res.status(401).json({
            message:"token not found"
        })
    }

    const token = authHeaders.split(" ")[1];

    if(!token || token == null || token == undefined){
        return res.status(401).json({
            message:"unauthorized"
        })
    }

    jwt.verify(token,process.env.JWT_SECRET,(err, decode) => {
        if(err){
            return res.status(500).json({
            message:"unauthorized ho bhai"
        })
        }
        req.user = decode;
        console.log(req.user);
        next();
    })
}

const checkRoles = (roles) => {
    return (req,res,next) => {
        if(!req.user || !roles.includes(req.user.role)){
            return res.status(500).json({
            message:"You are not authorized"
        })
        }
        next();
    }
}


module.exports = {verifyToken, checkRoles}