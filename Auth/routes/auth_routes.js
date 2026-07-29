const express = require("express") ;
const auth_controller = require('../controller/auth_controller') ;

const router = express.Router() ;

router.post("/register" , auth_controller.register) ;

module.exports = router ;