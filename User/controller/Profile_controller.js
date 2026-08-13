const User_profile = require('../model/User_profileDB') ;


const register = async (req,res) => {
    try {
        const userId = req.headers["x-user-id"];
        const {name, gender, age , height, bodyShape, skinTone} = req.body ;
        const user = await User_profile.findOne({username: userId}) ;
        console.log(user);

        if(user) {
            return res.status(400).json({
                message: "Usr already exist!"
            })
        }

        const newUser = new User_profile({
            username: userId ,
            name , gender, age , height, bodyShape, skinTone}) ;
        await newUser.save() ;
        res.send(newUser) ;

    } catch (error) {
        return res.status(500).json({
            message: error
        })
        
    }
}

const getme = async (req,res) => {
    try{
        const userID = req.headers["x-user-id"] ;
    
        const user = await User_profile.findOne({username: userID}) ;
        if(!user) {
            return res.status(400).json({
                message: "User not found"
            })
        }

        return res.send(user);
    }catch(error) {
        res.status(500).json({
            messgae : "Internal server error"
        })
    }
}

const getProfileByID = async(req,res) => {
    try{
        const userID = req.params ;
    
        const user = await User_profile.findOne({username: userID}) ;
        if(!user) {
            return res.status(400).json({
                message: "User not found"
            })
        }

        res.send(user);
    }catch(error) {
        res.status(500).json({
            messgae : "Internal server error"
        })
    }
}

module.exports = {register , getme , getProfileByID} ;