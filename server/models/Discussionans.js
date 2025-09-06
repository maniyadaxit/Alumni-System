const  mongoose = require("mongoose")


const discussionansSchema = new mongoose.Schema({
   discussion:{
      type:String
   },
   user:{
      type:String
   },
   userimage:{
      type:String,
      required:true
   },
   username:{
      type:String,
      required:true
   },
   answer:{
      type:String,
      required:true
   }
},{timestamps : true})

const discussionansModel = new mongoose.model("discussionAnswer",discussionansSchema)

module.exports = discussionansModel