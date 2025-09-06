const  mongoose = require("mongoose")


const discussionSchema = new mongoose.Schema({
   user:{
      type:String
   },pno:{
      type:Number
   },
   userimage:{
      type:String,
      required:true
   },
   username:{
      type:String,
      required:true
   },
   questiontype : {
      type:String,
      required:true
   },
   questiontitle:{
      type:String,
      required:true
   },
   describetopic:{
      type:String,
      required:true
   }
},{timestamps : true})

const discussionModel = new mongoose.model("discussion",discussionSchema)

module.exports = discussionModel