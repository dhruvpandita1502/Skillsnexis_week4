import {Router} from 'express'
import Product from '../models/Product.js'
import {protect,adminOnly} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{
 try{
  const q={}
  if(req.query.category&&req.query.category!=='All') q.category=req.query.category
  if(req.query.search) q.name={$regex:req.query.search,$options:'i'}
  res.json(await Product.find(q).sort({featured:-1,createdAt:-1}))
 }catch(e){next(e)}
})
router.get('/:id',async(req,res,next)=>{
 try{const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:'Product not found'});res.json(p)}catch(e){next(e)}
})
router.post('/',protect,adminOnly,async(req,res,next)=>{
 try{
  const {name,description,price,category,image,stock,featured}=req.body
  if(!name?.trim()||!description?.trim()||!category?.trim()||!Number.isFinite(Number(price))||Number(price)<0) return res.status(400).json({message:'Valid name, description, category and price are required'})
  res.status(201).json(await Product.create({name,description,price:Number(price),category,image:image||'',stock:Number(stock)||0,featured:Boolean(featured)}))
 }catch(e){next(e)}
})
router.patch('/:id',protect,adminOnly,async(req,res,next)=>{
 try{
  const allowed={}
  for(const k of ['name','description','price','category','image','stock','featured']) if(req.body[k]!==undefined) allowed[k]=req.body[k]
  const p=await Product.findByIdAndUpdate(req.params.id,allowed,{new:true,runValidators:true})
  if(!p)return res.status(404).json({message:'Product not found'})
  res.json(p)
 }catch(e){next(e)}
})
router.delete('/:id',protect,adminOnly,async(req,res,next)=>{
 try{const p=await Product.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:'Product not found'});res.json({message:'Product deleted'})}catch(e){next(e)}
})
export default router
