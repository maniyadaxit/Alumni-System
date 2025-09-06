const mongoose = require("mongoose")

const newsSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    name:{
        type:String,
        required:true
    }
    , title: {
        type: String,
        required: true,
        trim: true,
    }, 
    description: {
        type: String,
        required: true,
        trim: true,
    },
    email:{
        type:String,
        trim:true
    },userImage:{
        type:String,
        trim:true
    },country: {
        type: String,
        required: true,
        trim: true,
    }, state: {
        type: String,
        required: true,
        trim: true,
    }, city: {
        type: String,
        required: true,
        trim: true,
    }, news_image: {
        type: String,
        required: true,
        trim: true,
    }, newsurl: {
        type: String,
        trim: true,
    }, channelname: {
        type: String,
        trim: true,
    },
    newsType:{
        type:String,
        trim:true,
    },
    date:{
        type:Date,
        default:Date.now()
    }
    ,status: {
        type: String,
        default:"in-active",
        trim: true,
    }

},{timestamps : true})

const newsModel = new mongoose.model('news', newsSchema)

module.exports = newsModel