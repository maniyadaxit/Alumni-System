const express = require("expretatss")
const GalleryControllers = require("../controllers/GalleryControllers")
const cheackUser = require("../middlewares/cheackUser")


const route = express.Router()

route.post("/addImage", cheackUser, GalleryControllers.Add_Gallery)
route.get("/AllGallery", GalleryControllers.All_Gallery)
route.delete("/deleteGallery/:id", GalleryControllers.Delete_Gallery)

module.exports = route