const express = require("express")
const { body } = require("express-validator")
const AdminControllers = require("../controllers/AdminControllers.")
const StudentControllers = require("../controllers/StudentControllers")
const route = express.Router()
const cheackUser = require("../middlewares/cheackUser")
const userModel = require("../models/User")

route.post('/signup', [
    body('email', 'plz write valid email').isEmail(),
    body('password', 'minimum 8 length are require').isLength({ min: 8 }),
    body('pno', 'minimum 10 digit are require').isLength({ min: 10, max: 10 }),
    body('fname', 'required the Fname').isLength({ min: 1 }),
    body('lname', 'required the Lname').isLength({ min: 1 }),
], StudentControllers.createUser)
route.post('/loginuser', StudentControllers.loginUser)
route.put('/updateuser/:id', StudentControllers.updateUser)
route.delete('/deleteuser/:id', StudentControllers.deleteUser)
route.delete('/deletePandingUser/:id', StudentControllers.deletePandingUser)
route.post('/sendEmail', StudentControllers.sendEmail)
route.put('/resetpassword', StudentControllers.resetpassword)
route.put('/updateuserstatus/:id', StudentControllers.updateUserStatus)
route.get('/showadmins', cheackUser, AdminControllers.showAdmin)
route.get('/showusers', StudentControllers.showAllUser)
route.get('/showusersId', StudentControllers.showAllUserId)
route.get('/user', cheackUser, StudentControllers.showUser)
route.get('/findUserUsingId/:id',StudentControllers.findUserUsingId)
route.get('/islogin',cheackUser, StudentControllers.isLogin)
route.put('/hideDetail/:id', StudentControllers.hideDetail)
route.get('/userdetailforcopy', StudentControllers.userdetailforcopy)
route.put('/blockUser/:id', StudentControllers.blockUser)
route.get('/paddingUser', async(req,res)=>{
    try {
        const result = await userModel.count({status:"in-active"})
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json(error)
        
    }
})
route.get('/acceptUser', async(req,res)=>{
    try {
        const result = await userModel.count({status:"active"})
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json(error)
        
    }
})

module.exports = route

