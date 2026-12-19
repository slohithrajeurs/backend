import express from "express"
import {connectDb} from "./DB.js"
import router from "./routes/product.js"
import cors from "cors"
//creating express instance
const app=express()

app.use(express.json())
connectDb( )
app.use(cors())

app.use("/.japi",router)
app.listen(5000, ()=>{
    console.log("Triupathi Express application runing on 5000")
})
