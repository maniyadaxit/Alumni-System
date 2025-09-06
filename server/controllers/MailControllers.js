const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    secure:false,
    auth:{
        user:"maniyadaxit433@gmail.com",
        pass:"Daxit@433"
    }
});

module.exports= transporter