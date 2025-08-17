const express = require("express");
const app= express();
const bodyParser = require("body-parser");
// routing 
app.use(express.json());
//syntax for group of middler ware in single argument of route
// const groupofmiddle = [express.json(),usermiddleware,kidneymiddlerware] then
// app.get(, ...groupofmiddle, fn )
app.use(userMiddleware);
app.listen(3000);
function userMiddleware(req, res, next) {
 const username = req.headers.username;
 const password = req.headers.password;
if (username != "ritik"&& password != "pass") {
res.status(483).json({
msg: "Incorrect inputs",
})}
else{
    console.log("1st done");
    next();
}
};


 function kidneyMiddleware(req, res, next) {
  //const Kidneyid = req.body.Kidneyid;
 if (Kidneyid != 1 && Kidneyid != 2) {
res.status(483).json({ esg: "Incorrect inputs",});
 }
else 
 next();
 }

//Using the middleware
app.get("/health-checkup", kidneyMiddleware, function (req, res) {
//do something with kidney here
   res.send("you health chekup  is done");
 });

 app.get("/kidney-check", kidneyMiddleware, function (req, res) {
 // do something with kidney here
   res.send("Your kidney checkup is done");
});



 app.get("/heart-check", userMiddleware, function (rno, res) {
//do something with user here
 res.send("Your heart chekup  is done");
 });

 // global catches 
 app.use(function(err,req,res,next){
    res.status(500).send("an internal server error occured");
 })