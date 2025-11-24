import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type:String,
        required: true,
    },
    otherName:{
        type: String,
        required: true,
    },
    mobileNumber:{
        type: Number,
        required: true,
    },
    password:{
        type: String,
        required: true
    }
},
{
    timestamps: true,
});
const member = mongoose.model("member", memberSchema);
export default member;