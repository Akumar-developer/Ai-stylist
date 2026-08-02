const Auth_DB = require('../model/auth_DB') ;
const config = require("../config/config") ;
const sessionModel = require("../model/session_model") ;
const bcrypt = require("bcrypt") ;
const jwt = require("jsonwebtoken") ;
const sendEmail = require('../services/email');
const {generateOTP, getOtpHTML} = require('../utils/utils') ;
const otpModel = require('../model/otp_model') ; 


const salt = 10 ;


const register = async (req,res) => {
    try {
        const {username,email , password} = req.body ;

        const isAlreadyRegister = await Auth_DB.findOne({username,email}) ;

        if(isAlreadyRegister) {
            return res.status(400).json({
                message: "User already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await Auth_DB.create({
            username,
            email , 
            password: hashedPassword,
        });

        const otp = await generateOTP() ;
        const html = await getOtpHTML(otp) ;
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        const hashedOTP = await bcrypt.hash(otp, salt);

        await otpModel.create({
            email,
            user: newUser._id,
            otp: hashedOTP,
            expiresAt
        });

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
                username:newUser.username,
                email: newUser.email,
            }
        });

    } catch (error) {
        console.log(error) ;
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
}

const verify_email = async (req,res) =>{
    try {
        const {email,otp} = req.body;


        const otpDoc = await otpModel.findOne({
            email,
            expiresAt: { $gt: new Date() }
        });

        if(!otpDoc){
            return res.status(400).json({
                message: "Invalid OTP"
            })
        }

        const isValidOTP = await bcrypt.compare(otp , otpDoc.otp) ;
        if (!isValidOTP) {
            return res.status(400).json({
            message: "Invalid OTP"
        });
}

        const user = await Auth_DB.findByIdAndUpdate(otpDoc.user , {
            verified: true
        });

        await otpModel.deleteMany({
            user: otpDoc.user
        });

        res.status(200).json({
            message: "Email verified successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}

const login = async(req,res) =>{
    try {
        const {email,password} = req.body;

    const isUser = await Auth_DB.findOne({
        email
    });


    if(!isUser) {
        return res.status(400).json({
            message : "Invalid email "
        })
    }

    if(! isUser.verified) {
        return res.status(400).json({
            message : "email not verified "
        })
    }

    const isPassword = await bcrypt.compare( password, isUser.password);

    if(!isPassword) {
        return res.status(400).json({
            message : "Invalid password "
        })
    }

    const refreshToken = await jwt.sign({
        id: isUser._id,
        }, config.config.JWT_SECRET, {
            expiresIn: '3d'
    });

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    const session = await sessionModel.create({
        user:isUser._id,
        refreshToken: hashedRefreshToken,
        ip: req.ip,
        userAgent: req.headers["user-agent"],
    });

    const accessToken = jwt.sign({
            id: isUser._id,
            sessionID :session._id
        }, config.config.JWT_SECRET, {
            expiresIn: '15m'
    });

    res.cookie("refreshToken" , refreshToken , {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 3*24*60*60*1000,
    });

    res.status(200).json({
        message: "Token refreshed successfully",
        accessToken
    });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
    
}

const refreshToken = async (req,res) =>{
    try{
        const token = req.cookies.refreshToken ;

        if(!token) {
            return res.status(401).json({
                message : "refresh token not found"
            });
        }

        const decoded = jwt.verify(token , config.config.JWT_SECRET) ;

        const sessions = await sessionModel.find({
            user: decoded.id,
            revoked: false
        });

        let session = null ;
        for (const s of sessions) {
        const isValid = await bcrypt.compare(
            token,
            s.refreshToken
        );

        if (isValid) {
            session = s;
            break;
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

        session.refreshToken = await bcrypt.hash(newrefreshToken,salt) ;
        await session.save() ;

        res.cookie("refreshToken" , newrefreshToken , {
            httpOnly: true,
            secure: false,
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
        return res.status(400).json({
            messgae: "Refresh Token is not found"
        })
    }
    
    const decode = jwt.verify(refreshToken,config.config.JWT_SECRET) ;

    const sessions = await sessionModel.find({
        user: decode.id,
        revoked: false
    });

    let session = null ;
    for (const s of sessions) {
        const isValid = await bcrypt.compare(
            refreshToken,
            s.refreshToken
        );

        if (isValid) {
            session = s;
            break;
        }
    }

    if(!session) {
        return res.status(400).json({
            message: "session not found"
        })
    }

    session.revoked= true ;
    await session.save() ;

    res.clearCookie("refreshToken",{
        httpOnly: true,
        secure: true,
        sameSite: "strict"
    });
    res.status(200).json({
        message: "User logout successfully"
    })

}

module.exports = {register, verify_email, login, refreshToken, logOut} ; 