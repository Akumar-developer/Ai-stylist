const mongoose = require("mongoose") ;

const OTPModel = new mongoose.Schema({
    email:{
        type: String,
        required: [true, "Email is required"]
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Auth",
        required: [true,"User is required"]
    },
    otp:{
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    }
},{
    timestamps: true
});

const otpModel = mongoose.model("OTPModel" , OTPModel) ;

module.exports = otpModel;
