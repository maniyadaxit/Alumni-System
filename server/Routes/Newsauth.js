const express = require("express")
const NewsControllers = require("../controllers/NewsControllers")
const route = express.Router()
const cheackUser = require("../middlewares/cheackUser")

// add news
route.post('/addNews',cheackUser,NewsControllers.Add_News)

// delete news
route.delete("/deletenews/:id",NewsControllers.Delete_News)

// persnol news
route.get("/yournews",cheackUser,NewsControllers.Persnol_News)

// update news
route.put("/updatenews/:id",cheackUser,NewsControllers.Update_News)

// view detail by admin
route.get("/viewuser/:id",NewsControllers.View_User)

// all news
route.get("/allnews",NewsControllers.All_News)

// view single news
route.get("/detailnews/:id",NewsControllers.view_News_Using_id)

//add like 
route.get("/Addlike/:id",NewsControllers.Add_like)

//remove like 
route.get("/Removelike/:id",NewsControllers.Remove_like)



module.exports = route