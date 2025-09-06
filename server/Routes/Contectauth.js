const express=  require("express")
const ContectControllers = require("../controllers/ContectControllers")
const route = express.Router()

route.post('/addcontect',ContectControllers.AddContect)
route.get('/allcontect',ContectControllers.AllContect)
route.delete('/deleteContect/:id',ContectControllers.DeleteContect)

module.exports = route