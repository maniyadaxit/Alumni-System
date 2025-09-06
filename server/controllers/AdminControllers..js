const adminModel = require("../models/Admin")
const { body, validationResult } = require('express-validator')
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const path = require("path")
const userModel = require("../models/User")
const { rmSync } = require("fs")
const jwt_secrect = "imdaxit"
const transporter = require('./MailControllers')

class AdminControllers {

    static sendEmail = async (req, res) => {
        try {
            // mail send
            let info = await transporter.sendMail({
                from: "maniyadaxit433@gmail.com",
                to: req.body.email,
                subject: "Admin reset password",
                html: `<h1>Hello Admins,</h1><p>click  link and reset password...</p>http://localhost:3000/resetpassword`
                
            }, function (err, info) {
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

    static resetpassword = async (req, res) => {
        try {
            const result2 = await adminModel.find({ email: req.body.email })
            if (result2.length <= 0)
                return res.status(400).json(error)
            const hashpassword = await bcrypt.hash(req.body.password, 10)
            // res.status(200).json(hashpassword)
            const result = await adminModel.findByIdAndUpdate(result2[0]._id, { password: hashpassword })
            res.status(200).json({ result })

        } catch (error) {
            res.status(400).json(error)
        }
    }

    static yourdetail = async (req, res) => {
        try {
            const result = await adminModel.find({ _id: req.user.id })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)

        }
    }
    // isLogin
    static isLogin = async (req, res) => {
        try {
            const result = await adminModel.find({ _id: req.user.id })
            // return res.status(200).json(result)

            if (result.length > 0) {
                return res.status(200).send("no")
            }
            res.status(200).send("yes")
        } catch (error) {
            res.status(400).json(error)

        }
    }

    // create Admin

    static createAdmin = async (req, res) => {
        try {
            // const {}
            // res.send(req.files.image)
            const { fullname, email, password } = req.body
            const file = req.files.image
            const image = 'ADMIN' + Date.now() + file.name
            const error = validationResult(req)
            if (error.isEmpty() === false) {
                return res.status(400).json({ error: error.array() })
            }
            const search = await adminModel.find({ email: email })
            if (search.length > 0) {
                return res.status(400).json({ error: "Please try another email" })
            }
            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'user', `${image}`), err => {
                if (err) {
                    return res.status(400).json("file are not move")
                }
            })
            const hashpassword = await bcrypt.hash(password, 10)
            const result = await adminModel({ fullname, email, password: hashpassword, image })
            result.save()
            res.status(200).json({ result })
        } catch (error) {
            res.json(error)
        }
    }

    // login Admin

    static loginAdmin = async (req, res) => {
        try {
            const error = validationResult(req)
            if (error.isEmpty() === false) {
                return res.status(400).json({ error: error.array() })
            }
            const result = await adminModel.find({ email: req.body.email })
            if (result.length === 0) {
                return res.status(400).send("email are not found")
            }


            const passwordCompare = await bcrypt.compare(req.body.password, result[0].password)
            if (!passwordCompare) {
                return res.status(400).send("plz try only valid user")
            }
            const data = {
                user: {
                    id: result[0]._id
                }
            }
            const token = await jwt.sign(data, jwt_secrect)
            res.status(200).json(token)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // update Admin

    static updateAdmin = async (req, res) => {
        try {
            // const error = validationResult(req)
            const id = req.params.id
            // if (error.isEmpty() === false) {
            // return res.status(400).json({ error: error.array() })
            // }
            const { oldpassword, newpassword } = req.body
            // return res.status(200).json(req.files)

            if (req.files !== null) {
                res.status(200).send("hiii")
                const file = req.files.image
                const image = 'ADMIN' + Date.now() + file.name
                file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'user', `${image}`), err => {
                    if (err) {
                        return res.status(400).json("file are not move")
                    }
                })
                const result = await adminModel.findByIdAndUpdate(req.params.id, { image })
            }

            // return res.status(200).json("done")
            // find
            if (oldpassword !== "") {
                const search = await adminModel.find({ _id: id })
                // return res.status(200).json(search.length)
                if (search.length > 0) {
                    // console.log(search[0].password)
                    // return ret.status(200).json(search.password)
                    const passwordCompare = await bcrypt.compare(oldpassword, search[0].password)
                    // console.log(passwordCompare)
                    if (!passwordCompare) {
                        return res.status(400).json('plz try with valid user')
                    }
                }


                // hash password
                const hashpassword = await bcrypt.hash(newpassword, 10)

                // // update
                const result = await adminModel.findByIdAndUpdate(id, { password: hashpassword })
                // res.status(200).send(result)
                return res.status(200).json("Password Update successfully")
            }
            res.status(200).send("image update successfully")
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // delete Admin
    static deleteAdmin = async (req, res) => {
        try {

            const result = await adminModel.findByIdAndDelete(req.params.id)
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // show all Admin

    static showAdmin = async (req, res) => {
        try {
            const result = await adminModel.find()
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)
        }
    }
    // find admin using id
    static findAdminUsingId = async (req, res) => {
        try {
            // console.log(req.body)
            // res.send(req.params.id)
            const result = await adminModel.find({ _id: req.params.id })
            res.status(200).json(result)
        } catch (error) {
            res.status(400).json(error)
        }
    }

}

module.exports = AdminControllers