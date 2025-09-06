const pollModel = require("../models/Poll")
const fast2sms =  require("fast-two-sms")
const userModel = require("../models/User")


class PollControllers {

   static AddPoll = async (req, res) => {
      try {
         const result2 = await userModel.find({},{pno:1,_id:0})
         console.log(result2)
         let pno = []
         result2.map((value)=>{
            pno.push(value.pno)
         })
         const { polltitle, option1, option2, option3, option4 } = req.body
         let obj = []
         if (option1 !== "") {
            obj.push(option1)
         }
         if (option2 !== "") {
            obj.push(option2)
         }
         if (option3 !== "") {
            obj.push(option3)
         }
         if (option4 !== "") {
            obj.push(option4)
         }
         const result = await pollModel({ polltitle, option: obj })
         result.save()
         // fast2sms.sendMessage({authorization:"xWdtjbOR04y8euNKvs7GUmkznoI6CrqHlXpQ9BchSYZJ3a2FAMU7Eh0lKdBrLmJYOWM5Q1y9pGR24Zta",message:`Hello alumni's admin add poll so plz give answer `,numbers:[pno]})
         
         return res.status(200).json(result)
      } catch (error) {
         res.stauts(400).json(error)
      }
   }

   static AllPoll = async (req, res) => {
      try {
         const result = await pollModel.find()
         res.status(200).json(result)
      } catch (error) {
         console.log(error)
      }
   }

   static Ans1 = async (req, res) => {
      try {
         const pollAns = await pollModel.find({ _id: req.params.id })
         // console.log(pollAns[0])
         // res.status(200).json(pollAns)
         const result = await pollModel.findByIdAndUpdate(req.params.id, { AllAns: pollAns[0].AllAns+1, Ans1: pollAns[0].Ans1+1 },{new:true})
         res.status(200).json(result)
         // res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }
   static Ans2 = async (req, res) => {
      try {
         const pollAns = await pollModel.find({ _id: req.params.id })
         
         // res.status(200).json(pollAns)
         const result = await pollModel.findByIdAndUpdate(req.params.id,{ AllAns: pollAns[0].AllAns+1, Ans2: pollAns[0].Ans2+1 },{new:true})
         res.status(200).json(result)
         // res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }
   static Ans3 = async (req, res) => {
      try {
         const pollAns = await pollModel.find({ _id: req.params.id })
         // res.status(200).json(pollAns)
         const result = await pollModel.findByIdAndUpdate(req.params.id, { AllAns: pollAns[0].AllAns+1, Ans3: pollAns[0].Ans3+1 },{new:true})
         res.status(200).json(result)
         // res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }
   static Ans4 = async (req, res) => {
      try {
         const pollAns = await pollModel.find({ _id: req.params.id })
         // res.status(200).json(pollAns)
         const result = await pollModel.findByIdAndUpdate(req.params.id,{AllAns:pollAns[0].AllAns+1,Ans1:pollAns[0].Ans4+1},{new:true})
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }
   static FindOne = async(req,res) => {
      try {
         const result = await pollModel.find({_id:req.params.id})
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
         
      }
   }

   static deletePoll = async(req,res) => {
      try {
         const result = await pollModel.findByIdAndDelete(req.params.id)
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }


}

module.exports = PollControllers