const express = require("express") ;
const User_controller = require("../controller/Profile_controller") ;

const router = express.Router() ;

router.post("/register" , User_controller.register) ;

router.get("/get-me" , User_controller.getme);

router.get("/internal/:userID" , User_controller.getProfileByID);

module.exports = router ;