const mongoose =  require("mongoose") ;

const Profile = new mongoose.Schema({
    username: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    gender:{
        type: String, 
        required: true,
    },
    age:{
        type: Number,
        required: true,
    },
    height:{
        type: Number,
        required: true,
    },
    bodyShape: {
        type: String,
        required: true,
    },
    skinTone:{
        type: String,
        required: true,
    }
});

const User_profile = mongoose.model("Profile" , Profile) ;
module.exports = User_profile ;