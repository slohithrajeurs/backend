import mongoose, { Mongoose } from "mongoose";
const mongoURL="mongodb://localhost:27017/lohith"

export const connectDb= async()=>{
try{
const mongoCon = await mongoose.connect(mongoURL)
console.log("jinkaa lee")
}catch(error){
     console.log(error)
}
}
