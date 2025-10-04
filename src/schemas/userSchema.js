const mongoose = require("mongoose")

const Schema = mongoose.Schema

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String
    },
    emailId:{
        type:String,
        required:true,
        unique:true

    },
    password:{
        type:String,
        required:true

    },
    age:{
        type:Number
    },
    gender:{
        type:String
    },
    photoUrl:{
        type:String,
        default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaA7wT-wTf6Xja3shQnB3tjEnz8yP7zyQgLw&s"
    },
    about:{
        type:String,
        default:"This is an default Bio about the user"
    },
    skills:{
        type:[String

        ]
    }
})

const User = mongoose.model("User",userSchema)
module.exports = User