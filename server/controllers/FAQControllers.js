const FAQModel = require("../models/FAQ")

class FAQControllers  {

   static DeleteFaq = async(req,res) => {
      try {
         const result = await FAQModel.findByIdAndDelete(req.params.id)
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static AddFaq = async(req,res) => {
      try {
         // console.log()
         // return res.status(200).json(req.body)
         const result = await FAQModel({FAQ:req.body.FAQ})
         result.save()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   } 

   static AllFaq = async(req,res) => {
      try {
         const result = await FAQModel.find()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(result)
      }
   }

   static AddAnswer = async(req,res) => {
      try {
         // return res.status(200).json(req.params.id)
         const result = await FAQModel.findByIdAndUpdate(req.params.id,{FAQanswer:req.body.FAQanswer})
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }


}


module.exports = FAQControllers