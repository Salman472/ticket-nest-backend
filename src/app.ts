import express, { type Application, type Request, type Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import mongoSanitize from 'express-mongo-sanitize'
import hpp from 'hpp'
import morgan from 'morgan'
import status from 'http-status'


const app:Application = express()
// middleware
app.use(cors())
app.use(helmet())
app.use(compression())
app.use(cookieParser())
app.use(mongoSanitize())
app.use(hpp())
app.use(morgan('dev'))



app.get('/', (req:Request,res:Response)=>{
    res.json({
        success:true,
        status:status[200],
        message:'server is running successfull'
    })
})

export default app