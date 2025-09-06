const express = require("express")
const JobControllers = require("../controllers/JobControllers")
const cheackUser = require("../middlewares/cheackUser")
const route = express.Router()
const date = Date

// add job
route.post('/addJob',cheackUser,JobControllers.addJob)

// delete Job
route.delete("/deletejob/:id",JobControllers.deleteJob)

// persnol jobs
route.get("/yourjob",cheackUser,JobControllers.persnolJob)

// update job
route.put("/updatejob/:id",cheackUser,JobControllers.updateJob)

// view detail by admin
route.get("/viewuser/:id",JobControllers.viewUser)

// all job
route.get("/alljob",JobControllers.allJob)

// find by id
route.get("/findJobById/:id",JobControllers.findJobById)

module.exports = route