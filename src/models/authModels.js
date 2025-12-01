const mongoose = require('mongoose')
const bcrypt = require("bcrypt");
const userSchema = new mongoose.Schema(
   {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true , minlength:6},
    image:{type:String, default:''},
    role: { type: String, enum: ["admin", "student"], default: "student" },
  },
  { timestamps: true }
)

userSchema.pre('save', async function() {
    if(!this.isModified('password')) return

    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,salt)
    
})

module.exports = mongoose.model('User',userSchema)