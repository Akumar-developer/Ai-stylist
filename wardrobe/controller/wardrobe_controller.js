const wardRobe = require("../Model/wardrobe_model") ;


const add = async (req,res) => {
    try {
        const userID = req.headers["x-user-id"] ;

        const wardrobe = await wardRobe.create({
            userID: userID ,
            items: req.body.items}) ;
        res.send(wardrobe) ;

    } catch (error) {
        res.status(500).json({
            messgae : error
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

const getWardrobeByID = async(req,res)=>{
    try{
        const userID = req.params ;
    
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

module.exports = {add , getme ,getWardrobeByID} ;