const express = require("express")
const PollControllers = require("../controllers/PollControllers")
const route = express.Router()

route.post('/addPoll',PollControllers.AddPoll)
route.get('/allPoll',PollControllers.AllPoll)
route.get('/findOne/:id',PollControllers.FindOne)
route.put('/option1/:id',PollControllers.Ans1)
route.put('/option2/:id',PollControllers.Ans2)
route.put('/option3/:id',PollControllers.Ans3)
route.put('/option4/:id',PollControllers.Ans4)
route.delete('/deleteOne/:id',PollControllers.deletePoll)

module.exports = route