const contectModel = require("../models/Contectus")

class ContectControllers{

   static AddContect = async(req,res) =>{
      try {
         const  {name,subject,message,mobileno,email} = req.body
         const result = await contectModel({name,subject,message,mobileno,email})
         result.save()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static AllContect = async(req,res) =>{
      try {
         const result = await contectModel.find()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static DeleteContect = async(req ,res) => {
      try {
         const result = await contectModel.findByIdAndDelete({_id:req.params.id})
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   

}

module.exports = ContectControllers