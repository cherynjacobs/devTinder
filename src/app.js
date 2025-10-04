const express = require("express")

const app = express()
const connectDB = require("./config/database")
const User = require("./schemas/userSchema")
connectDB()

app.use(express.json())

app.post("/signup",async(req,res)=>{
    try {
        const newUser = req.body
const user = new User(newUser)
    await user.save()
    res.send("User added successfully")
    } catch (error) {
        console.log(error.message)
        
    }

   
})

app.get("/user",async(req,res)=>{
    
    try {
       const userEmail = req.body.emailId

       const users = await User.find({emailId:userEmail})
      
       if(users.length ===0){
        res.status(404).json({
            message:"User not found"
        })
       }else{
         res.status(200).json({
        message:"User fetched successfully",
        data:users
       })
       }
    
       
} catch (error) {
    res.status(500).json({
        message:error.message
    })

   }
})
app.get("/feed",async(req,res)=>{
    try {
        const users = await User.find()
        res.status(200).json({
            message: "Users fetched successfully",
            data:users
        }
        )
    } catch (error) {
         res.status(500).json({
        message:error.message
    })
    }
})

app.listen(3000,()=>{
    console.log("Server is running")
})