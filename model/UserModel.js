const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    trim: true
    },
    password: {
        type: String,
        maxlength: 10,

    },
    confirmPassword: {
        type: String,
        required: true,
        validate: [function () {
            this.password = this.confirmPassword
        }]
    },
    bio:{
           type: String,
           default: ""
    },
    isOnline: {
        type: Boolean,
        default: false
    },
    lastSeen: {
        type: Date,
        default: null
    },
    googleId: {
  type: String,
  default: null,
},
profileImage: {
  type: String,
  default: "",
},
})

userSchema.pre("save", async function (){
    if(!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password,12)
    this.confirmPassword = undefined
})

const UserModel = mongoose.model("chatterlyUser",userSchema);
module.exports = {
    UserModel
}