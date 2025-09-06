const express = require("express")
const ConversationModel = require("../models/Conversation")
const route = express.Router()

// new convarsation

route.post("/", async (req, res) => {
   try {
      const result = await ConversationModel.find({
         members: { $all: [req.body.senderId, req.body.receiverId] },
      })
      if (result.length > 0) {
         return res.status(400).json("alerady exist")
      }
      const newConversation = new ConversationModel({
         members: [req.body.senderId, req.body.receiverId],
      })
      const saveConversation = await newConversation.save()
      res.status(200).json(saveConversation)
   } catch (error) {
      res.status(500).json(error)
   }
})

// get conv of user

route.get("/:userId", async (req, res) => {
   try {
      const conversation = await ConversationModel.find({
         members: { $in: [req.params.userId] },
      });
      res.status(200).json(conversation)
   } catch (error) {
      res.status(500).json(error)
   }
})

module.exports = route