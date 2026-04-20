import express from "express"
import dotenv from "dotenv"
import cors from "cors"


import connectDB from "./config/db.js"
import userRoutes from './routes/userRoutes.js'
import noteRoutes from './routes/notesRoutes.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes)
app.use('/api/notes', noteRoutes)

const PORT = process.env.PORT || 8000
connectDB()


app.listen(PORT, () => {
    console.log(`server running at ${PORT}`)
})