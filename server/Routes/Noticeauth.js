const express = require("express")
const path = require("path")
const noticeModel = require("../models/Notice")
const route = express.Router()


route.post("/addNotice", async (req, res) => {
   try {
      const { title, content } = req.body
      // return res.status(200).json(req.files)
      let pdf = ""
      if (req.files !== null) {
         const file = req.files.pdf
         pdf = "pdf" + Date.now() + file.name
         file.mv(path.join(path.dirname(__filename), '..', 'public', 'pdf', `${pdf}`), err => {
            if (err) {
               return res.status(400).json("file are not move")
            }
         })
      }

      const result = await noticeModel({ title, content, pdf })
      result.save()
      res.status(200).json(result)
      // const result = await noticeModel()
   } catch (error) {
      res.status(400).json(error)
   }
})

route.get("/downloadNotice/:id", async (req, res) => {
   try {
      const result = await noticeModel.find({ _id: req.params.id }, { pdf: 1, _id: 0 })
      // console.log(result[0])
      res.download(path.join(path.dirname(__filename), '..', 'public', 'pdf', `${result[0].pdf}`))
   } catch (error) {
      res.status(400).json(error)
   }
})

route.get("/allNotice", async (req, res) => {
   try {
      const result = await noticeModel.find().sort({ _id: -1 })
      res.status(200).json(result)
      // const result = await noticeModel()
   } catch (error) {
      res.status(400).json(error)
   }
})
route.delete("/deleteNotice/:id", async (req, res) => {
   try {
      const result = await noticeModel.findByIdAndDelete({ _id: req.params.id })
      res.status(200).json(result)
      // const result = await noticeModel()
   } catch (error) {
      res.status(400).json(error)
   }
})


module.exports = route
