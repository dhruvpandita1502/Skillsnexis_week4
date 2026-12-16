import {createContext,useContext,useState} from 'react'
import api from '../api'
const Context=createContext(null)
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('northstar_user'))}catch{return null}})
 const save=data=>{localStorage.setItem('northstar_token',data.token);localStorage.setItem('northstar_user',JSON.stringify(data.user));setUser(data.user)}
 const login=async form=>{const {data}=await api.post('/auth/login',form);save(data)}
 const register=async form=>{const {data}=await api.post('/auth/register',form);save(data)}
 const logout=()=>{localStorage.removeItem('northstar_token');localStorage.removeItem('northstar_user');setUser(null)}
 return <Context.Provider value={{user,login,register,logout}}>{children}</Context.Provider>
}
export const useAuth=()=>useContext(Context)
