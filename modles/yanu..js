import mongoose from "mongoose";
const anne = new mongoose.Schema({
    pname: {type: String},
   pprice:{type:Number},
   pimage:{type:String}
})
export default mongoose.model("elephant",anne)
