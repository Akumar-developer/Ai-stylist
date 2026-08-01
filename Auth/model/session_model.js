const mongoose = require("mongoose") ;

const session = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "User is required"]
    },
    refreshToken: {
        type: String,
        required: true
    },
    ip : {
        type: String,
        required: true
    },
    userAgent:{
        type: String,
        required: true
    },
    revoked: {
        type: Boolean,
        default: false
    }
},{
    timestamps: true
});

const sessionModel = mongoose.model("session" , session);

module.exports = sessionModel ;