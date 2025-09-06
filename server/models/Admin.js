const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    fullname: {
        type: String,
        trim: true,
        required: true
    }, 
    email: {
        type: String,
        trim: true,
        required: true
    },
    password: {
        type: String,
        trim: true,
        required: true
    },
    image: {
        type: String,
        trim: true,
        required: true
    },
    status: {
        type: String,
        default: "active",
        required: true
    }
})


const adminModel = mongoose.model('Admin', adminSchema)

module.exports = adminModel