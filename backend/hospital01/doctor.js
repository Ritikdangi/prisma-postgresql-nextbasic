const express = require('express');
const app = express();
//middleware
const bodyParser = require("body-parser");
// routing 
app.use(express.json());
app.listen(3000);
const users = [{
    name : "ritik",
    kidneys: [{
        healthy : false
    }]
}];


app.get("/", function(req,res){
   const ritikKidneys = users[0].kidneys;
   const numberOfKidneys = ritikKidneys.length;
   let numberOfHealthyKidneys = 0;

   for(let i =0;ritikKidneys.length ; i++){
    if(ritikKidneys[i].healthy){
        numberOfHealthyKidneys +=1;
    }
   }
   const  numberOfUnhealthyKidneys = numberOfKidneys - numberOfHealthyKidneys;
   res.json({
    numberOfKidneys,
    numberOfHealthyKidneys,
    numberOfUnhealthyKidneys
   })
})



app.post("/",function(req,res){
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy : isHealthy
    })

    res.json({
        msg : "done"
    })
})

//  
app.put("/", function(req, res ){
  for(let i =0;i<users[0].kidneys.length;i++){
    users[0].kidneys[i].healthy = true;

  }
  res.json({});
})



// removing all unhealthy kidneys
app.delete("/", function(req,res){
    const newKedneys = [];
    for(let i =0;i<users[0].kidneys[i].healthy;i++){
        if(users[0].kidneys[i].healthy){
            newKidney.push({
                healthy : true
            })
        }
    }
    users[0].kidneys = newKidneys;
    res.json({msg : "done!!"})
})
