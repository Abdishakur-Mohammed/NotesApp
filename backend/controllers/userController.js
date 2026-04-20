import User from '../models/User.js'
import bcryptjs from 'bcryptjs'
import generateToken from '../utils/generateToken.js'

export const register = async (req, res) => {

    try {
        const { email, username, password } = req.body;

        if (username.length < 3) return res.status(400).json({ message: "The username should be at least 3 characters" });
        if (password.length < 6) return res.status(400).json({ message: "The password should be at least 6 characters" });

        const existingEmail = await User.findOne({ email })
        if (existingEmail) return res.status(400).json({ message: "email already exists" })

        const existingUsername = await User.findOne({ username })
        if (existingUsername) return res.status(400).json({ message: "username already exists" })

        const user = await User.create({ email, username, password })
        res.status(201).json({ message: "User created successfully" });

    } catch (error) {
        console.log("Can't create user", error)
        res.status(500).json({ message: "Internal server error" });
    }

}

export const login = async (req, res) => {

    try {

        const { email, password } = req.body

        const existingUser = await User.findOne({ email })
        if (!existingUser) return res.status(401).json({ message: "Invalid Credentials" });

        //matching password
        const match = await bcryptjs.compare(password, existingUser.password)
        if (!match) return res.status(401).json({ message: "Invalid Credentials" });

        const token = generateToken(existingUser._id)

        res.status(200).send({ token })

    } catch (error) {
        console.log("Loggin failed", error)
        res.status(500).json({ message: "Internal server error" });
    }

}