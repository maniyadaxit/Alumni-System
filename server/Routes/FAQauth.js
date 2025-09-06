const express = require("express")
const FAQControllers = require("../controllers/FAQControllers")
const FAQModel = require("../models/FAQ")

const route = express.Router()

route.post("/addfaq",FAQControllers.AddFaq)
route.get("/allfaq",FAQControllers.AllFaq)
route.put("/addanswer/:id",FAQControllers.AddAnswer)
route.put("/deletefaq/:id",FAQControllers.DeleteFaq)
route.get("/paddingEvent",async(req,res)=>{
   try {
      const result = await FAQModel.count({FAQanswer:""})
      res.status(200).json(result)
   } catch (error) {
      res.status(200).json(error)
   }
})
route.get("/acceptEvent",async(req,res)=>{
   try {
      const result = await FAQModel.count({FAQanswer:{$ne:""}})
      res.status(200).json(result)
   } catch (error) {
      res.status(200).json(error)
   }
})

module.exports = route