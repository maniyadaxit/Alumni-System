const path = require("path")
const galleryModel = require("../models/Gallery")

class GalleryControllers {

   static Add_Gallery = async(req,res) => {
      try{
            const file = req.files.image
            // res.send(file.name)
            const imagename = Date.now()+file.name

            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'gallery', `${imagename}`), err => {
               if (err) {
                   return res.status(400).json("file are not move")
               }
           })
           const user = req.user.id
         //   res.send(user)
            const result = await galleryModel({imageName:imagename,user:user})
            result.save()
            res.status(200).json(result)
      }catch(error){
            res.status(400).json(error)
      }
   }

   static All_Gallery = async(req,res) => {
      try {
         const result = await galleryModel.find()
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

   static Delete_Gallery = async(req,res) =>{
      try {
         // res.send(req.params.id)
         const result = await galleryModel.findByIdAndDelete(req.params.id)
         res.status(200).send(result)
      } catch (error) {
         res.status(400).send(error)
      }
   }

} 

module.exports = GalleryControllers