const mongoose = require("mongoose")

const noticeSchema = new mongoose.Schema({

   title: {
      type: String,

   },
   content: {
      type: String,
 
   },
   pdf: {
      type: String,
      default:''
   }

}, { timestamps: true })

const noticeModel = new mongoose.model('Notice', noticeSchema)

module.exports = noticeModel