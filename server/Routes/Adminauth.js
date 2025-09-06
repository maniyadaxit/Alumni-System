
const express = require("express")
const { body } = require("express-validator")
const AdminControllers = require("../controllers/AdminControllers.")
const route = express.Router()
const cheackUser = require('../middlewares/cheackUser') 

route.post('/singup', [ 
    body('email', 'plz write valid email').isEmail(),
    body('password', 'minimum 8 length are require').isLength({ min: 8 }),
    body('fullname', 'required the fullname').isLength({ min: 1 }),
], AdminControllers.createAdmin)

route.post('/login', [
    body('email', 'plz write valid email').isEmail(),
    body('password', 'password are required').isLength({ min: 1 })
], AdminControllers.loginAdmin)

route.get('/islogin',cheackUser, AdminControllers.isLogin)
route.post('/sendEmail', AdminControllers.sendEmail)
route.get('/yourdetail',cheackUser, AdminControllers.yourdetail)
route.put('/updateAdmin/:id', AdminControllers.updateAdmin)
route.put('/resetpassword', AdminControllers.resetpassword)
// route.put('/update/:id',cheackUser,[
//     body('password', 'minimum 8 length are require').isLength({ min: 8 }),
//     body('fullname', 'required the fullname').isLength({ min: 1 }),
// ],AdminControllers.updateAdmin)


route.delete('/delete/:id',AdminControllers.deleteAdmin)

route.get('/showAdmin',AdminControllers.showAdmin)
route.get('/findAdminUsingId/:id',AdminControllers.findAdminUsingId)




module.exports = route

