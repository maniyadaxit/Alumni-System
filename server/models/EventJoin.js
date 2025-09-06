const mongoose = require("mongoose")

const eventJoin = new mongoose.Schema({
   
   eventID:{
    type:mongoose.Schema.Types.ObjectId ,
    ref:'events'
   },userID:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users'
   },erno:{
      type:String
   },username:{
      type:String
   },eventname:{
      type:String
   }
},{timestamps : true})

const evnetJoinModel = new mongoose.model("eventjoin",eventJoin)

module.exports = evnetJoinModel