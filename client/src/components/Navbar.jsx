import {Link,useNavigate} from 'react-router-dom'
import {useAuth} from '../context/AuthContext'
export default function Navbar({count}){
 const {user,logout}=useAuth(),navigate=useNavigate()
 return <header className="nav"><Link className="logo" to="/">northstar<span>.</span></Link><nav><Link to="/">Shop</Link>{user&&<Link to="/orders">My orders</Link>}{user?.role==='admin'&&<Link to="/admin">Admin</Link>}</nav><div className="nav-actions">{user?<><span className="hello">Hi, {user.name.split(' ')[0]}</span><button className="text-button" onClick={()=>{logout();navigate('/')}}>Log out</button></>:<Link to="/login">Log in</Link>}<Link className="cart-link" to="/cart">Bag <b>{count}</b></Link></div></header>
}
