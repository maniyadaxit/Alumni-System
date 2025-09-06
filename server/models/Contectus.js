const mongoose = require("mongoose")


const contectSchema = new mongoose.Schema({
   name :{
      type :String
   },
   email:{
      type:String
   },
   mobileno:{
      type:Number
   },
   subject:{
      type:String
   },
   message:{
      type:String
   }

})

const contectModel = new mongoose.model("contect",contectSchema)


module.exports = contectModel