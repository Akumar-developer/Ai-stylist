const User_profile = require('../model/User_profileDB') ;


const register = async (req,res) => {
    try {
        const {gender, age , height, bodyShape, skinTone} = req.body ;
        console.log(gender) ;
        const userId = req.headers["x-user-id"];
        const user = await User_profile.findOne({username: userID}) ;

        if(user) {
            res.status(400).json({
                message: "Usr already exist!"
            })
        }

        const newUser = new User_profile({
            username: userId ,
            gender, age , height, bodyShape, skinTone}) ;
        await newUser.save() ;
        res.send(newUser) ;

    } catch (error) {
        res.status(500).json({
            message: error
        })
        
    }
}

module.exports = {register} ;