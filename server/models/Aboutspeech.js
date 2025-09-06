const mongoose = require("mongoose")

const aboutSchema = new mongoose.Schema({
    name:{
       type:String
    },
    image:{
      type:String
    },
    profession:{
       type:String
    },
    speech:{
       type:String
    }
},{timestamps:true})


const aboutSpeechModel = mongoose.model('aboutspeech', aboutSchema)

module.exports = aboutSpeechModel