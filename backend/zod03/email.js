const express = require('express');
const app = express();

app.listen(3001);
const zod = require('zod');
function inputvald(obj){
const schema = zod.object({
    email : zod.string().email().endsWith("@gmail.com"),
    password :zod.string().min(8)
})
 const response = schema.safeParse(obj);
 console.log(response);
}

inputvald({
    email: "ritik@gmail.com",
    password:"vdfeufjefe"
});
