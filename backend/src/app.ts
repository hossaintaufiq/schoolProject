import express from "express";
import cors from 'cors'
import indexRoutes from './routes/index.route.js'


const app = express()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


// routes
app.use('/',indexRoutes)

export default app; 