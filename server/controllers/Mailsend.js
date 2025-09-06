// const { response } = require("express")
const transporter = require("./MailControllers")

class Mailsend {

   static sendMail = async (req, res) => {
      try {
         // console.log(req.body)
         const { name, email, reply } = req.body
         const mailOptions = {
            from: "maniyadaxit433@gmail.com",
            to: email,
            subject: "Alumni SignUp",
            text: `mr/mrs/miss ${name}\n\n${reply}\n\n\nThankYou For Contect Us `
         }

         transporter.sendMail(mailOptions, function (err, info) {
            if (err) {
               return res.status(400).json(err)
            }
            else {
               return res.status(200).json("Successfully Send...")
            }

         })
          res.status(200).json("ohk")
      } catch (error) {
         res.status(400).json(error)
      }
   }

}

module.exports = Mailsend