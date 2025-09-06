const mongoose = require('mongoose')

const FAQSchema  = new mongoose.Schema({
   FAQ:{
      type:String
   },
   FAQanswer:{
      type:String,
      default:""
   }
},{timestamps : true})

const FAQModel = new mongoose.model('FAQ',FAQSchema)

module.exports = FAQModel