const mongoose = require("mongoose") ;

const wardrobeItems = new mongoose.Schema({
    category: {
        type: String,
        required: true,
        enum: ["topwear","bottomwear","outerwear","accessories","footwear"],
    },
    subCategory: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        required: true,
    },
    pattern: {
        type: String,
        default: null,
    }
},{
        _id: true
});

const wardrobeSchema = new mongoose.Schema({
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        unique: true,
    },
    items: {
        type: [wardrobeItems],
        default: [],
    }
},{
    timestamps : true
});

const wardrobeItemsModel = mongoose.model("wardrobeItemsModel" ,wardrobeSchema) ;
module.exports = wardrobeItemsModel ;