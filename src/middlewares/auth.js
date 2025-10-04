const authAdmin = (req,res,next)=>{
    const token = "xyz"
    const isValidToken = token =="xyz" 
    if(!isValidToken){
        res.status(400).send("Invalid token")
    }else{
        next()
    }
}
const authUser = (req,res,next)=>{
    const token = "xyz"
    const isValidToken = token =="xyz" 
    if(!isValidToken){
        res.status(400).send("Invalid token")
    }else{
        next()
    }
}
module.exports = {authAdmin,authUser}