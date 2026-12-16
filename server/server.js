import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from 'cors'
import connectDB from './src/config/db.js'
import authRoutes from './src/routes/authRoutes.js'
import productRoutes from './src/routes/productRoutes.js'
import orderRoutes from './src/routes/orderRoutes.js'
const app=express()
const allowed=(process.env.CLIENT_URL||'http://localhost:5173').split(',').map(x=>x.trim())
app.use(cors({origin:(origin,cb)=>!origin||allowed.includes(origin)?cb(null,true):cb(new Error('Origin not allowed'))}))
app.use(express.json())
app.get('/api/health',(req,res)=>res.json({status:'ok',message:'SkillNexis Week 4 API is running'}))
app.use('/api/auth',authRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)
app.use((req,res)=>res.status(404).json({message:'Route not found'}))
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||'Internal server error'})})
const port=process.env.PORT||5000
connectDB().then(()=>app.listen(port,()=>console.log(`Server listening on ${port}`))).catch(err=>{console.error(err.message);process.exit(1)})
