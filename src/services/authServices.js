require('dotenv').config()

const User = require('../models/authModels')
const validator = require('validator')
const CreateUser = async ({ firstname, lastname, email, password, role }) => {
    try {
        if (!firstname || !lastname || !email || !password) throw new Error("all field are required ")
        if (password.length < 6 || password.length > 16) throw new Error("password must be 6-16 characters");
        if (!validator.isEmail(email)) throw new Error("invalid email format");
        if (role === 'admin') {
            const existingAdmin = await User.findOne({ role: 'admin' })
            if (existingAdmin) throw new Error("admin already registered")
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) throw new Error("email already registered");

        const newUser = new User({
            firstname: firstname,
            lastname: lastname,
            email: email,
            password: password,
            role: role
        })
        return await newUser.save()
    } catch (error) {
        throw error
    }
}

module.exports = { CreateUser }
