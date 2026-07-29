const express = require("express") ;
const User_controller = require("../controller/Profile_controller") ;

const router = express.Router() ;

router.post("/register" , User_controller.register) ;

module.exports = router ;