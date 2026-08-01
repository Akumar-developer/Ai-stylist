const express = require("express") ;
const auth_controller = require('../controller/auth_controller') ;

const router = express.Router() ;

//signup
router.post("/register" , auth_controller.register) ;

router.post("/verify_email" , auth_controller.verify_email) ;

//authentication
router.get("/get_me" , auth_controller.get_me) ;

//refreshtoken
router.post("/refresh" , auth_controller.refreshToken) ;


module.exports = router ;