const User=require("../models/userSchema")
const generateToken = require("../utils/generateToken")


exports.register=async (req,res)=>{
    const {name,email,password}=rq.body

    const user=await User.create({name,email,password})
    res.json({
        _id:user._id,
        name:user.name,
        email:user.email,
        token:generateToken(user._id)
    })
}