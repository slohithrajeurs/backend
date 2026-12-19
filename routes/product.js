import express from "express"
import { newProduct ,getProduct,getSingleItems,deleteProduct,updateProduct} from "../controller/logic.js"
const router =express.Router()
//routing
//var.httpMethod("path",handlerFunction)
// add -> post,retrive-> get,update ->put,delete->delete
router.post("/add",newProduct)
router.get("/ret",getProduct)
router.get("/single/:king",getSingleItems)
router.delete("/delete/:pid",deleteProduct)
router.put("/update/:prid",updateProduct)
export default router
