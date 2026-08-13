const express = require("express") ;
const router = express.Router() ;
const wardrobeController = require("../controller/wardrobe_controller") ;

router.post('/add',wardrobeController.add);
router.get('/getme',wardrobeController.getme) ;
router.get('/internal/:userID',wardrobeController.getWardrobeByID) ;


module.exports = router ;