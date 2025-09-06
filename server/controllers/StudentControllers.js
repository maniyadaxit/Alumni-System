const userModel = require("../models/User")
const jobModel = require("../models/Job")
const { body, validationResult } = require('express-validator')
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const jwt_secrect = "imdaxit"
const transporter = require('./MailControllers')
const path = require('path')
const newsModel = require("../models/News")
const eventModel = require("../models/Events")
const discussionModel = require("../models/Discussion")
const discussionansModel = require("../models/Discussionans")
const ConversationModel = require("../models/Conversation")
const MessageModel = require("../models/Message")


class StudentControllers {


    static resetpassword = async (req, res) => {
        try {
            const result2 = await userModel.find({ email: req.body.email })
            if (result2.length <= 0)
                return res.status(400).json(error)
            const hashpassword = await bcrypt.hash(req.body.password, 10)
            // res.status(200).json(hashpassword)
            const result = await userModel.findByIdAndUpdate(result2[0]._id, { password: hashpassword })
            res.status(200).json({ result })

        } catch (error) {
            res.status(400).json(error)
        }
    }
    static sendEmail = async (req, res) => {
        try {
            const mailOptions = {
                from: "maniyadaxit433@gmail.com",
                to: req.body.email,
                subject: "Alumni reset password",
                text: `Hello student,\n\nclick this link and reset your password...\n\n http://localhost:3001/resetpassword `
            }

            // mail send
            transporter.sendMail(mailOptions, function (err, info) {
                if (err) {
                    return res.status(400).json(err)
                } else {
                    return res.status(200).json(info.response)
                }
            })
        } catch (error) {
            res.status(400).json(error)
        }
    }

    static blockUser = async (req, res) => {
        try {
            const result = await userModel.findByIdAndUpdate(req.params.id, { ban: req.body.ban })
            // console.log(req.body)
            res.status(200).json(result)
            showAllUser()
        } catch (error) {
            res.status(400).json(error)

        }
    }

    static userdetailforcopy = async (req, res) => {
        try {
            const result = await userModel.find({}, { image: 0, status: 0, catagory: 0, createdAt: 0, updatedAt: 0, __v: 0, hideEmail: 0, hidePhone: 0, ban: 0, password: 0, _id: 0 })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }
    }

    static hideDetail = async (req, res) => {
        try {
            const { hideemail, hidephone } = req.body
            const result = await userModel.findByIdAndUpdate(req.params.id, { hideEmail: hideemail, hidePhone: hidephone })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }
    }

    static isLogin = async (req, res) => {
        try {
            // return res.status(200).json(req.user)
            const result = await userModel.find({ _id: req.user.id })
            // console.log(result)
            if (result.length > 0) {
                return res.status(200).send("no")
            }
            res.status(200).send("yes")

        } catch (error) {
            res.status(400).send("error")
        }
    }

    static createUser = async (req, res) => {
        try {
            // console.log(req.body)
            // console.log(req.files.image.name)
            // res.send(req.body)
            const { fname, lname, gender, email, erno, passyear, depertment, platform, workexp, companyname, city, pno, password } = req.body
            const image = `${erno}.jpg`
            // console.log(image);

            const error = validationResult(req)
            if (error.isEmpty() === false) {
                return res.status(400).json({ error: error.array() })
            }
            // find the data
            const search = await userModel.find({ email: req.body.email })
            // res.send(search.length)
            if (search.length > 0) {
                return res.status(400).json({ error: "Please try another email" })
            }
            // hash password
            const hashpassword = await bcrypt.hash(password, 10)
            // enter the data


            const result = await userModel({ fname, lname, gender, email, erno, passyear, depertment, platform, workexp, companyname, city, pno, image, password: hashpassword })
            result.save()

            // mail
            const mailOptions = {
                from: "maniyadaxit433@gmail.com",
                to: req.body.email,
                subject: "Alumni SignUp",
                text: `mr/mrs/miss ${result.lname}\n\nWe are active your account with in 24 hours \n\n\nThankYou For Join Us `
            }

            // mail send
            transporter.sendMail(mailOptions, function (err, info) {
                if (err) {
                    return res.status(400).send(err)
                } else {
                    console.log("Email has been sent", info.response)
                }
            })

            //  jwt token
            const data = {
                user: {
                    id: result._id
                }
            }
            const authtoken = await jwt.sign(data, jwt_secrect)

            // file move
            if (req.files === null) {
                return res.status(400).send('file are not upload')
            }
            const file = req.files.image;


            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'user', `${image}`), err => {
                if (err) {
                    return res.status(400).send(err)
                }
            })

            res.status(200).send({ authtoken })




        } catch (error) {
            res.status(400).send(error)
        }
    }

    // login user

    static loginUser = async (req, res) => {

        try {
            const { email, password } = req.body
            // find
            const result = await userModel.find({ email })

            // res.status(200).send(result)

            if (result.length === 0) {
                return res.status(200).json({ error: "This email are not available" })
            }

            // res.send(result)
            const passwordCompare = await bcrypt.compare(password, result[0].password)
            if (!passwordCompare) {
                return res.status(200).json({ error: "Please try with valid user" })
            }

            // active or in-active match
            if (result[0].status === 'in-active') {
                return res.status(200).json({ error: "Your account are not active pleaase wait 24hour" })
            }

            // jwt token
            const data = {
                user: {
                    id: result[0]._id
                }
            }

            const authtoken = await jwt.sign(data, jwt_secrect)
            res.status(200).send({ authtoken })
        } catch (error) {
            res.status(400).send(error)
        }

    }

    // update user

    static updateUser = async (req, res) => {
        try {

            // res.status(200).json(req.files)
            const { city, companyname, oldpassword, password, platform, pno } = req.body
            const id = req.params.id

            // // find
            const search = await userModel.find({ _id: id })
            // const user = search[0]
            // console.log(user)
            // res.status(200).json(search)
            if (search.length <= 0) {
                // res.send(search)
                return res.status(400).json("user not found")

            }

            if (req.files !== null) {
                // return res.status(200).json("ohk")
                const file = req.files.image
                const image = Date.now() + file.name
                file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'user', `${image}`), err => {
                    if (err) {
                        return res.status(400).json("file are not move")
                    }
                })
                const result = await userModel.findByIdAndUpdate(req.params.id, { image })
            }


            if (oldpassword !== "") {

                const passwordCompare = await bcrypt.compare(oldpassword, search[0].password)
                // console.log(passwordCompare)
                if (!passwordCompare) {
                    return res.status(400).json('plz try with valid user')
                }


                // hash password
                const hashpassword = await bcrypt.hash(password, 10)

                // // update
                const result = await userModel.findByIdAndUpdate(id, { password: hashpassword })
                // res.status(200).send(result)
            }

            if (city !== "") {
                const result = await userModel.findByIdAndUpdate(id, { city: city })
            }
            if (companyname !== "") {
                const result = await userModel.findByIdAndUpdate(id, { companyname: companyname })
            }
            if (platform !== "") {
                const result = await userModel.findByIdAndUpdate(id, { platform: platform })
            }
            if (pno !== "") {
                const result = await userModel.findByIdAndUpdate(id, { pno: pno })
            }
            res.status(200).send(" update successfully")
        } catch (error) {
            res.status(400).json(error)
        }
    }

    // delete user

    static deleteUser = async (req, res) => {
        try {
            // if (req.params.id !== req.user.id) {
            //     return res.status(400).send("not authenticate user")
            // }
            // console.log(req.params.id)
            await jobModel.deleteMany({ user: req.params.id })
            await newsModel.deleteMany({ user: req.params.id })
            await eventModel.deleteMany({ user: req.params.id })
            const result5 = await discussionModel.find({ user: req.params.id })
            await discussionModel.deleteMany({ user: req.params.id })
            await discussionansModel.deleteMany({ discussion: result5[0]?._id })
            const result = await userModel.findByIdAndDelete(req.params.id)
            const result7 = await ConversationModel.find({ members: { $in: [req.params.id] } });
            // // console.log(result7)
            await MessageModel.deleteMany({ conversationId: result7[0]._id })
            await ConversationModel.deleteMany({ members: { $in: [req.params.id] } })
            res.status(200).json("done")
        } catch (error) {
            res.status(400).send("not delete")
        }
    }
    static deletePandingUser = async (req, res) => {
        try {
            
            const result = await userModel.findByIdAndDelete(req.params.id)
            res.status(200).json("done")
        } catch (error) {
            res.status(400).send("not delete")
        }
    }

    // in-active to active
    static updateUserStatus = async (req, res) => {
        try {
            // res.send(req.params.id)
            // const user = await userModel.findById(req.params.id)
            // res.send(user)
            const result = await userModel.findByIdAndUpdate(req.params.id, { status: "active" })
            res.status(200).send(result)
            const mailOptions = {
                from: "maniyadaxit433@gmail.com",
                to: result.email,
                subject: "Alumni Active Account",
                text: "We are active your account \n thank you for join us"
            }
            transporter.sendMail(mailOptions, function (err, info) {
                if (err) {
                    console.log(err)
                } else {
                    console.log("Email has been sent", info.response)
                }
            })

        } catch (error) {
            res.status(400).send(error)
        }
    }

    // show all user
    static showAllUser = async (req, res) => {
        try {
            const result = await userModel.find({}, { password: 0 })
            res.status(200).json(result)
        } catch (error) {
            res.send(error)
        }
    }
    // show all userid
    static showAllUserId = async (req, res) => {
        try {
            const result = await userModel.find({})
            res.status(200).json(result)
        } catch (error) {
            res.send(error)
        }
    }

    static showUser = async (req, res) => {
        try {
            const id = req.user.id
            const result = await userModel.findById(id)
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }
    }

    static findUserUsingId = async (req, res) => {
        try {
            const result = await userModel.find({ _id: req.params.id })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)
        }
    }


}

module.exports = StudentControllers