const express = require("express")
const connectToMongo = require("./db/connectDb.js")
const  Userauth  = require("./Routes/Userauth.js")
const Adminauth = require("./Routes/Adminauth.js")
const Jobauth = require("./Routes/Jobauth.js")
const Eventauth = require("./Routes/Eventauth.js")
const Newsauth = require("./Routes/Newsauth.js")
const CommitteAuth= require("./Routes/CommitteAuth.js")
const cors = require("cors")
const app = express()
const port = process.env.PORT || 8000
const fileUpload = require("express-fileupload")
const Galleryauth = require("./Routes/Galleryauth.js")
const Discussionauth = require("./Routes/Discussionauth.js")
const Pollauth = require("./Routes/Pollauth")
const FAQauth = require("./Routes/FAQauth")
const Contectauth = require("./Routes/Contectauth")
const SendMail = require("./Routes/SendMail")
const conversationAuth = require("./Routes/Convarsation")
const messageAuth = require("./Routes/Message")
const noticeAuth = require("./Routes/Noticeauth")
const aboutAuth = require("./Routes/Aboutauth")


// const backup_mongodb = require("./backup/backupfile.js")
// const cron = require('node-cron')
// connect db   
connectToMongo()
// backup function call

// backup_mongodb()
// cron.schedule('0 0 * * *',()=>backup_mongodb())

app.use(cors())   
app.use('/public',express.static('public'))
app.use(express.json())
app.use(fileUpload())
app.use("/",Userauth)
app.use("/admin",Adminauth)
app.use("/job",Jobauth)
app.use("/event",Eventauth)
app.use("/News",Newsauth)
app.use("/Committe",CommitteAuth)
app.use("/Gallery",Galleryauth)
app.use("/discussion",Discussionauth)
app.use("/Poll",Pollauth)
app.use("/FAQ",FAQauth)
app.use("/contect",Contectauth)
app.use("/sendmail",SendMail)
app.use("/conversation",conversationAuth)
app.use("/messages",messageAuth)
app.use("/notice",noticeAuth)
app.use("/aboutSpeech",aboutAuth)



app.listen(port,()=>{
    console.log(`connection successfully http://localhost:${port}`);
})