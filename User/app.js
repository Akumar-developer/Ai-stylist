const express = require("express") ;
const connectDB = require('./DB/connectDB');
const dotenv = require('dotenv') ;
const morgan = require("morgan");
const Profile_routes = require("./routes/Profile_routes") ;

const app = express() ;
dotenv.config() ;
connectDB() ;

app.use(morgan('dev')) ;
app.use(express.json()) ;
app.use(express.urlencoded({extended: true})) ;
app.get("/" , (req,res)=>{
    res.json({
        message : "hiii"
    })
})
app.use('/user' , Profile_routes) ;

module.exports = app ;