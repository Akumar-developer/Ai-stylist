const path = require("path") ;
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

// EJS view engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/user' , Profile_routes) ;

// Serve the profile page
app.get('/user/profile', (req, res) => {
    res.render('index');
});

module.exports = app ;