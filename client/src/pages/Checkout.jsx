import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import api from '../api'
export default function Checkout({cart,clearCart}){
 const [address,setAddress]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),navigate=useNavigate()
 const submit=async e=>{e.preventDefault();setBusy(true);setError('');try{await api.post('/orders',{shippingAddress:address,items:cart.map(x=>({product:x.product._id,quantity:x.quantity}))});clearCart();navigate('/orders')}catch(err){setError(err.response?.data?.message||'Could not place order')}finally{setBusy(false)}}
 return <main className="page narrow"><span className="eyebrow">ALMOST YOURS</span><h1>Delivery details</h1><form className="panel-form" onSubmit={submit}><label>Full shipping address<textarea rows="4" value={address} onChange={e=>setAddress(e.target.value)} required minLength="10" placeholder="House number, street, city, state, PIN code"/></label>{error&&<div className="error">{error}</div>}<button className="dark-button" disabled={busy||!cart.length}>{busy?'Placing order...':'Place order'}</button></form></main>
}
