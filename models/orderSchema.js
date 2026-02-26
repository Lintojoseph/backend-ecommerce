const mongooose=require('mongoose')


const orderSchema=new mongoose.Schema({
    user:{type:mongooose.Schema.Types.ObjectId,ref:"User"},
    products:[
        {
            product:{type:mongooose.Schema.Types.ObjectId,ref:"Product"},
            quantity:Number
        }
    ],
    totalPrice:Number,
    status:{type:String,default:"pending"}
},{timestamps:true});

module.exports=mongooose.model("Order",orderSchema);