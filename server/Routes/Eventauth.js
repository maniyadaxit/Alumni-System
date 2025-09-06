const express = require("express")
const {body} = require("express-validator")
const EventController = require("../controllers/EventController")
const cheackUser = require("../middlewares/cheackUser")
const eventModel = require("../models/Events")

const route = express.Router()
// add event
route.post('/addevent',cheackUser,EventController.Add_Event)
// your event
route.get('/yourevent',cheackUser,EventController.Your_Event)
// all event
route.get('/allevent',EventController.All_Event)
// delete event
route.delete('/deleteevent/:id',EventController.Delete_Event)
// user detail
route.get('/userdetail/:id',EventController.View_User_Detail)
// view id with detail event
route.get('/detailevent/:id',EventController.view_id_event)
// join user
route.post('/joinuser',EventController.join_User)
//all join detail
route.get('/alljoin',EventController.all_event_join)
route.get('/eventjoin/:id',EventController.eventjoin)
// active event
route.put('/activeEvent/:id',EventController.Update_Event)
route.get('/paddingEvent',async(req,res)=>{
   try {
      const result = await eventModel.count({status:"in-active"})
      res.status(200).json(result)
   } catch (error) {
      res.status(400).json(error)
      
   }
})
route.get('/acceptEvent',async(req,res)=>{
   try {
      const result = await eventModel.count({status:"active"})
      res.status(200).json(result)
   } catch (error) {
      res.status(400).json(error)
      
   }
})

module.exports = route