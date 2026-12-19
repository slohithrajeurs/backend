//import
//logic (n number) export
//data access
// mongodb function execute -> schema.fuction()
// responce -> res.json({mesage,success})

import student from "../modles/student.js";
import yanu from "../modles/yanu..js";
//retrive all data
export const newProduct = async (req,res)=> {
    try {
        const {pname,pprice,pimage} = req.body;
        const newOne = await yanu.create({
          pname: pname,
          pprice: pprice,
          pimage: pimage
        })
        res.json({
            mesage:"data added",
            success:true
        }) 
    } catch (error) {
   res.json({
            mesage:"failedd to data added",
            success:false
        }) } }
       export const getProduct = async (req,res)=> {
    try {
       
        const product = await yanu.find()
         
        res.json({
            mesage:"data retrived",
            success:true,
            data:product
        }) 
    } catch (error) {
   res.json({
            mesage:"failedd to data retrive",
            success:false
        })  } }
        export const getSingleItems = async (req,res)=> {
    try {
       const prodID = req.params.king;
        const prodData = await yanu.findById(prodID)
         
        res.json({
            mesage:"I got data",
            success:true,
            data:prodData
        }) 
    } catch (error) {
        console.log(error)
   res.json({
            mesage:"Not got data",
            success:false
        })  
    }
}
//delete 
export const deleteProduct = async(req,res)=> {
    try {
        const proID=req.params.proID
        const prodDara=await yanu.findByIdAndDelete(proID)      
    } catch (error) {
        res.json({
            mesage:"failed to delete",
            success:false
        })
    }
}
//update
export const updateProduct = async(req,res)=> {
    try {
        const proID=req.params.prID;
        const {pname,pprice,pimage}=req.body
        const upData = await product .findByIdAndUpdate(proID
            ,{pname:pname,pprice:pprice,pimage:pimage},{new:true})
        res.json({
            message:"updated",
            success:true,
            data:upData
        })
        
        
    } catch (error) {
        res.json({
            mesage:"mot updated",
            success:false
        })
    }
}