const express = require("express")
const Mailsend = require("../controllers/Mailsend")
const route = express.Router()

route.post("/mail",Mailsend.sendMail)

module.exports = route