const mongoose = require("mongoose") ;

const Auth = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: [true , "Passowrd must be 8 characters"],
    },
    verified:{
        type: Boolean,
        default: false
    }
});

const Auth_model = mongoose.model("Auth" , Auth) ;

module.exports = Auth_model ;