const DiscussionControllers = require("../controllers/DiscussionControllers")
const cheackUser = require("../middlewares/cheackUser")
const express = require("express")
const route = express.Router()

route.post("/AddDiscussion",cheackUser,DiscussionControllers.AddDiscussion)
route.get("/AllDiscussion",DiscussionControllers.AllDiscussion)
route.delete("/deleteDiscussion/:id",DiscussionControllers.deleteDiscussion)
route.post("/AddAnswer",cheackUser,DiscussionControllers.AddAnswer)
route.get("/AllAnswer/:id",DiscussionControllers.AllAnswer)

module.exports = route