import {useEffect,useMemo,useState} from 'react'
import api from '../api'
import ProductCard from '../components/ProductCard'
export default function Shop({addToCart}){
 const [products,setProducts]=useState([]),[search,setSearch]=useState(''),[category,setCategory]=useState('All'),[error,setError]=useState('')
 useEffect(()=>{api.get('/products').then(r=>setProducts(r.data)).catch(e=>setError(e.response?.data?.message||'Could not load products'))},[])
 const categories=['All',...new Set(products.map(p=>p.category))]
 const shown=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase())),[products,category,search])
 return <><section className="hero"><div><span className="eyebrow">THOUGHTFULLY SELECTED</span><h1>Find the things<br/>that make a day.</h1><p>Everyday essentials, considered design, and little upgrades worth keeping.</p><a href="#catalog" className="dark-button hero-button">Explore collection ↓</a></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1100" alt="Curated lifestyle collection"/></div></section><section id="catalog" className="catalog"><div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Shop the edit</h2></div><input className="search" placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="category-row">{categories.map(c=><button key={c} className={category===c?'chip selected':'chip'} onClick={()=>setCategory(c)}>{c}</button>)}</div>{error&&<div className="error">{error}</div>}<div className="products">{shown.map(p=><ProductCard key={p._id} product={p} onAdd={addToCart}/>)}{!shown.length&&!error&&<p className="empty">No products match your search.</p>}</div></section></>
}
