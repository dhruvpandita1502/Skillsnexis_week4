import {Router} from 'express'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import {protect,adminOnly} from '../middleware/auth.js'
const router=Router()
router.use(protect)
router.post('/',async(req,res,next)=>{
 const session=await mongoose.startSession()
 try{
  let created
  await session.withTransaction(async()=>{
   const {items,shippingAddress}=req.body
   if(!Array.isArray(items)||!items.length||!shippingAddress?.trim()) throw Object.assign(new Error('Cart items and shipping address are required'),{status:400})
   const normalized=[]
   let total=0
   for(const item of items){
    if(!mongoose.isValidObjectId(item.product)||!Number.isInteger(Number(item.quantity))||Number(item.quantity)<1) throw Object.assign(new Error('Invalid cart item'),{status:400})
    const product=await Product.findById(item.product).session(session)
    if(!product) throw Object.assign(new Error('A product is no longer available'),{status:400})
    if(product.stock<Number(item.quantity)) throw Object.assign(new Error(`Insufficient stock for ${product.name}`),{status:400})
    product.stock-=Number(item.quantity)
    await product.save({session})
    normalized.push({product:product._id,name:product.name,price:product.price,quantity:Number(item.quantity)})
    total+=product.price*Number(item.quantity)
   }
   const docs=await Order.create([{user:req.user._id,items:normalized,total,shippingAddress}],{session})
   created=docs[0]
  })
  res.status(201).json(created)
 }catch(e){next(e)}finally{await session.endSession()}
})
router.get('/mine',async(req,res,next)=>{
 try{res.json(await Order.find({user:req.user._id}).sort({createdAt:-1}))}catch(e){next(e)}
})
router.get('/',adminOnly,async(req,res,next)=>{
 try{res.json(await Order.find().populate('user','name email').sort({createdAt:-1}))}catch(e){next(e)}
})
router.patch('/:id/status',adminOnly,async(req,res,next)=>{
 try{
  if(!['processing','shipped','delivered','cancelled'].includes(req.body.status)) return res.status(400).json({message:'Invalid order status'})
  const order=await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})
  if(!order)return res.status(404).json({message:'Order not found'})
  res.json(order)
 }catch(e){next(e)}
})
export default router
