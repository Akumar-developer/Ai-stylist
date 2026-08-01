const Auth_DB = require('../model/auth_DB') ;
const config = require("../config/config") ;
const sessionModel = require("../model/session_model") ;
const bcrypt = require("bcrypt") ;
const jwt = require("jsonwebtoken") ;
const sendEmail = require('../services/email');
const {generateOTP, getOtpHTML} = require('../utils/utils') ;
const otpModel = require('../model/otp_model') ; 


const register = async (req,res) => {
    try {
        const {email , password} = req.body ;

        const isAlreadyRegister = await Auth_DB.findOne({email}) ;

        if(isAlreadyRegister) {
            return res.status(500).json({
                message: "User already exist"
            })
        }

        const hashPassword = await bcrypt.hash(password , 10) ;

        const newUser = await Auth_DB.create({
            email , 
            password: hashPassword
        });

        const otp = await generateOTP() ;
        const html = await getOtpHTML(otp) ;

        // const otpHash = await bcrypt.hash(otp,10) ;

        await otpModel.create({
            email,
            user: newUser._id,
            otp
        })

        await sendEmail(
            email,
            "Your OTP Code for Verification",
            `Your OTP code is ${otp}. It is valid for a limited time. Do not share it with anyone.`,
            html
        );

        console.log(`OTP sent to ${email}`) ;

        res.status(201).json({
            message: "User registered successfully. OTP sent to your email.",
            user: {
                id: newUser._id,
                email: newUser.email,
            }
        });

    } catch (error) {
        console.log(error) ;
        res.status(500).json({
            message: error
        })
        
    }
}

const verify_email = async (req,res) =>{
    try {
        const {email,otp} = req.body;

        // const otpHash = await bcrypt.hash(otp,10) ;

        const otpDoc = await otpModel.findOne({
            email,
            otp
        });

        if(!otpDoc){
            return res.status(400).json({
                message: "Invalid OTP"
            })
        }

        const user = await Auth_DB.findByIdAndUpdate(otpDoc.user , {
            verified: true
        });

        await otpModel.deleteMany({
            user: otpDoc.user
        })

        res.status(200).json({
            message: "Email verified successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}

const get_me = async (req,res) => {
    
    const token = req.headers.authorization?.split(" ")[1] ;

    if(!token) {
        res.status(500).json({
            message: "Unauthorized User"
        })
    }

    const decoded = jwt.verify(token , config.config.JWT_SECRET) ;
    const user = await Auth_DB.findById(decoded.id) ;

    console.log(decoded) ;
    res.status(200).json({
        user:{
            email: user.email,
        }
    })
}

const refreshToken = async (req,res) =>{
    console.log(req.cookies) ;
    console.log(req.headers.cookie) ;
    console.log(req.headers) ;
    // console.log(req.cookies.refreshToken) ;
    try{
        const token = req.cookies.refreshToken ;

        if(!token) {
            return res.status(401).json({
                message : "refresh token not found"
            });
        }
        console.log("first");

        const decoded = jwt.verify(token , config.config.JWT_SECRET) ;

        // bcrypt hashes are salted (random), so re-hashing the token will NEVER
        // equal the stored hash. Query the user's active sessions and compare.
        const sessions = await sessionModel.find({
            user: decoded.id,
            revoked: false
        });

        let session = null ;
        for (const s of sessions) {
            const isMatch = await bcrypt.compare(token, s.refreshToken) ;
            if (isMatch) {
                session = s ;
                break ;
            }
        }

        if(!session) {
            return res.status(401).json({
                message: "session not found"
            });
        }

        const accessToken = jwt.sign({
            id: decoded.id,
            sessionID: session._id
        }, config.config.JWT_SECRET, {
            expiresIn: '15m'
        });

        const newrefreshToken = jwt.sign({
            id: decoded.id
        }, config.config.JWT_SECRET, {
            expiresIn: '3d'
        });

        const newrefreshTokenHash = await bcrypt.hash(newrefreshToken, 10) ;
        session.refreshToken = newrefreshTokenHash ;
        await session.save() ;

        res.cookie("refreshToken" , newrefreshToken , {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 3*24*60*60*1000,
        });

        res.status(200).json({
            message: "Token refreshed successfully",
            accessToken
        });
    }catch(error) {
        console.error(error) ;
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Invalid or expired refresh token"
            });
        }
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

const logOut = async(req,res) => {
    const refreshToken = req.cookies.refreshToken ;
    if(!refreshToken) {
        res.status(400).json({
            messgae: "Refresh Token is not found"
        })
    }

    const refreshTokenHash = bcrypt.hash(refreshToken,10) ;

    const session = await sessionModel.findOne({
        resfreshTokenHash,
        revoked: false
    });

    if(!session) {
        return res.status(400).json({
            message: "session not found"
        })
    }

    session.revoked= true ;
    await session.save() ;

    res.clearCookie("refreshToken") ;
    res.status(200).json({
        message: "User logout successfully"
    })

}

module.exports = {register,verify_email,get_me,refreshToken,logOut} ; 