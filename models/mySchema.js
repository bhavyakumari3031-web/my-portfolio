import mongoose from "mongoose";

const mySchema = new mongoose.Schema({
    name:{
        type:"String",
        required:true,
    },
    email:{
        type:"String",
        required:true,
    },
    subject:{
        type:"String",
        required:true,
    },
    message:{
        type:"String",
        required:true,
    },
});



const My = mongoose.model('my',mySchema);

export default My;