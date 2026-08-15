const express = require("express") ;
const router = express.Router() ;
const chatWithStylist = require("../controller/chat_controller");

router.post("/chat",chatWithStylist);
module.exports = router ;