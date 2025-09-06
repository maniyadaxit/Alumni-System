const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'admins'
    },
    username:{
        type:String,
        trim:true
    },
    useremail:{
        type:String,
    },erno:{
        type:String,
    },userimage:{
        type:String,
    },
    eventtitle: {
        type: String,
        required: true,
        trim: true
    },
    eventdate: {
        type: Date,
        default: Date.now,
        required: true,
    },
    description: {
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
    image: {
        type: String,
        required: true,
        trim: true
    },
    url: {
        type: String,
        default: "url are not available",
        required: true,
        trim: true
    },
    status: {
        type: String,
        default: "in-active",
        required: true,
        trim: true
    },
    eventJoin: {
        type: String,
        default: "No",
        required: true,
        trim: true
    }
},{timestamps : true})

const eventModel = new mongoose.model('event', eventSchema)

module.exports = eventModel