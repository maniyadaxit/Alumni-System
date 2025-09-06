const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    fname: {
        type: String,
        required:true,
        trim:true
    },
    lname: {
        type: String,
        required:true,
        trim:true
    },
    gender:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        trim:true
    },
    erno:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    passyear:{
        type:Date,
        required: true,
    },
    depertment:{
        type:String,
        trim:true,
        required:true,
    },
    platform:{
        type:String,
    },
    workexp:{
        type:Date,
    },
    companyname:{
        type:String,
    },
    city:{
        type:String,
    },
    pno:{
        type:Number,
        trim:true,
        required:true,
    },
    image:{
        type:String,
        trim:true,
        required:true
    },
    status:{
        type:String,
        default:"in-active",
        required:true
    },
    hideEmail:{
        type:String,
        default:"no"
    },
    hidePhone:{
        type:String,
        default:"no"
    },
    catagory:{
        type:String,
        default:"USER",
        required:true
    },
    ban:{
        type:Boolean,
        default:false
    },
    password:{
        type:String,
        trim:true,
        required:true
    }
},{timestamps : true})

const userModel = mongoose.model('User',userSchema)

module.exports = userModel