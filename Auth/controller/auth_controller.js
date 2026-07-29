const Auth_DB = require('../model/auth_DB') ;
const bcrypt = require("bcrypt") ;
const jwt = require("jsonwebtoken") ;


const register = async (req,res) => {
    try {
        const {email , password} = req.body ;

        const isAlreadyRegister = await Auth_DB.findOne({email}) ;

        if(isAlreadyRegister) {
            res.status(500).json({
                message: "User already exist"
            })
        }

        const hashPassword = await bcrypt.hash(password , 10) ;

        const newUser = await Auth_DB.create({
            email , 
            password: hashPassword
        });


        // res.send(newUser) ;

        const token = jwt.sign({
            id: newUser._id
        }.process.env.JWT_SECRET_KEY,{
            expiresIn: '15m'
        });

        res.status(500).json({
            message: "user created"
        })

    } catch (error) {
        res.status(500).json({
            message: error
        })
        
    }
}

module.exports = {register} ; 