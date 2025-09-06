
const express = require("express")
const CommitteControllers = require("../controllers/CommitteControllers")
const route = express.Router()

route.post("/addCommitte",CommitteControllers.AddCommitte)
route.get("/allCommitte",CommitteControllers.AllCommitte)
route.delete("/deleteCommitte/:id",CommitteControllers.DeleteCommitte)

module.exports = route