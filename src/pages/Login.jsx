import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {z} from 'zod';
import { useDispatch,useSelector } from "react-redux";
import { loginUser } from "../authSlice";
import { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router";
import AuthErrorMessage from "../components/AuthErrorMessage";

const loginSchema=z.object({
    emailId:z.string().email('Invalid Email'),
    password:z.string().min(8,'Minimum character should be 3'),
})

export default function Login(){
    const {register, handleSubmit, formState:{errors}} =useForm({resolver:zodResolver(loginSchema)})
    const dispatch=useDispatch();
    const {isAuthenticated, loading, error}=useSelector((state)=>state.auth)
    const navigate=useNavigate();
    const [showPassword, setShowPassword]=useState(false);

    useEffect(()=>{
        if(isAuthenticated){
            navigate('/')
        }
    },[isAuthenticated])

    const onSubmit=(data)=>{
        dispatch(loginUser(data))
    }

    return(
        <>
        <div className="relative min-h-screen overflow-hidden flex justify-center items-center p-4 bg-[#080B16] bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.22),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(79,70,229,0.2),transparent_45%)] text-white">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="card w-96 max-w-full shadow-[0_20px_80px_rgba(0,0,0,0.5)] bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl relative z-10">
                <div className="card-body p-8">

                    <h2 className="card-title text-3xl font-bold tracking-tight text-white flex justify-center">Welcome Back</h2>
                    <p className="text-center text-sm text-slate-400 mt-1 mb-5">Sign in to continue your coding journey</p>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <AuthErrorMessage message={error} />

                        <div className="form-control mt-4">
                            <label className="label mb-1"><span className="label-text text-slate-300 font-medium">Email</span></label>
                            <input className={`input w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 ${errors.emailId && 'input-error border-red-500'}`} {...register('emailId')} type="email" placeholder="enter email" />
                            {errors.emailId && <span className="text-error text-xs mt-2">{errors.emailId.message}</span>}
                        </div>

                        <div className="form-control mt-4">
                            <label className="label mb-1"><span className="label-text text-slate-300 font-medium">Password</span></label>
                            
                            <div className="relative">
                                <input type={showPassword?'text':'password'} className={`input w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl pr-14 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 ${errors.password && 'input-error border-red-500'}`} {...register('password')} placeholder="••••••••" />
                                <button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-300 transition-colors">
                                    {showPassword?(
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        </svg>
                                    ):(
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            
                            {errors.password && <span className="text-error text-xs mt-2">{errors.password.message}</span>}
                        </div>
                        
                         <div className="form-control mt-6 flex justify-center">
                            <button type="submit" disabled={loading} className={`btn w-full h-12 min-h-12 rounded-xl border-0 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-900/30 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-500/20 transition-all duration-300 ${loading?'loading':''}`}>Login</button>
                        </div>

                        <div className="text-center mt-6 pt-5 border-t border-white/10">
                            <span className="text-sm text-slate-400">Don't have an account?{' '}
                                <NavLink to='/signup' className="font-semibold text-violet-300 hover:text-violet-200 transition-colors">
                                    SignUp
                                </NavLink>
                            </span>
                        </div>
                    </form>
                </div>

            </div>
                
        </div>    
        </>
    )
}
