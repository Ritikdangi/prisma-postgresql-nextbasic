const express = require('express');
const app = express();

app.listen(3001);
const bodyParser = require("body-parser");
app.use(express.json());
//1 import zod 
const zod = require('zod');

//2 creating a schema
const schema = zod.array(zod.number());

//use to check input validation

app.post("/health-chekup",function(req,res){
    // kidney =[1,2];
    const kidneys = req.body.kidneys;
    // first way in which throw error on wrong  input 
 //   const response = schema.Parse(kidneys);
    // second way 
    const response = schema.safeParse(kidneys);
    res.send({
        response
    })
});
