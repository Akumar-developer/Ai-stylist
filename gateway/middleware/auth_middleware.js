const config = require("../config/config") ;
const jwt = require("jsonwebtoken") ;

const authmiddleware = async(req,res,next) =>{
    const token = req.headers.authorization?.split(" ")[1] ;
    if(!token) {
        return res.status(400).json({
            message: "Authentication required"
        })
    }

    try {
        console.log(token) ;
        console.log(config.config.JWT_SECRET) ;
        const decode = await jwt.verify(token,config.config.JWT_SECRET);
        console.log(decode) ;
        req.user = decode ;
        req.headers["x-user-id"] = req.user.id;
        next();

    } catch (error) {
        return res.status(500).json({
            message: error
        })
    }
}


module.exports = authmiddleware ;