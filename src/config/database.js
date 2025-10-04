const mongoose = require("mongoose")

const connectDB = async ()=>{
    try {
        mongoose.connect("mongodb+srv://cherynjacobs07_db_user:4lBcciDwPBPEAUMC@cluster0.6whzm50.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
        console.log("Database connected successfully")
    } catch (error) {
        console.log(error.message)
        process.exit(1)
    }
}

module.exports = connectDB