const express = require("express");
 const jwt = require("jsonwebtoken");
 const jwtPassword ="123456";
 const app = express();
 app.use(express.json());
 app.listen(3002);
const ALL_USERS =[
{
username: "harkirat@gmail.com",
password: "123",
name: "harktrat singh" 
},
{
username: "raman@gmail.com",
password: "123321",
name: "Raman singh",
},
{
username: "priya@gmail.com",
password: "123321",
name: "Priya kumari" ,
},
  ]; 

function userExists(username, password) {
// write logic to return true or false if this user exists
// in ALL USERS array
let userExists = false;
for(let i = 0;i<ALL_USERS.length;i++){
    if(ALL_USERS[i].username == username && ALL_USERS[i].password == password){
        userExists = true;

    }
}
    return userExists;
}

// to check user in in memory db , if not then to create  token and send in response
app.post("/signin",function(req,res){
   const username = req.body.username;
   const password = req.body.password;
//   console.log(password);
   if(!userExists(username, password)){
    return res.status(403).json({
        msg :"user doesnt exist in our in memory db",
    });
   }
  // if not exist then  create token for it.
   var token = jwt.sign({username : username}, jwtPassword);
   res.json({
    token,
   });
});


// to verify user and show user list if  it is verified 

app.get("/users",function(req,res){
 const token = req.headers.authorization;
 console.log(token);
 try{
    const decoded = jwt.verify(token,jwtPassword);
    const username = decoded.username;
    // return the list of other user 
    res.json({
        user: ALL_USERS.filter(function(value){
            if(value.username == username ) return false;
            else return true;
        }),
    });
 }
 catch(err){
    return res.status(403).json({
        msg : "invalid token ",
    });
 }
});