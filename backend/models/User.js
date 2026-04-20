import mongoose from 'mongoose'
import bcryptjs from 'bcryptjs'

const userSchema = mongoose.Schema({

    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true })

userSchema.pre("save", async function () {

    if (!this.isModified("password")) return

    const salt = await bcryptjs.genSalt(10)
    this.password = await bcryptjs.hash(this.password, salt)


})

const User = mongoose.model("User", userSchema)

export default User;