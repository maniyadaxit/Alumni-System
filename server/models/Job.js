const mongoose = require("mongoose")

const jobSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    },
    jobtitle: {
        type: String,
        required: true,
        trim: true
    },
    companyname: {
        type: String,
        required: true,
        trim: true
    },
    jobdesignation: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    },
    state: {
        type: String,
        required: true,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    jobdescription: {
        type: String,
        required: true,
        trim: true
    },
    jobimage: {
        type: String,
        required: true,
        trim: true
    },
    joburl: {
        type: String,
        default: "url are not available",
        trim: true,
        required: true
    },
    status: {
        type: String,
        default: "in-active"
    },
    useremail:{
        type:String
    },
    lastdate: {
        type: Date,
        required: true,
        trim: true
    }
},{timestamps : true})

const jobModel = new mongoose.model('Job', jobSchema)

module.exports = jobModel