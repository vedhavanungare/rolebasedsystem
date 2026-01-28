import express from 'express'
import { Application } from 'express'
import cors from 'cors'

//imoprt routes here
import authRoutes from './auth/auth.routes'
import principalRoutes from './principal/principal.routes'
const app : Application = express()

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

//use routes here
app.use('/auth', authRoutes)
app.use('/principal', principalRoutes)
export default app