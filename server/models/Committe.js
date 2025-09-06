const mongoose = require("mongoose")


const committeSchema = new mongoose.Schema({
   teachername : {
      type : String,
      required:true,
      trim:true
   },
   post : {
      type : String,
      required:true,
      trim:true
   },
   image:{
      type:String,
      required:true
   }
})


const committeModel = new mongoose.model('committe',committeSchema)


module.exports = committeModel