const Product=require("../models/productSchema")

exports.createProduct=async(req,res)=>{
    try{
        const {name,describtion,price,stock,image}=req.body


        const product=await Product.create({
            name,describtion,price,stock,image
        })

        res.status(201).json(product)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}

exports.getProduct=async(req,res)=>{
    try{
        const product=await Product.find()

        if(!product){
            return res.status(404).json({message:"product not found"})

            
        }
        res.json(product)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}


exports.getProductById=async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id)

        if(!product){
            return res.status(404).json({message:"product not found"})

            
        }
        res.json(product)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}


exports.updateProduct=async (req,res)=>{
    try{
        const product=await Product.findById(req.params.id)

        if(!product){
            return res.status(404).json({message:"product not found"})

            
        }


        res.status(updateProduct)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}


module.deleteProduct=async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id)
        if(!product){
            return res.status(404).json({message:"not found product"})
        }

        await product.deleteOne()
    }catch(error){
        res.status(500).json({message:error.message})
    }
}