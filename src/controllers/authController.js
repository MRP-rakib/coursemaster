require('dotenv').config()
const User = require('../models/authModels')
const {CreateUser} =require('../services/authServices')

const SignUpController=async(req,res,next)=>{
    try {
        const {firstname,lastname,email,password} = req.body
        const role = req.baseUrl.includes('/admin')?'admin':'student'
       
    const newUser = await CreateUser({
        firstname,lastname,email,password,role
    })
    res.status(401).json({message:'Account registered succesfull'})
        
    } catch (error) {
        error.status = 400
        console.log(error);
        next(error)
        

    }
}

module.exports = {SignUpController}