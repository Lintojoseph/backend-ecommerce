const { request } = require("express")
const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String,request:true},
    password:{type:String,required:true},
    role:{type:String, default:'user'},
    
},{timestamps:true})

userSchema.pre("save",async function () {
    if(!this.isModified('password')) return;
    this.password=await bcrypt.hash(this.password,10)
    
})

userSchema.methods.matchpassword= function(enterpassword){
    return bcrypt.compare(enterpassword,thi .password)
}


module.exports=mongoose.model("User",userSchema)