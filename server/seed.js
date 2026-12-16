import dotenv from 'dotenv'
dotenv.config()
import connectDB from './src/config/db.js'
import Product from './src/models/Product.js'
const products=[
{name:'Studio Headphones',description:'Comfortable over-ear headphones with rich, balanced sound for work and travel.',price:3499,category:'Electronics',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',stock:18,featured:true},
{name:'Everyday Backpack',description:'A durable everyday backpack with a padded laptop sleeve and organised pockets.',price:2199,category:'Accessories',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900',stock:24,featured:true},
{name:'Minimal Watch',description:'A clean, timeless watch design for everyday outfits.',price:4599,category:'Accessories',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',stock:12},
{name:'Ceramic Coffee Set',description:'A simple ceramic mug set for a calm morning coffee ritual.',price:1299,category:'Home',image:'https://images.unsplash.com/photo-1510220-3b1b7c1a5c8a?w=900',stock:30},
{name:'Running Sneakers',description:'Lightweight cushioned sneakers for daily walks and training.',price:2999,category:'Fashion',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',stock:15},
{name:'Desk Lamp',description:'A compact modern desk lamp for focused study and work.',price:1799,category:'Home',image:'https://images.unsplash.com/photo-150the',stock:10}
]
try{await connectDB();if(await Product.countDocuments()===0)await Product.insertMany(products);console.log('Product seed complete');process.exit(0)}catch(e){console.error(e);process.exit(1)}
