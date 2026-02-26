const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    describtion:String,
    price:Number,
    stock:Number,
    image:String
},{timestamps:true})



module.exports=mongoose.model('Product',productSchema)