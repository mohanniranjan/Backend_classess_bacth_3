const { default: mongoose } = require("mongoose");
const { type } = require("os");


const addressSchema=mongoose.Schema({
    city:{
        type:String,
        required:true
    },state:{
        type:String,
        required:true
    },country:{
        type:String,
        required:true
    }

})

const address=mongoose.model("address",addressSchema)



const userSchema=mongoose.Schema({
    name:{
        type:String,
        rquired:true
    },
    address:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"address"
    }

})
const users=mongoose.model("users",userSchema)


module.exports={address,users}




