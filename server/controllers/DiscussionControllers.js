const adminModel = require("../models/Admin")
const discussionModel = require("../models/Discussion")
const discussionansModel = require("../models/Discussionans")
const userModel = require("../models/User")
const twilio = require('twilio')
const fast2sms =  require("fast-two-sms")

class DiscussionControllers {

   static AddDiscussion = async (req, res) => {
      try {
         // return res.send(req.user.id)
         const users = await userModel.find({ _id: req.user.id })
         const { type, topictitle, describetopic } = req.body
         if (users.length > 0) {
            const result = await discussionModel({ questiontype: type, questiontitle: topictitle, describetopic: describetopic, user: users[0]._id, username: users[0].fname + " " + users[0].lname, userimage: users[0].image,pno:users[0].pno })
            result.save()
            return res.status(200).json(result)
         }
         const admin = await adminModel.find({ _id: req.user.id })
         const result = await discussionModel({ questiontype: type, questiontitle: topictitle, describetopic: describetopic, user: admin[0]._id, username: admin[0].fullname, userimage: admin[0].image,pno:admin[0].pno })
         result.save()
         return res.status(200).json(result)

      } catch (error) {
         res.status(400).json(error)
      }
   }

   static AllDiscussion = async (req, res) => {
      try {
         const result = await discussionModel.find()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

// e21bda10c45e0945bc64021eeace254b

   static AddAnswer = async (req, res) => {
      try {
         const { value, id } = req.body
         const { answer } = value
         // res.status(200).json(value) 
         // const {answer} = req.body
         const users = await userModel.find({ _id: req.user.id })
         // res.status(200).json(answer)
         const result2 = await discussionModel.find({discussion:id})
         const result = await discussionansModel({ user: users[0]._id, userimage: users[0].image, username: users[0].fname + " " + users[0].lname, answer: answer, discussion: id })
         // var client = new twilio("authToken:e21bda10c45e0945bc64021eeace254b")
         // client.message.create({
         //    to:'+917383172646',
         //    from:'+16304267680',
         //    body:`Hello  add answer`
         // })

         // fast2sms.sendMessage({authorization:"xWdtjbOR04y8euNKvs7GUmkznoI6CrqHlXpQ9BchSYZJ3a2FAMU7Eh0lKdBrLmJYOWM5Q1y9pGR24Zta",message:`in discussion answer add by ${users[0].fname + " " + users[0].lname}`,numbers:[result2[0].pno]})

         result.save()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static AllAnswer = async (req, res) => {
      try {

         const result = await discussionansModel.find({ discussion: req.params.id })
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static deleteDiscussion = async (req, res) => {
      try {
         const user = await discussionansModel.deleteMany({ discussion: req.params.id })
         const result = await discussionModel.findByIdAndDelete({ _id: req.params.id })
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }
}

module.exports = DiscussionControllers