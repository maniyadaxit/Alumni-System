const express = require("express")
const path = require("path")
const route = express.Router()
const aboutSpeechModel = require("../models/Aboutspeech")
// add

route.post("/addSpeech",async(req,res)=>{
   try {
      const {name,profession,speech} = req.body
      const file = req.files.image
      const image = Date.now()+file.name
      file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'speech', `${image}`), err => {
         if (err) {
             return res.status(400).json("file are not move")
         }
     })
      const result = await aboutSpeechModel({name,profession,speech,image})
      result.save()
      res.status(200).json(result)
   } catch (error) {
      res.status(400).json(error)
   }
})


route.get("/allSpeech",async(req,res)=>{
   try {
      const result = await aboutSpeechModel.find()
      res.status(200).json(result)
   } catch (error) {
      res.status(400).json(error)
   }
})

route.delete("/deleteSpeech/:id",async(req,res)=>{
   try {
      const result = await aboutSpeechModel.findByIdAndDelete(req.params.id)
      res.status(200).json(result)
   } catch (error) {
      res.status(400).json(error)
   }
})

module.exports = route