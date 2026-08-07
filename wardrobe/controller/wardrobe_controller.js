const wardRobe = require("../Model/wardrobe_model") ;


const add = async (req,res) => {
    try {
        const userId = req.headers["x-user-id"] ;

        const wardrobe = await wardRobe.create({
            userID: userId ,
            items: req.body.items}) ;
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
    
        const items = await wardRobe.findOne({userID: userID}) ;
        if(!items) {
            return res.status(400).json({
                message: "User not found"
            })
        }

        return res.send(items);
    }catch(error) {
        res.status(500).json({
            messgae : "Internal server error"
        })
    }
}

module.exports = {register , getme} ;