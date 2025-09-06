const mongoose = require("mongoose")
const mongooseURL = "mongodb://localhost:27017/Alumni";

const connectToMongo = async() =>{

    try{
        await mongoose.connect(mongooseURL)
        console.log("successfully connected");
    }catch(error){
        console.log(error)
    }

}

module.exports=connectToMongo