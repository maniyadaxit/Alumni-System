const express = require("express")
const MessageModel = require("../models/Message")
const route = express.Router()

// add

route.post("/", async (req, res) => {
   const newMessage = new MessageModel(req.body)
   try{
      const saveMessage = await newMessage.save()
      res.status(200).json(saveMessage)
   }catch(error){
         res.status(500).json(error)
   }
})

// get

route.get("/:conversationId",async(req,res)=>{
   try {
      const messages = await MessageModel.find({
         conversationId:req.params.conversationId
      })
      res.status(200).json(messages)
   } catch (error) {
      
   }
})

module.exports = route