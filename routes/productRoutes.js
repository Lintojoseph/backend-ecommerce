const express=require("express")
const router=express.Router()

const {createProduct,getProductById,updateProduct,deleteProduct,getProduct}=require('../controllers/productcontroller')

const {protect}=require("../middlewares/authmiddleware")

router.get("/",getProduct)

router.get("/:id",getProductById)



router.post("/",protect,createProduct)
router.put("/:id",protect,updateProduct)
router.delete("/:id",protect,deleteProduct)