const adminModel = require("../models/Admin")
const eventModel = require("../models/Events")
const userModel = require("../models/User")
const eventJoinModel = require("../models/EventJoin")
const path = require("path")


class EventController {

    static eventjoin = async (req,res) => {
        try {
            // console.log(req.body)
            const result = await eventJoinModel.find({eventID:req.params.id})
            // console.log(result)
            res.status(200).json(result)
        } catch (error) {
            console.log(error)
            res.status(400).json(error)
        }
    }

    // add event
    static Add_Event = async (req, res) => {
        // res.status(200).json(req.body)
        try {
            const { eventtitle,eventdate,description,country,state,city,url } = req.body
            const file = req.files.image
            const image = Date.now()+file.name


            // file mv
            
            if (req.files === null) {
                return res.status(400).send('file are not upload')
            }
            // return res.status(200).json(file)
            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'events', `${image}`), err => {
                if (err) {
                    return res.status(400).json("file are not move")
                }
            })
            
            // return res.status(200).json("ohk")
         
            const find = await userModel.findById(req.user.id)
            // return res.status(200).json(find._id)
            if (find) {
                // res.status(200).send("im come")
                const result = await eventModel({ eventtitle,eventdate,description,country,state,city,image,url,username:`${find.fname} ${find.lname}`,erno:find.erno,userimage:find.image,useremail:find.email, user: req.user.id })
                result.save()
                return res.status(200).json(result)
            }
            const find2 = await adminModel.findById(req.user.id)
            const status = "active"
            const result = await eventModel({  eventtitle,eventdate,description,country,state,city,image,url,username:`${find2.fullname}`,userimage:find2.image,status,useremail:find2.email, user: req.user.id })
            result.save()
            res.status(200).json(result)

        } catch (error) {
            res.status(400).json("error hain")
        }
    }

    // view your Event created by user
    static Your_Event = async (req, res) => {
        try {
            // res.send(req.user)
            const result = await eventModel.find({ user: req.user.id })
            res.status(200).send(result)
        } catch (error) {
            res.send(error)
        }
    }
    
    // view all Event for admin with 
    static All_Event = async (req, res) => {
        try {
            const result = await eventModel.find()
            res.status(200).json(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    
    // delete Event
    static Delete_Event = async(req, res) => {
        try {
            const result = await eventModel.findByIdAndDelete(req.params.id)
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }    

    // update Event
    static Update_Event = async(req, res) => {
        try {
            const result = await eventModel.findByIdAndUpdate(req.params.id, req.body)
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // Update Event Join
    static Update_Event_Join = async(req, res) => {
        try {
            const result = await eventModel.findByIdAndUpdate(req.params.id, { eventJoin: "Yes" })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // Active Event Join by admin (in-active --> active)
    static Update_Event = async(req, res) => {
        try {
            const result = await eventModel.findByIdAndUpdate(req.params.id, { status: "active" })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // see user detail
    static View_User_Detail = async(req, res) => {
        try {
            // res.send(req.params.id)
            const result = await userModel.find({_id:req.params.id})

            if(result.length > 0)
            {

                // const userdetail = await userModel.findById({_id:result.user})
                return res.status(200).json(result)
            }
            const results = await adminModel.find({_id:req.params.id})
            // res.send(userdetail)
            res.status(200).json(results)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // view single event
    static view_id_event = async(req,res) =>{
        try {
            // res.status(200).json(req.params.id)
            const result = await eventModel.findById(req.params.id)
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)
        }

    }
    // join user in event
    static join_User = async(req,res) =>{
        try{
            const {eventID, userID, username,erno,eventname} = req.body
            // console.log(eventID, userID, username,erno,eventname)

            const result = await eventJoinModel({eventID,userID, username,erno,eventname})
            // console.log(result)
            result.save()
            res.status(200).json(result)
        }catch(error){
            res.status(400).send(error)
        }
    }

    // eventjoindetail
    static all_event_join = async(req,res) =>{
        try {
            const alldetail =[]
            const find = async(id) =>{
              try {
                const result2 = await eventModel.findById(id)
                alldetail.push(result2)
                console.log(alldetail)
              } catch (error) {
                  res.staus(400).send(error)
              }
            }
            // res.send("come")
            const result = await eventJoinModel.find({},{eventID:1,_id:0})
            result.map(value => {
                find(value.eventID)
            });
            res.status(200).json(alldetail)
        } catch (error) {
                res.status(400).json(error)
        }
    }
}

module.exports = EventController