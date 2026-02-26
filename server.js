require('dotenv').config();

const express=require("express")

const cors=require('cors')
const connectionDB=require=('./config/db')

const app=express()

app.use(cors())
app.use(express.json())

app.use(connectionDB())

app.use("/api/auth",require("./routes"))
app.use("/api/products",require("./routes/productRoutes"))

app.listen(5000,()=>console.log("server is connected"))