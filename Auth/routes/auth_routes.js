const express = require("express") ;
const auth_controller = require('../controller/auth_controller') ;

const router = express.Router() ;

//signup
router.post("/register" , auth_controller.register) ;

router.post("/verify_email" , auth_controller.verify_email) ;

//authentication
router.post("/login" , auth_controller.login) ;

//refreshtoken
router.post("/refresh" , auth_controller.refreshToken) ;

router.post("/logout" , auth_controller.logOut) ;


module.exports = router ;