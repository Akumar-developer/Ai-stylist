const dotenv = require("dotenv");
const express = require("express") ;
const {createProxyMiddleware} = require("http-proxy-middleware") ;
const morgan = require("morgan");
const authmiddleware = require("./middleware/auth_middleware") ;

dotenv.config() ;
const app = express() ;
app.use(morgan('dev'));

app.use("/profile" , authmiddleware,createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
    pathRewrite:{
        "^/profile": ""
    }
}));

app.use("/wardrobe" , authmiddleware,createProxyMiddleware({
    target: "http://localhost:3003",
    changeOrigin: true,
    pathRewrite:{
        "^/profile": ""
    }
}));

app.use("/ai" , authmiddleware,createProxyMiddleware({
    target: "http://localhost:3004",
    changeOrigin: true,
    pathRewrite:{
        "^/profile": ""
    }
}));




app.listen(3000, () => {
    console.log("Server is running on port number 3000") ;
});