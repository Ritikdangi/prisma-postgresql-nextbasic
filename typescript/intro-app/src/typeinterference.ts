import { z } from 'zod';
import express from "express";

const app = express();

// Define the schema for profile update
// this is run time validation using zod concept

const userProfileSchema = z.object({
  name: z.string().min(1, { message: "Name cannot be empty" }),
  email: z.string().email({ message: "Invalid email format" }),
  age: z.number().min(18, { message: "You must be at least 18 years old" }).optional(),
});
  // for compile time validation 
  export type finalSchema  = z.infer< typeof userProfileSchema> ;
app.put("/user", (req, res) => {
  const { success } = userProfileSchema.safeParse(req.body);
  // here now we can say updateBody is of finalschema type 
  const updateBody:finalSchema  = req.body; // how to assign a type to updateBody?

  if (!success) {
    res.status(411).json({});
    return
  }
  // update database here
  res.json({
    message: "User updated"
  })
});

app.listen(3000);


// we can  compile time validation of schema ----- type interference using 'type'

 const zodSchema = z.string();
 type zodtype = z.infer<typeof zodSchema>;