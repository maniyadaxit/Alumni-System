const path = require("path")
const committeModel = require("../models/Committe")


class CommitteControllers{

   static AddCommitte = async(req,res) => {
         try {
            const {post , teachername} = req.body
            const file = req.files.image
            const image = Date.now()+file.name

            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'committe', `${image}`), err => {
               if (err) {
                   return res.status(400).json("file are not move")
               }
           })

           const result = await committeModel({post , teachername , image})
           result.save()
           res.status(200).json(result)
               // const result = 
         } catch (error) {
            res.status(400).json(error)
         }
   } 

   static AllCommitte = async(req,res) =>{
      try {
            const result = await committeModel.find()
            res.status(200).json(result)
      } catch (error) {
            res.status(400).json(error)
      }
   }

   static DeleteCommitte = async(req,res) => {
      try {
         
         const result = await committeModel.findByIdAndDelete(req.params.id)
         res.status(200).json(result)
      } catch (error) {
         res.status(400).json(error)
      }
   }

}

module.exports = CommitteControllers