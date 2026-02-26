const jwt=require("jsonwebtoken")
const user=require("../models/userSchema")


const protect=async=async(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1]
    if(!token) return res.status(401).json({message:"not authorized"})


        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        req.user=await user.findById(decoded.id).select("password")
        next()
}

module.exports(protect)