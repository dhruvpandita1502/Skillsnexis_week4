import {useState} from 'react'
import {Navigate,Route,Routes,useNavigate} from 'react-router-dom'
import Navbar from './components/Navbar'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Admin from './pages/Admin'
import AuthForm from './components/AuthForm'
import {useAuth} from './context/AuthContext'
function Guard({children,admin=false}){const {user}=useAuth();if(!user)return <Navigate to="/login" replace/>;if(admin&&user.role!=='admin')return <Navigate to="/" replace/>;return children}
export default function App(){
 const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('northstar_cart'))||[]}catch{return []}})
 const navigate=useNavigate(),{user}=useAuth()
 const save=next=>{setCart(next);localStorage.setItem('northstar_cart',JSON.stringify(next))}
 const addToCart=p=>{if(!user){navigate('/login');return}const found=cart.find(x=>x.product._id===p._id);save(found?cart.map(x=>x.product._id===p._id?{...x,quantity:Math.min(x.quantity+1,p.stock)}:x):[...cart,{product:p,quantity:1}])}
 const changeQty=(id,q)=>save(q<1?cart.filter(x=>x.product._id!==id):cart.map(x=>x.product._id===id?{...x,quantity:q}:x))
 const clearCart=()=>save([])
 const count=cart.reduce((s,x)=>s+x.quantity,0)
 return <><Navbar count={count}/><Routes><Route path="/" element={<Shop addToCart={addToCart}/>}/><Route path="/login" element={user?<Navigate to="/"/>:<AuthForm/>}/><Route path="/register" element={user?<Navigate to="/"/>:<AuthForm register/>}/><Route path="/cart" element={<Guard><Cart cart={cart} changeQty={changeQty} remove={id=>save(cart.filter(x=>x.product._id!==id))} checkout={()=>navigate('/checkout')}/></Guard>}/><Route path="/checkout" element={<Guard><Checkout cart={cart} clearCart={clearCart}/></Guard>}/><Route path="/orders" element={<Guard><Orders/></Guard>}/><Route path="/admin" element={<Guard admin><Admin/></Guard>}/><Route path="*" element={<Navigate to="/"/>}/></Routes><footer className="site-footer">northstar. · Thoughtful finds for everyday living</footer></>
}
