const mongoose = require("mongoose")

const gallerySchema = new mongoose.Schema({

   user : {
      type:String,
      required:true
   },
   imageName : {
      type:String,
      required : true
   }

},{timestamps : true})

const galleryModel = new mongoose.model('Gallery',gallerySchema)

module.exports = galleryModel