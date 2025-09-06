const jwt = require("jsonwebtoken")
const jwt_secrect = "imdaxit"

const cheackUser = async (req,res,next) =>{
    // return res.send("ohk")
    const token = await req.header('auth-token')
    // console.log(token)
    // return res.status(200).json(token)
    if(!token)
    {   
        return res.status(400).json("plz try with valid user")
    }
    
    try{
        // console.log(token)
        const data = await jwt.verify(token,jwt_secrect)
        // console.log(data)
        // return res.stauts(200).json(token)
        // return res.stauts(200).send(data)
        req.user = data.user
        next()   
    }catch(error){
        res.status(400).json("error")
    }
}

module.exports = cheackUser