const express = require("express") ;
const router = express.Router() ;
const wardrobeController = require("../controller/wardrobe_controller") ;

router.post('/add',wardrobeController.register);
router.get('/getme',wardrobeController.getme) ;


module.exports = router ;