// Create a middleware function that logs each incoming request's HTTP method, URL, and timestamp to the console.


const express = require("express");

const app = express();


// Custom middleware to log request details
function logger(req, res, next) {
    console.log("HTTP Method:", req.method);
    console.log("URL:", req.url);
    console.log("Timestamp:", new Date().toISOString());

    next();
}


// Using middleware
app.use(logger);


// Routes
app.get("/", (req, res) => {
    res.send("Welcome to Home Page");
});


app.get("/about", (req, res) => {
    res.send("About Page");
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});