const express = require("express") ;
const connectDB = require('./connectDB') ;
const dotenv = require('dotenv') ;
const morgan = require("morgan");
const wardrobe_routes = require("./routes/wardrobe_routes");

const app = express() ;
dotenv.config() ;
connectDB() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;
app.use("/wardrobe",wardrobe_routes);



module.exports = app ;