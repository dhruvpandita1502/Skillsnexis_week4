import {useEffect,useState} from 'react'
import api from '../api'
export default function Orders(){
 const [orders,setOrders]=useState([]),[error,setError]=useState('')
 useEffect(()=>{api.get('/orders/mine').then(r=>setOrders(r.data)).catch(e=>setError(e.response?.data?.message||'Could not load orders'))},[])
 return <main className="page"><span className="eyebrow">YOUR PURCHASES</span><h1>Order history</h1>{error&&<div className="error">{error}</div>}{!orders.length&&!error?<p className="empty">No orders yet. Your next favourite find is waiting.</p>:<div className="order-list">{orders.map(o=><article className="order-card" key={o._id}><div><small>ORDER · {o._id.slice(-8).toUpperCase()}</small><h3>₹{o.total.toLocaleString('en-IN')}</h3><p>{o.items.map(i=>`${i.name} × ${i.quantity}`).join(', ')}</p><small>{new Date(o.createdAt).toLocaleString()}</small></div><span className={`order-status ${o.status}`}>{o.status}</span></article>)}</div>}</main>
}
