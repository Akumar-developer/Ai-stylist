const User_profile = require('../model/User_profileDB') ;


const register = async (req,res) => {
    try {
        const {username ,gender, age , height, bodyShape, skinTone} = req.body ;
        const user = await User_profile.findOne({username}) ;

        if(user) {
            res.status(400).json({
                message: "Usr already exist!"
            })
        }

        const newUser = new User_profile({username ,gender, age , height, bodyShape, skinTone}) ;
        await newUser.save() ;
        res.send(newUser) ;

    } catch (error) {
        res.status(500).json({
            message: error
        })
        
    }
}

module.exports = {register} ;