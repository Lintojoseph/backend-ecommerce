const mongoose=require("mongoose")


const connectionDB=async()=>{
    await mongoose.connect()

    console.log("mongooose connected")
}

module.exports=connectionDB