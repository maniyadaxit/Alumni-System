const path = require("path")
const adminModel = require("../models/Admin.js")
const newsModel = require("../models/News.js")
const userModel = require("../models/User.js")



class NewsControllers {
    // add News

    static Add_News = async (req, res) => {
        try {
            // console.log(path.join(path.dirname(__filename), '..','public','images'))
            // let counter = await newsModel.find().countDocuments()

            let { title, description, country, state, city, newsurl, channelname, newsType } = req.body

            if (newsurl === "") {
                newsurl = "News Url are not available"
            }
            if (channelname === "") {
                channelname = "channel name are not available"
            }
            if (newsType === "") {
                newsType = "Other"
            }

            const id = req.user.id
            // res.send(id)

            // res.send(search)
            // return res.status(200).send(counter)
            const news_image = `${req.files.news_image.name}${Date.now()}.jpg`


            // //    file move

            if (req.files === null) {
                return res.status(400).send('file are not upload')
            }
            const file = req.files.news_image;


            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'news', `${news_image}`), err => {
                if (err) {
                    return res.status(400).send(err)
                }
            })

            // find in user data 
            let search = await userModel.find({ _id: id })


            if (search.length > 0) {
                const result = await newsModel({ title, description, country, state, city, news_image, newsurl, channelname, newsType, user: id, name: `${search[0].fname} ${search[0].lname}`, email: search[0].email, userImage: search[0].image })
                result.save()
                return res.status(200).send({ result, message: "successfully send" })
            }
            search = await adminModel.find({ _id: id })
            const result = await newsModel({ title, description, country, state, city, news_image, newsurl, channelname, newsType, user: id, name: search[0].fullname, email: search[0].email, userImage: search[0].image })
            result.save()
            return res.status(200).send({ result, message: "successfully send" })

        } catch (error) {
            return res.status(400).json({ error })
        }
    }

    // Delete news by user

    static Delete_News = async (req, res) => {
        try {
            // res.send(req.params.id)
            const result = await newsModel.findByIdAndDelete(req.params.id)
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)
        }
    }

    static Add_like = async (req, res) => {

        try {
            // return res.status(200).json(req.params.id)
            const featchLike = await newsModel.find({_id:req.params.id})
            const result = await newsModel.findByIdAndUpdate(req.params.id, { Like: featchLike[0].Like+1 })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }

    }
    static Remove_like = async (req, res) => {

        try {
            // return res.status(200).json(req.params.id)
            const featchLike = await newsModel.find({_id:req.params.id})
            const result = await newsModel.findByIdAndUpdate(req.params.id, { Like: featchLike[0].Like-1 })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }

    }
    // persnol news by user

    static Persnol_News = async (req, res) => {
        try {
            // find with id
            const result = await newsModel.find({ user: req.user.id })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }

    }

    // all news for admin

    static All_News = async (req, res) => {
        try {
            const result = await newsModel.find()
            return res.status(200).json(result)
        } catch (error) {
            return res.status(400).json(error)
        }
    }

    // update news by user(potanu j keri shake mate)

    static Update_News = async (req, res) => {
        try {
            const { title, description, country, state, city, news_image, newsurl } = req.body
            const result = await jobModel.findByIdAndUpdate(req.params.id, { title, description, country, state, city, news_image, newsurl })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // view user detail

    static View_User = async (req, res) => {
        try {
            // res.send(req.params.id)
            const result = await userModel.find({_id:req.params.id})
        
            if (result.length > 0) {
                return res.status(200).json(result)
            }
            const results = await adminModel.find({_id:req.params.id})
            res.status(200).send(results)

        } catch (error) {
            res.status(400).send(error)
        }
    }

    // Accept news by admin(in-active --> active)

    static Accept_News = async (req, res) => {
        try {

            const result = await newsModel.findByIdAndUpdate(req.params.id, { status: "active" })
            res.status(200).send(result)

        } catch (error) {
            res.status(400).send(error)
        }
    }

    // view news using id
    static view_News_Using_id = async (req, res) => {
        try {
            const result = await newsModel.findById(req.params.id)
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send({ error })

        }
    }
}

module.exports = NewsControllers