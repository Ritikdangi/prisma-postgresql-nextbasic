const express = require('express');
const app = express();
//middleware
const bodyParser = require("body-parser");
// routing 
app.use(express.json());

app.get("/", function(req,res){
res.send("hello world");
})

app.get("/profile",function(req,res){
    res.send("hello ritik ");
})


app.post("/ritik",function(req,res){
    const message = req.query.message;
    console.log(message);
    console.log(req.body);
     // console.log(req.body);
    res.send("hello ritik*** ");
})

app.listen(3000);