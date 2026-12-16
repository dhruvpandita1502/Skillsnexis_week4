import {useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {useAuth} from '../context/AuthContext'
export default function AuthForm({register=false}){
 const [form,setForm]=useState({name:'',email:'',password:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 const {login,register:signup}=useAuth(),navigate=useNavigate()
 const change=e=>setForm({...form,[e.target.name]:e.target.value})
 const submit=async e=>{e.preventDefault();setError('');setBusy(true);try{if(register)await signup(form);else await login({email:form.email,password:form.password});navigate('/')}catch(err){setError(err.response?.data?.message||'Unable to continue')}finally{setBusy(false)}}
 return <main className="auth-page"><form className="auth-box" onSubmit={submit}><span className="eyebrow">NORTHSTAR MARKET</span><h1>{register?'Create an account':'Welcome back'}</h1><p>{register?'Join us and discover your next favourite thing.':'Log in to continue shopping.'}</p>{register&&<label>Name<input name="name" value={form.name} onChange={change} required maxLength="80"/></label>}<label>Email<input name="email" type="email" value={form.email} onChange={change} required/></label><label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={change} required/></label>{error&&<div className="error">{error}</div>}<button className="dark-button" disabled={busy}>{busy?'Please wait...':register?'Create account':'Log in'}</button><small>{register?'Already have an account? ':'New here? '}<Link to={register?'/login':'/register'}>{register?'Log in':'Create an account'}</Link></small></form></main>
}
