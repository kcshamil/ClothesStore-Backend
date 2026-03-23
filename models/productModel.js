const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
     category:{
        type:String,
        required:true
    },
     tag:{
        type:String,
        required:true
    },
     price:{
        type:String,
        re
    }
})

const products = mongoose.model("products",userSchema)

module.exports = products