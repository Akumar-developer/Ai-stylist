const express = require("express") ;
const auth_controller = require('../controller/auth_controller') ;

const router = express.Router() ;

//signup
router.post("/register" , auth_controller.register) ;

//email verifiction
router.post("/verify_email" , auth_controller.verify_email) ;

//login
router.post("/login" , auth_controller.login) ;

//token rotation
router.post("/refresh" , auth_controller.refreshToken) ;

//logout
router.post("/logout" , auth_controller.logOut) ;


module.exports = router ;