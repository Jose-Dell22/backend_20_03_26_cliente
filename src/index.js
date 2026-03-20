import express from "express"
import morgan from "morgan"
import { connectDB } from "./db.js"
import cookieParser from "cookie-parser"

import authRoutes from "./routes/Auth.routes.js"
import taskRoute from "./routes/task.routes.js"

const app = express()

app.use(morgan("dev"))
app.use(express.json())
app.use(cookieParser())

connectDB()

app.use("/api", authRoutes)
app.use("/api", taskRoute)

app.listen(4000)
console.log("Servidor corriendo", 4000)