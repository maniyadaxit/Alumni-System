const mongoose = require("mongoose")


const pollSchema = new mongoose.Schema({
   polltitle : {
      type : String,
      require:true
   },
   option:{
      type:Object,
      require:true
   },
   AllAns:{
      type:Number,
      default:0
   },
   Ans1:{
      type:Number,
      default:0
   },
   Ans2:{
      type:Number,default:0
   },
   Ans3:{
      type:Number,default:0
   },
   Ans4:{
      type:Number,default:0
   }
},{timestamps : true})

const pollModel = new mongoose.model("poll",pollSchema)

module.exports = pollModel