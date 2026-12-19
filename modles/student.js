//import
//schema creation
//export

import mongoose from "mongoose";

const jinke = new mongoose.Schema({
    sname: {type: String},
    sphone:{type: Number},
    spass:{type:Number},
    pemail:{type:String}
})
export default mongoose.model("deer",jinke)