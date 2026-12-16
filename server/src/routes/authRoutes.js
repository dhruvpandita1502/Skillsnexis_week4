import {Router} from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import {protect} from '../middleware/auth.js'
const router=Router()
const makeToken=user=>jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'})
const publicUser=user=>({id:user._id,name:user.name,email:user.email,role:user.role})
router.post('/register',async(req,res,next)=>{
 try{
  const {name,email,password}=req.body
  if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({message:'Name, email and password are required'})
  if(!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({message:'Enter a valid email'})
  if(password.length<6) return res.status(400).json({message:'Password must be at least 6 characters'})
  if(await User.findOne({email:email.toLowerCase().trim()})) return res.status(409).json({message:'Email already registered'})
  const role=process.env.ADMIN_EMAIL&&email.toLowerCase().trim()===process.env.ADMIN_EMAIL.toLowerCase()?'admin':'customer'
  const user=await User.create({name,email,password:await bcrypt.hash(password,12),role})
  res.status(201).json({user:publicUser(user),token:makeToken(user)})
 }catch(e){next(e)}
})
router.post('/login',async(req,res,next)=>{
 try{
  const user=await User.findOne({email:req.body.email?.toLowerCase().trim()}).select('+password')
  if(!user||!(await bcrypt.compare(req.body.password||'',user.password))) return res.status(401).json({message:'Incorrect email or password'})
  res.json({user:publicUser(user),token:makeToken(user)})
 }catch(e){next(e)}
})
router.get('/me',protect,(req,res)=>res.json({user:publicUser(req.user)}))
export default router
