import mongoose from 'mongoose'
const itemSchema=new mongoose.Schema({product:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true},name:String,price:Number,quantity:{type:Number,min:1,required:true}},{_id:false})
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},items:[itemSchema],total:{type:Number,required:true,min:0},shippingAddress:{type:String,required:true},status:{type:String,enum:['placed','processing','shipped','delivered','cancelled'],default:'placed'}},{timestamps:true})
export default mongoose.model('Order',schema)
